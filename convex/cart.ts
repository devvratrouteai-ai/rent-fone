import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Get user's cart items
export const getCartItems = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];

    const cartItems = await ctx.db
      .query("cart")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    const itemsWithDevices = await Promise.all(
      cartItems.map(async (item) => {
        const device = await ctx.db.get(item.deviceId);
        if (!device) return null;

        const imageUrls = await Promise.all(
          device.images.map(async (imageId) => {
            return await ctx.storage.getUrl(imageId);
          })
        );

        return {
          ...item,
          device: {
            ...device,
            imageUrls: imageUrls.filter((url) => url !== null),
          },
        };
      })
    );

    return itemsWithDevices.filter((item) => item !== null);
  },
});

// Add item to cart
export const addToCart = mutation({
  args: {
    deviceId: v.id("devices"),
    startDate: v.string(),
    endDate: v.string(),
    totalAmount: v.number(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    // Check if device is available
    const device = await ctx.db.get(args.deviceId);
    if (!device || !device.isAvailable) {
      throw new Error("Device is not available");
    }

    // Check if item already exists in cart
    const existingItem = await ctx.db
      .query("cart")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .filter((q) => q.eq(q.field("deviceId"), args.deviceId))
      .first();

    if (existingItem) {
      // Update existing item
      await ctx.db.patch(existingItem._id, {
        startDate: args.startDate,
        endDate: args.endDate,
        totalAmount: args.totalAmount,
      });
      return existingItem._id;
    } else {
      // Add new item
      return await ctx.db.insert("cart", {
        userId,
        ...args,
      });
    }
  },
});

// Remove item from cart
export const removeFromCart = mutation({
  args: { cartItemId: v.id("cart") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const cartItem = await ctx.db.get(args.cartItemId);
    if (!cartItem || cartItem.userId !== userId) {
      throw new Error("Cart item not found");
    }

    await ctx.db.delete(args.cartItemId);
  },
});

// Clear cart
export const clearCart = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const cartItems = await ctx.db
      .query("cart")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    await Promise.all(
      cartItems.map((item) => ctx.db.delete(item._id))
    );
  },
});
