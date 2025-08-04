import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  userProfiles: defineTable({
    userId: v.id("users"),
    name: v.string(),
    phone: v.string(),
    address: v.optional(v.string()),
    city: v.optional(v.string()),
    state: v.optional(v.string()),
    pincode: v.optional(v.string()),
    occupation: v.optional(v.string()),
    college: v.optional(v.string()),
    collegeId: v.optional(v.id("_storage")),
    role: v.union(v.literal("customer"), v.literal("provider"), v.literal("admin")),
    isVerified: v.boolean(),
    hasAddedDevice: v.optional(v.boolean()),
  }).index("by_user", ["userId"]),

  devices: defineTable({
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
    providerId: v.id("users"),
    isAvailable: v.boolean(),
    isApproved: v.boolean(),
    usageType: v.optional(v.union(
      v.literal("study"),
      v.literal("gaming"),
      v.literal("social_media"),
      v.literal("allrounder"),
      v.literal("others")
    )),
  })
    .index("by_provider", ["providerId"])
    .index("by_availability", ["isAvailable"])
    .index("by_category", ["category"])
    .index("by_usage_type", ["usageType"])
    .index("by_approved_and_available", ["isApproved", "isAvailable"])
    .searchIndex("search_devices", {
      searchField: "name",
      filterFields: ["category", "brand", "isAvailable", "isApproved", "usageType"],
    }),

  rentalRequests: defineTable({
    deviceId: v.id("devices"),
    customerId: v.id("users"),
    providerId: v.id("users"),
    startDate: v.string(),
    endDate: v.string(),
    totalAmount: v.number(),
    status: v.union(
      v.literal("pending"),
      v.literal("approved"),
      v.literal("rejected"),
      v.literal("active"),
      v.literal("completed"),
      v.literal("cancelled")
    ),
    paymentStatus: v.union(
      v.literal("pending"),
      v.literal("paid"),
      v.literal("refunded")
    ),
    notes: v.optional(v.string()),
  })
    .index("by_customer", ["customerId"])
    .index("by_provider", ["providerId"])
    .index("by_device", ["deviceId"])
    .index("by_status", ["status"]),

  cart: defineTable({
    userId: v.id("users"),
    deviceId: v.id("devices"),
    startDate: v.string(),
    endDate: v.string(),
    totalAmount: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_device", ["deviceId"]),

  testimonials: defineTable({
    customerId: v.id("users"),
    customerName: v.string(),
    deviceCategory: v.string(),
    rating: v.number(),
    content: v.string(),
    isApproved: v.boolean(),
  }).index("by_customer", ["customerId"]),

  contactMessages: defineTable({
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    subject: v.string(),
    message: v.string(),
    status: v.union(v.literal("pending"), v.literal("responded")),
  }),

  policies: defineTable({
    type: v.union(v.literal("rental_rules"), v.literal("terms"), v.literal("privacy")),
    title: v.string(),
    content: v.string(),
    isActive: v.boolean(),
  }).index("by_type", ["type"]),

  verificationDocuments: defineTable({
    userId: v.id("users"),
    documentType: v.union(v.literal("aadhar"), v.literal("pan"), v.literal("driving_license"), v.literal("student_id")),
    documentId: v.id("_storage"),
    status: v.union(v.literal("pending"), v.literal("approved"), v.literal("rejected")),
    notes: v.optional(v.string()),
  }).index("by_user", ["userId"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
