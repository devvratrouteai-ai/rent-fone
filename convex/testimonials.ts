import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Get approved testimonials
export const getTestimonials = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("testimonials")
      .filter((q) => q.eq(q.field("isApproved"), true))
      .order("desc")
      .take(6);
  },
});

// Add testimonial
export const addTestimonial = mutation({
  args: {
    customerName: v.string(),
    content: v.string(),
    rating: v.number(),
    deviceCategory: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    return await ctx.db.insert("testimonials", {
      customerId: userId,
      ...args,
      isApproved: false, // Requires admin approval
    });
  },
});

// Get all testimonials (admin only)
export const getAllTestimonials = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const userProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!userProfile || userProfile.role !== "admin") {
      throw new Error("Admin access required");
    }

    return await ctx.db.query("testimonials").order("desc").collect();
  },
});

// Approve testimonial (admin only)
export const approveTestimonial = mutation({
  args: {
    testimonialId: v.id("testimonials"),
    isApproved: v.boolean(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const userProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!userProfile || userProfile.role !== "admin") {
      throw new Error("Admin access required");
    }

    await ctx.db.patch(args.testimonialId, {
      isApproved: args.isApproved,
    });
  },
});
