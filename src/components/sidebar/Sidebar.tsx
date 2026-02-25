"use client";

import { useEffect, useState } from "react";
import { useUser, UserButton } from "@clerk/nextjs";
import { useMutation, useQuery } from "convex/react";
import { useRouter, usePathname } from "next/navigation";
import { api } from "@convex/_generated/api";
import { Id } from "@convex/_generated/dataModel";
import { MessageCircle, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

export default function Sidebar() {

  const { user } = useUser();

  const router = useRouter();
  const pathname = usePathname(); // current URL — used to highlight active conv

  // Call it when you want to write to the database.
  const createUser = useMutation(api.users.createUser);
  const createOrGetConversation = useMutation(api.conversations.createOrGetConversation);

  // useQuery = LIVE subscription. Auto-updates when DB changes.
  const conversations = useQuery(api.conversations.getConversations);
  const users = useQuery(api.users.getUsers);

  const [searchTerm, setSearchTerm] = useState("");

  // It syncs logged-in Clerk user into Convex (so user exists in DB)
  useEffect(() => {
    if (!user) return; 
    createUser({
      clerkId: user.id,
      name: user.fullName || "",
      email: user.primaryEmailAddress?.emailAddress || "",
      imageUrl: user.imageUrl,
    });
  }, [user, createUser]);

  // Filter users by search term (case insensitive)
  const filteredUsers = users?.filter((u) =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Click a user from search → open/create conversation
  const handleUserClick = async (userId: Id<"users">) => {
  
    const conversationId = await createOrGetConversation({ otherUserId: userId });
    setSearchTerm(""); 
    router.push(`/chat/${conversationId}`);
  };

  return (
    <div className="flex flex-col h-full bg-gray-950">

      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-indigo-500 rounded-lg flex items-center justify-center">
            <MessageCircle className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-bold text-sm">LiveChat</span>
        </div>

        {/*
          UserButton from @clerk/nextjs
          Shows logged-in user's profile picture.
          Clicking opens Clerk's dropdown: Manage Account + Sign Out.
          We don't build any of this — Clerk handles it all.
        */}
        <div className="flex items-center gap-2 min-w-0">
          <div className="text-right min-w-0">
            <p className="text-xs text-gray-200 truncate max-w-28">
              {user?.fullName || user?.firstName || "You"}
            </p>
          </div>
          <UserButton />
        </div>
      </div>

      {/*SEARCH INPUT  */}
      <div className="px-4 py-3 border-b border-gray-800">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
        
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search people..."
            className="pl-9 bg-gray-800 border-gray-700 text-gray-100 placeholder:text-gray-500 focus-visible:ring-indigo-500"
          />
        </div>
      </div>

  
      <ScrollArea className="flex-1">

        {searchTerm && (
          <div className="py-2">
            <p className="px-4 py-2 text-xs text-gray-500 uppercase tracking-wider font-medium">
              People
            </p>

            {filteredUsers?.length === 0 && (
              <p className="px-4 py-4 text-sm text-gray-500 text-center">No users found</p>
            )}

            {filteredUsers?.map((u) => (
              <button
                key={u._id}
                onClick={() => handleUserClick(u._id as Id<"users">)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 transition-colors text-left"
              >
                <Avatar className="w-10 h-10 shrink-0">
                  <AvatarImage src={u.imageUrl} alt={u.name} />
                  <AvatarFallback className="bg-indigo-500 text-white text-sm">
                    {u.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-100 truncate">{u.name}</p>
                  <p className="text-xs text-gray-500 truncate">{u.email}</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {!searchTerm && (
          <div className="py-2">
            <p className="px-4 py-2 text-xs text-gray-500 uppercase tracking-wider font-medium">
              Messages
            </p>

            {conversations?.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-center px-4">
                <MessageCircle className="w-8 h-8 text-gray-700 mb-3" />
                <p className="text-gray-400 text-sm">No conversations yet</p>
                <p className="text-gray-600 text-xs mt-1">Search for someone to start chatting</p>
              </div>
            )}

            {conversations?.map((conv) => {
              const isActive = pathname === `/chat/${conv._id}`;

              return (
                <button
                  key={conv._id}
                  onClick={() => router.push(`/chat/${conv._id}`)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 transition-colors text-left",
                    isActive
                      ? "bg-indigo-500/10 border-r-2 border-indigo-500"
                      : "hover:bg-gray-800/60"
                  )}
                >
                  <Avatar className="w-10 h-10 shrink-0">
                    <AvatarImage src={conv.otherUserImage} alt={conv.otherUserName} />
                    <AvatarFallback className="bg-indigo-500 text-white text-sm">
                      {conv.otherUserName.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <p className={cn(
                      "text-sm font-medium truncate",
                      isActive ? "text-indigo-300" : "text-gray-100"
                    )}>
                      {conv.otherUserName}
                    </p>
                    <p className="text-xs text-gray-500 truncate mt-0.5">
                      {conv.lastMessageBody || "Start a conversation"}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}

      </ScrollArea>
    </div>
  );
}