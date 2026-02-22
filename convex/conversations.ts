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

export const getConversations = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];

    // Get current user's Convex _id
    const currentUser = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .unique();

    if (!currentUser) return [];

    // Get all conversations
    const allConversations = await ctx.db.query("conversations").collect();

    // Keep only conversations where current user is a member
    const myConversations = allConversations.filter((conv) =>
      conv.members.includes(currentUser._id)
    );

    // For each conversation, get the other user's info + last message
    const result = await Promise.all(
      myConversations.map(async (conv) => {
        // members has 2 IDs — find the one that is NOT current user
        const otherUserId = conv.members.find((id) => id !== currentUser._id);
        const otherUser = otherUserId ? await ctx.db.get(otherUserId) : null;

        // Get last message: order descending, take first
        const lastMessage = await ctx.db
          .query("messages")
          .withIndex("by_conversationId", (q) =>
            q.eq("conversationId", conv._id)
          )
          .order("desc")
          .first();

        return {
          _id: conv._id,
          otherUserName: otherUser?.name ?? "Unknown",
          otherUserImage: otherUser?.imageUrl ?? "",
          lastMessageBody: lastMessage?.body ?? "No messages yet",
          lastMessageTime: lastMessage?.createdAt ?? conv._creationTime,
        };
      })
    );

    // Sort by most recent message first
    return result.sort((a, b) => b.lastMessageTime - a.lastMessageTime);
  },
});
