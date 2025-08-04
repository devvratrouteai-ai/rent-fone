import { query } from "./_generated/server";
import { v } from "convex/values";

export const getPolicies = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("policies")
      .filter((q) => q.eq(q.field("isActive"), true))
      .collect();
  },
});

export const getPolicyByType = query({
  args: { type: v.union(v.literal("rental_rules"), v.literal("terms"), v.literal("privacy")) },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("policies")
      .withIndex("by_type", (q) => q.eq("type", args.type))
      .filter((q) => q.eq(q.field("isActive"), true))
      .first();
  },
});
