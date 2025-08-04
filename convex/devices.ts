import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Get all devices with filters
export const getDevices = query({
  args: {
    category: v.optional(v.string()),
    brand: v.optional(v.string()),
    usageType: v.optional(v.string()),
    search: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let query = ctx.db.query("devices");

    if (args.search) {
      const devices = await ctx.db
        .query("devices")
        .withSearchIndex("search_devices", (q) => {
          let searchQuery = q.search("name", args.search!);
          if (args.category) {
            searchQuery = searchQuery.eq("category", args.category as any);
          }
          if (args.brand) {
            searchQuery = searchQuery.eq("brand", args.brand);
          }
          if (args.usageType) {
            searchQuery = searchQuery.eq("usageType", args.usageType as any);
          }
          return searchQuery.eq("isApproved", true).eq("isAvailable", true);
        })
        .collect();

      return await Promise.all(
        devices.map(async (device) => {
          const imageUrls = await Promise.all(
            device.images.map(async (imageId) => {
              return await ctx.storage.getUrl(imageId);
            })
          );
          return {
            ...device,
            imageUrls: imageUrls.filter(Boolean) as string[],
          };
        })
      );
    }

    // Apply filters for non-search queries
    let devices = await ctx.db
      .query("devices")
      .withIndex("by_approved_and_available", (q) => 
        q.eq("isApproved", true).eq("isAvailable", true)
      )
      .collect();



    // Apply additional filters
    if (args.category) {
      devices = devices.filter(device => device.category === args.category);
    }
    if (args.brand) {
      devices = devices.filter(device => device.brand === args.brand);
    }
    if (args.usageType) {
      devices = devices.filter(device => device.usageType === args.usageType);
    }

    return await Promise.all(
      devices.map(async (device) => {
        const imageUrls = await Promise.all(
          device.images.map(async (imageId) => {
            return await ctx.storage.getUrl(imageId);
          })
        );
        return {
          ...device,
          imageUrls: imageUrls.filter(Boolean) as string[],
        };
      })
    );
  },
});

// Get featured devices
export const getFeaturedDevices = query({
  args: {},
  handler: async (ctx) => {
    const devices = await ctx.db
      .query("devices")
      .withIndex("by_approved_and_available", (q) => 
        q.eq("isApproved", true).eq("isAvailable", true)
      )
      .order("desc")
      .take(6);

    return await Promise.all(
      devices.map(async (device) => {
        const imageUrls = await Promise.all(
          device.images.map(async (imageId) => {
            return await ctx.storage.getUrl(imageId);
          })
        );
        return {
          ...device,
          imageUrls: imageUrls.filter(Boolean) as string[],
        };
      })
    );
  },
});

// Get device by ID
export const getDeviceById = query({
  args: { deviceId: v.id("devices") },
  handler: async (ctx, args) => {
    const device = await ctx.db.get(args.deviceId);
    if (!device) return null;

    const imageUrls = await Promise.all(
      device.images.map(async (imageId) => {
        return await ctx.storage.getUrl(imageId);
      })
    );

    const provider = await ctx.db.get(device.providerId);
    const providerProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", device.providerId))
      .first();

    return {
      ...device,
      imageUrls: imageUrls.filter(Boolean) as string[],
      provider: {
        name: providerProfile?.name || provider?.name || "Unknown",
        location: providerProfile?.city || "Unknown",
      },
    };
  },
});

// Add device
export const addDevice = mutation({
  args: {
    name: v.string(),
    category: v.union(v.literal("phones"), v.literal("laptops"), v.literal("tablets"), v.literal("accessories")),
    brand: v.string(),
    model: v.string(),
    description: v.string(),
    dailyRent: v.number(),
    weeklyRent: v.number(),
    specs: v.object({
      ram: v.optional(v.string()),
      storage: v.optional(v.string()),
      battery: v.optional(v.string()),
      processor: v.optional(v.string()),
      display: v.optional(v.string()),
    }),
    condition: v.union(v.literal("excellent"), v.literal("good"), v.literal("fair")),
    images: v.array(v.id("_storage")),
    location: v.string(),
    usageType: v.optional(v.union(
      v.literal("study"),
      v.literal("gaming"),
      v.literal("social_media"),
      v.literal("allrounder"),
      v.literal("others")
    )),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const userProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!userProfile) throw new Error("User profile not found");
    if (!userProfile.isVerified) throw new Error("User must be verified to add devices");

    const deviceId = await ctx.db.insert("devices", {
      ...args,
      providerId: userId,
      isAvailable: true,
      isApproved: false, // Requires admin approval
    });

    // Mark user as having added a device
    await ctx.db.patch(userProfile._id, { hasAddedDevice: true });

    return deviceId;
  },
});

// Get user's devices
export const getUserDevices = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];

    const devices = await ctx.db
      .query("devices")
      .withIndex("by_provider", (q) => q.eq("providerId", userId))
      .collect();

    return await Promise.all(
      devices.map(async (device) => {
        const imageUrls = await Promise.all(
          device.images.map(async (imageId) => {
            return await ctx.storage.getUrl(imageId);
          })
        );
        return {
          ...device,
          imageUrls: imageUrls.filter(Boolean) as string[],
        };
      })
    );
  },
});

// Generate upload URL for device images
export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

// Update device availability
export const updateDeviceAvailability = mutation({
  args: {
    deviceId: v.id("devices"),
    isAvailable: v.boolean(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const device = await ctx.db.get(args.deviceId);
    if (!device) throw new Error("Device not found");
    if (device.providerId !== userId) throw new Error("Not authorized");

    await ctx.db.patch(args.deviceId, { isAvailable: args.isAvailable });
  },
});

// Admin: Approve device
export const approveDevice = mutation({
  args: {
    deviceId: v.id("devices"),
    isApproved: v.boolean(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const adminProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!adminProfile || adminProfile.role !== "admin") {
      throw new Error("Only admins can approve devices");
    }

    await ctx.db.patch(args.deviceId, { isApproved: args.isApproved });
  },
});

// Get all brands for filtering
export const getBrands = query({
  args: {},
  handler: async (ctx) => {
    const devices = await ctx.db
      .query("devices")
      .withIndex("by_approved_and_available", (q) => 
        q.eq("isApproved", true).eq("isAvailable", true)
      )
      .collect();

    const brands = [...new Set(devices.map(device => device.brand))];
    return brands.sort();
  },
});

// Get usage types for filtering
export const getUsageTypes = query({
  args: {},
  handler: async (ctx) => {
    return [
      { value: "study", label: "Study" },
      { value: "gaming", label: "Gaming" },
      { value: "social_media", label: "Social Media" },
      { value: "allrounder", label: "All-rounder" },
      { value: "others", label: "Others" },
    ];
  },
});
