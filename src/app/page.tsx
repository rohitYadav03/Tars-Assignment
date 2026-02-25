import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { SignInButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { MessageCircle, Zap, Shield, Smartphone } from "lucide-react";

export default async function Home() {
  const { userId } = await auth();

  // Already logged in? Skip landing page entirely.
  if (userId) redirect("/chat");

  return <LandingPage />;
}

function LandingPage() {
  return (
    // full height , dark bg , center content
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">

   {/* card contanier */}
      <div className="w-full max-w-sm bg-gray-900 border border-gray-800 rounded-2xl p-8 space-y-6 text-center">

        <div className="flex justify-center">
          <div className="w-14 h-14 bg-indigo-500 rounded-xl flex items-center justify-center">
            <MessageCircle className="w-7 h-7 text-white" />
          </div>
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-white">LiveChat</h1>
          <p className="text-gray-400 text-sm">Real-time messaging, instantly.</p>
        </div>

        <div className="space-y-2 text-left">

          <div className="flex items-center gap-3 text-sm text-gray-400">
            <div className="w-7 h-7 bg-gray-800 rounded-lg flex items-center justify-center shrink-0">
              <Zap className="w-3.5 h-3.5 text-indigo-400" />
            </div>
            Real-time messaging via Convex
          </div>

          <div className="flex items-center gap-3 text-sm text-gray-400">
            <div className="w-7 h-7 bg-gray-800 rounded-lg flex items-center justify-center shrink-0">
              <Shield className="w-3.5 h-3.5 text-indigo-400" />
            </div>
            Secure auth with Clerk
          </div>

          <div className="flex items-center gap-3 text-sm text-gray-400">
            <div className="w-7 h-7 bg-gray-800 rounded-lg flex items-center justify-center shrink-0">
              <Smartphone className="w-3.5 h-3.5 text-indigo-400" />
            </div>
            Works on desktop and mobile
          </div>

        </div>

        {/*
          SignInButton from @clerk/nextjs*/}
        <SignInButton mode="modal">
          <Button className="w-full bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl cursor-pointer">
            Get Started
          </Button>
        </SignInButton>

      </div>

    </div>
  );
}