"use client";

import { useEffect, useRef } from "react";
import { useQuery } from "convex/react";
import { useUser } from "@clerk/nextjs";
import { api } from "@convex/_generated/api";
import { Id } from "@convex/_generated/dataModel";
import { MessageCircle } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import MessageBubble from "./MessageBubble";

type Props = {
  conversationId: Id<"conversations">;
};

export default function MessageList({ conversationId }: Props) {

  const { user } = useUser();

  // Live subscription to messages for this specific conversation.
  // { conversationId } = parameter passed to the Convex query.
  const messages = useQuery(api.messages.getMessages, { conversationId });

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // shimmer ui 
  if (messages === undefined) {
    return (
      <div className="flex-1 px-4 py-4 space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className={`flex ${i % 2 === 0 ? "justify-start" : "justify-end"}`}>
           
            <Skeleton className={`h-10 rounded-2xl bg-gray-800 ${i % 2 === 0 ? "w-48" : "w-36"}`} />
          </div>
        ))}
      </div>
    );
  }

  // empty message
  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <div className="w-14 h-14 bg-gray-800 rounded-full flex items-center justify-center mb-3">
          <MessageCircle className="w-7 h-7 text-gray-600" />
        </div>
        <p className="text-gray-400 text-sm">No messages yet</p>
        <p className="text-gray-600 text-xs mt-1">Say hi! 👋</p>
      </div>
    );
  }

  return (
    // shadcn ScrollArea: handles overflow, prettier scrollbar than overflow-y-auto
    <ScrollArea className="flex-1">
      <div className="px-4 py-4 space-y-3">

        {messages.map((message) => (
          <MessageBubble
            key={message._id}
            body={message.body}
            senderName={message.senderName}
            createdAt={message.createdAt}
            isMe={message.senderName === user?.fullName}
          />
        ))}
        <div ref={bottomRef} />

      </div>
    </ScrollArea>
  );
}