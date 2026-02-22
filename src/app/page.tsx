"use client";

import { useEffect, useState } from "react";
import { useUser, SignInButton, UserButton } from "@clerk/nextjs";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useRouter } from "next/navigation";
import { Id } from "../../convex/_generated/dataModel";

export default function Home() {
  const { user, isLoaded } = useUser();
  const createUser = useMutation(api.users.createUser);
  const createOrGetConversation = useMutation(api.conversations.createOrGetConversation);
  const users = useQuery(api.users.getUsers);
  const conversations = useQuery(api.conversations.getConversations);

  const [searchTerm, setSearchTerm] = useState("");

  const router = useRouter();

  useEffect(() => {
    if (!user) return;

    createUser({
      clerkId: user.id,
      name: user.fullName || "",
      email: user.primaryEmailAddress?.emailAddress || "",
      imageUrl: user.imageUrl,
    });
  }, [user, createUser]);

  if (!isLoaded) return null;

  const filteredUsers = users?.filter((u) =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {!user ? (
        <SignInButton />
      ) : (
        <>
          <UserButton />
          <p>Welcome Home 🚀</p>

          {/* --- CONVERSATIONS SIDEBAR --- */}
          <div>
            <h2>Your Conversations</h2>
            {conversations?.length === 0 && <p>No conversations yet. Search a user to start one!</p>}
            {conversations?.map((conv) => (
              <div
                key={conv._id}
                onClick={() => router.push(`/chat/${conv._id}`)}
                style={{ cursor: "pointer", borderBottom: "1px solid #ccc", padding: "8px" }}
              >
                <strong>{conv.otherUserName}</strong>
                <p>{conv.lastMessageBody}</p>
              </div>
            ))}
          </div>

          {/* --- USER SEARCH --- */}
          <div>
            <h2>Find Users</h2>
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search users..."
            />

            {filteredUsers?.length === 0 && searchTerm !== "" && <p>No users found</p>}

          {filteredUsers?.map((u) => (
            <div
              key={u._id}
              onClick={async () => {
                const conversationId = await createOrGetConversation({
                  otherUserId: u._id as Id<"users">,
                });
                router.push(`/chat/${conversationId}`);
              }}
            >
              <p>{u.name}</p>
              <p>{u.email}</p>
            </div>
          ))}
          </div>
        </>
      )}
    </div>
  );
}
