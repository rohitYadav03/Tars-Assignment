import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const createOrGetConversation = mutation({
  args: {
    otherUserId: v.id("users"), // body me otherUserId aara hai
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");
console.log("iden : ", identity);

    const currentUser = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) =>
        q.eq("clerkId", identity.subject)
      )
      .unique();

    if (!currentUser) throw new Error("User not found");

    console.log("current user : ", currentUser);
    

    // get all the converstatoon 
    const conversations = await ctx.db
      .query("conversations")
      .collect();

      console.log("con : ", conversations);
      

    const existing = conversations.find((conv) =>
      conv.members.includes(currentUser._id) &&
      conv.members.includes(args.otherUserId)
    );

    console.log("exi : ", existing);
    

    if (existing) return existing._id;

    // Create new conversation
    return await ctx.db.insert("conversations", {
      members: [currentUser._id, args.otherUserId],
    });
  },
});
