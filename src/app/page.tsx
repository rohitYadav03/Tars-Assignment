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

          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search users..."
          />

          {filteredUsers?.length === 0 && <p>No users found</p>}

          {filteredUsers?.map((u) => (
            <div
              key={u._id}
              onClick={async () => {
                // Step 1: call mutation → returns conversationId
                const conversationId = await createOrGetConversation({
                  otherUserId: u._id as Id<"users">,
                });
                // Step 2: navigate to that conversation's page
                router.push(`/chat/${conversationId}`);
              }}
            >
              <p>{u.name}</p>
              <p>{u.email}</p>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
