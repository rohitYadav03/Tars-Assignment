"use client"
import { useAuth } from "@clerk/nextjs";
// Clerk se current session token lene ke liye
import {  ConvexReactClient } from "convex/react";

// ConvexReactClient -> Frontend ko Convex backend se connect karna 
// ConvexProvider -> Ye React Context provider hai, Ye pura app ko Convex access deta hai.
// ConvexProvider -> yhi se  useQuery, useMutation kaam krtha hai 

import { ConvexProviderWithClerk } from "convex/react-clerk";
// ConvexProviderWithClerk -> we use this for cleark auth
// Clerk ka JWT token automatically Convex ko bhejta hai

import { ReactNode } from "react";

const convex  = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export function ConvexClientProvider(
{children} : { children : ReactNode})
{
    return <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
        { children}
    </ConvexProviderWithClerk>
}

// User login → Clerk JWT → ConvexProviderWithClerk token bhejta hai →
// Convex auth.config verify karta hai → backend ko user milta hai