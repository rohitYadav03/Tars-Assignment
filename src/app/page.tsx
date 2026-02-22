"use client";

import { useEffect } from "react";
import { useUser, SignInButton, UserButton } from "@clerk/nextjs";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export default function Home() {
  const { user, isLoaded } = useUser();
  const createUser = useMutation(api.users.createUser);
  const users = useQuery(api.users.getUsers);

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

  return (
    <div>
      {!user ? (
        <SignInButton />
      ) : (
        <>
          <UserButton />
          <p>Welcome Home 🚀</p>
       {
        users?.map((u) => <div>{u.email}</div>)
       }
        </>
      )}
     
    </div>
  );
}