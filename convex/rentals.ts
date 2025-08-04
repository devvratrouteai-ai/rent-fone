import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Create rental request
export const createRentalRequest = mutation({
  args: {
    deviceId: v.id("devices"),
    customerName: v.string(),
    customerPhone: v.string(),
    collegeId: v.optional(v.id("_storage")),
    rentalDuration: v.union(v.literal("daily"), v.literal("weekly")),
    startDate: v.string(),
    endDate: v.string(),
    message: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const device = await ctx.db.get(args.deviceId);
    if (!device || !device.isAvailable) {
      throw new Error("Device is not available");
    }

    // Calculate total amount
    const startDate = new Date(args.startDate);
    const endDate = new Date(args.endDate);
    const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    
    let totalAmount = 0;
    if (args.rentalDuration === "daily") {
      totalAmount = device.dailyRent * days;
    } else {
      const weeks = Math.ceil(days / 7);
      totalAmount = device.weeklyRent * weeks;
    }

    return await ctx.db.insert("rentalRequests", {
      customerId: userId,
      providerId: device.providerId,
      deviceId: args.deviceId,
      startDate: args.startDate,
      endDate: args.endDate,
      totalAmount,
      status: "pending",
      paymentStatus: "pending",
      notes: args.message,
    });
  },
});

// Create multiple rental requests from cart
export const createRentalRequestsFromCart = mutation({
  args: {
    customerName: v.string(),
    customerPhone: v.string(),
    collegeId: v.optional(v.id("_storage")),
    message: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const cartItems = await ctx.db
      .query("cart")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    if (cartItems.length === 0) {
      throw new Error("Cart is empty");
    }

    const rentalRequests = [];

    for (const item of cartItems) {
      const device = await ctx.db.get(item.deviceId);
      if (!device || !device.isAvailable) {
        continue; // Skip unavailable devices
      }

      const rentalRequestId = await ctx.db.insert("rentalRequests", {
        customerId: userId,
        providerId: device.providerId,
        deviceId: item.deviceId,
        startDate: item.startDate,
        endDate: item.endDate,
        totalAmount: item.totalAmount,
        status: "pending",
        paymentStatus: "pending",
        notes: args.message,
      });

      rentalRequests.push(rentalRequestId);
    }

    // Clear cart after creating requests
    await Promise.all(
      cartItems.map((item) => ctx.db.delete(item._id))
    );

    return rentalRequests;
  },
});

// Get user's rental requests
export const getUserRentalRequests = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];

    const requests = await ctx.db
      .query("rentalRequests")
      .withIndex("by_customer", (q) => q.eq("customerId", userId))
      .order("desc")
      .collect();

    const requestsWithDevices = await Promise.all(
      requests.map(async (request) => {
        const device = await ctx.db.get(request.deviceId);
        if (!device) return null;

        const imageUrls = await Promise.all(
          device.images.map(async (imageId) => {
            return await ctx.storage.getUrl(imageId);
          })
        );

        return {
          ...request,
          device: {
            ...device,
            imageUrls: imageUrls.filter((url) => url !== null),
          },
        };
      })
    );

    return requestsWithDevices.filter((request) => request !== null);
  },
});

// Get all rental requests (admin/provider)
export const getAllRentalRequests = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const userProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!userProfile || (userProfile.role !== "admin" && userProfile.role !== "provider")) {
      throw new Error("Access denied");
    }

    let requests;
    if (userProfile.role === "admin") {
      requests = await ctx.db.query("rentalRequests").order("desc").collect();
    } else {
      // Provider can only see requests for their devices
      const providerDevices = await ctx.db
        .query("devices")
        .withIndex("by_provider", (q) => q.eq("providerId", userId))
        .collect();
      
      const deviceIds = providerDevices.map((device) => device._id);
      requests = await ctx.db.query("rentalRequests").collect();
      requests = requests.filter((request) => deviceIds.includes(request.deviceId));
    }

    const requestsWithDetails = await Promise.all(
      requests.map(async (request) => {
        const device = await ctx.db.get(request.deviceId);
        const customer = await ctx.db.get(request.customerId);
        
        let collegeIdUrl = null;

        return {
          ...request,
          device,
          customer: {
            email: customer?.email,
          },

        };
      })
    );

    return requestsWithDetails;
  },
});

// Update rental request status
export const updateRentalStatus = mutation({
  args: {
    requestId: v.id("rentalRequests"),
    status: v.union(
      v.literal("pending"),
      v.literal("approved"),
      v.literal("rejected"),
      v.literal("active"),
      v.literal("completed")
    ),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const userProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!userProfile || (userProfile.role !== "admin" && userProfile.role !== "provider")) {
      throw new Error("Access denied");
    }

    const request = await ctx.db.get(args.requestId);
    if (!request) throw new Error("Request not found");

    // If provider, check if they own the device
    if (userProfile.role === "provider") {
      const device = await ctx.db.get(request.deviceId);
      if (!device || device.providerId !== userId) {
        throw new Error("You can only update requests for your devices");
      }
    }

    await ctx.db.patch(args.requestId, {
      status: args.status,
    });

    // Update device availability if needed
    if (args.status === "active") {
      await ctx.db.patch(request.deviceId, {
        isAvailable: false,
      });
    } else if (args.status === "completed" || args.status === "rejected") {
      await ctx.db.patch(request.deviceId, {
        isAvailable: true,
      });
    }
  },
});
