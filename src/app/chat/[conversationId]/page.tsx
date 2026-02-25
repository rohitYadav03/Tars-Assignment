// FILE: app/chat/[conversationId]/page.tsx   route: /chat/:id
// ─────────────────────────────────────────────────────────────
// WHAT: The actual chat screen for one conversation.
//       3 sections: Header (who you're talking to) + Messages + Input
//
// WHY [conversationId] IN FOLDER NAME:
//   Square brackets = dynamic route in Next.js.
//   /chat/abc123 and /chat/xyz789 both use THIS file.
//   useParams() gives us the actual ID from the URL.
//
// WHY "use client":
//   useParams(), useQuery(), useRouter() are all hooks.
//   Hooks = client components only. Server components can't use them.
// ─────────────────────────────────────────────────────────────

"use client";

import { useParams, useRouter } from "next/navigation";
import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import { Id } from "@convex/_generated/dataModel";
import { ChevronLeft } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import MessageList from "@/components/chat/MessageList";
import MessageInput from "@/components/chat/MessageInput";

export default function ConversationPage() {

  const params = useParams();
  const router = useRouter();
  const conversationId = params.conversationId as Id<"conversations">;

  // useQuery = LIVE subscription to Convex DB.
  const conversations = useQuery(api.conversations.getConversations);

  // Find THIS specific conversation from the list
  const currentConv = conversations?.find((c) => c._id === conversationId);

  return ( // Header , Message , Input
    <div className="flex flex-col h-full bg-gray-950">

      <div className="flex items-center gap-3 px-3 py-3 border-b border-gray-800 bg-gray-900 shrink-0">

        <Button
          onClick={() => router.push("/chat")}
          variant="ghost"
          size="icon"
          className="md:hidden text-gray-400 hover:text-white hover:bg-gray-800"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        {currentConv ? (
          <>
            <Avatar className="w-9 h-9 shrink-0">
              <AvatarImage src={currentConv.otherUserImage} alt={currentConv.otherUserName} />
              <AvatarFallback className="bg-indigo-500 text-white text-sm font-medium">
                {currentConv.otherUserName.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <p className="text-white font-semibold text-sm truncate">
                {currentConv.otherUserName}
              </p>
              <p className="text-gray-500 text-xs">Online</p>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <Skeleton className="w-9 h-9 rounded-full bg-gray-800" />
            <Skeleton className="w-32 h-4 bg-gray-800" />
          </div>
        )}

      </div>

{/*This renders all message , and handles loading, empty, and normal list. */}
      <MessageList conversationId={conversationId} />

{/* This handles message bubble UI and timestamp formatting */}
      <MessageInput conversationId={conversationId} />

    </div>
  );
}