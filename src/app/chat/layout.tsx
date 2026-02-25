import { ReactNode } from "react";
import Sidebar from "@/components/sidebar/Sidebar";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function ChatLayout({ children }: { children: ReactNode }) {
    const { userId } = await auth();

    if (!userId) {
      redirect("/")
    }

  return (
    <div className="h-screen flex bg-gray-950">

      <div className="hidden md:flex flex-col w-80 border-r border-gray-800 shrink-0">
        <Sidebar />
      </div>
{/* take the complete space after sidebar */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {children}
      </div>

    </div>
  );
}