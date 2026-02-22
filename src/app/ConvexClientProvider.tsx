"use client"
import { ConvexProvider, ConvexReactClient } from "convex/react";
// ConvexReactClient -> Frontend ko Convex backend se connect karna 
// ConvexProvider -> Ye React Context provider hai, Ye pura app ko Convex access deta hai.
// ConvexProvider -> yhi se  useQuery, useMutation kaam krtha hai 

import { ReactNode } from "react";

const convex  = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export function ConvexClientProvider(
{children} : { children : ReactNode})
{
    return <ConvexProvider client={convex}>
        { children}
    </ConvexProvider>
}
