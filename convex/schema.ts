import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";


export default defineSchema({ // pura db strutre define krtha hai  

    users : defineTable({
        clerkId : v.string(),
        name : v.string(),
        email : v.string(),
        imageUrl : v.string(),
    }).index("by_clerkId",["clerkId"]),

    conversations: defineTable({
  members: v.array(v.id("users")),
}).index("by_members", ["members"]),
    
  messages: defineTable({
  conversationId: v.id("conversations"),
  senderId: v.id("users"),
  body: v.string(),
  createdAt: v.number(),
}).index("by_conversationId", ["conversationId"]),
    
})