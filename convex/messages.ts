import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const sendMessage = mutation({
  args: { // body validation
    conversationId: v.id("conversations"),
    body: v.string(),
  },
  handler: async (ctx, args) => {
    // Step 1: who is calling this? get Clerk identity
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    // get the current user using the cleark Id
    const currentUser = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .unique();

    if (!currentUser) throw new Error("User not found");

    //  insert the message in the db -> Convex auto triggers real-time update
    return await ctx.db.insert("messages", {
      conversationId: args.conversationId,
      senderId: currentUser._id,
      body: args.body,
      createdAt: Date.now(), 
    });
  },
});

export const getMessages = query({
  args: {
    conversationId: v.id("conversations"),
  },
  handler: async (ctx, args) => {
    // auth check
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];

    // Fetch all messages for this conversation, ordered by createdAt
    const messages = await ctx.db
      .query("messages")
      .withIndex("by_conversationId", (q) =>
        q.eq("conversationId", args.conversationId)
      )
      .order("asc") // oldest first
      .collect();

    // message tabel me sirf senderId or conv Id hai , sort of join in sql jysa krre hai 
    // For each message, also fetch the sender's name so frontend can display it
    const messagesWithSender = await Promise.all( // q map ke andar async fucntion hai , or wo promise return krtha hai , wait for completion
      messages.map(async (message) => {
        const sender = await ctx.db.get(message.senderId);
        return {
          ...message,
          senderName: sender?.name ?? "Unknown",
          senderImage: sender?.imageUrl ?? "",
        };
      })
    );

    return messagesWithSender;
  },
});
