import { ReactNode } from "react";
import Sidebar from "@/components/sidebar/Sidebar";

export default function ChatLayout({ children }: { children: ReactNode }) {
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