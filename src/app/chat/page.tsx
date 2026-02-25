import { MessageCircle } from "lucide-react";
import Sidebar from "@/components/sidebar/Sidebar";

export default function ChatDefaultPage() {
  return (
    <>
      <div className="md:hidden h-full">
        <Sidebar />
      </div>

      <div className="hidden md:flex flex-1 flex-col items-center justify-center text-center p-8">
        <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-4">
          <MessageCircle className="w-10 h-8 text-gray-600" />
        </div>

        <h2 className="text-white font-semibold text-lg mb-2">Your Messages</h2>

        <p className="text-gray-500 text-sm max-w-xs">
          Select a conversation from the sidebar, or search for someone to start chatting.
        </p>
      </div>
    </>
  );
}