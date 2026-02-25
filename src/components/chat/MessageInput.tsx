"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@convex/_generated/api";
import { Id } from "@convex/_generated/dataModel";
import { AlertCircle, Loader2, SendHorizonal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Props = {
  conversationId: Id<"conversations">;
};

export default function MessageInput({ conversationId }: Props) {
  const [body, setBody] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [failedMessage, setFailedMessage] = useState<string | null>(null);

  // useMutation gives us a function to call to write to Convex DB.
  const sendMessage = useMutation(api.messages.sendMessage);

  const sendWithRetrySupport = async (messageBody: string) => {
    if (!messageBody.trim() || isSending) return;

    setIsSending(true);
    setSendError(null);

    try {
      await sendMessage({ conversationId, body: messageBody.trim() });
      setFailedMessage(null);

      if (messageBody.trim() === body.trim()) {
        setBody("");
      }
    } catch {
      setFailedMessage(messageBody.trim());
      setSendError("Message failed to send. Please retry.");
    } finally {
      setIsSending(false);
    }
  };

  const handleSend = async () => {
    await sendWithRetrySupport(body);
  };

  const handleRetry = async () => {
    if (!failedMessage) return;
    await sendWithRetrySupport(failedMessage);
  };

  return (
    // shrink-0 = don't shrink when messages area is large
    <div className="shrink-0 px-4 py-3 border-t border-gray-800 bg-gray-900">
      <div className="flex items-center gap-2">

        {/*
          shadcn Input:
          flex-1 = takes all width except the button
          onKeyDown: Enter (without Shift) = send message
          Shift+Enter = would add newline in future (e.preventDefault skips default Enter behavior)
        */}
        <Input
          value={body}
          onChange={(e) => setBody(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          disabled={isSending}
          placeholder="Type a message..."
          className="flex-1 bg-gray-800 border-gray-700 text-gray-100 placeholder:text-gray-500 focus-visible:ring-indigo-500 rounded-xl"
        />

        {/*
          shadcn Button:
          size="icon" = perfect square, ideal for single icons
          disabled={!body.trim()} = greyed out when nothing typed
          This visually tells the user "nothing to send yet"
          without needing an error message.
        */}
        <Button
          onClick={handleSend}
          disabled={!body.trim() || isSending}
          size="icon"
          className="bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl shrink-0 disabled:opacity-40 cursor-pointer"
        >
          {isSending ? <Loader2 className="w-4 h-4 animate-spin" /> : <SendHorizonal className="w-4 h-4" />}
        </Button>

      </div>

      {sendError && (
        <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2">
          <div className="flex items-center gap-2 min-w-0">
            <AlertCircle className="w-4 h-4 text-red-300 shrink-0" />
            <p className="text-xs text-red-200 truncate">{sendError}</p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={handleRetry}
            disabled={!failedMessage || isSending}
            className="border-red-400/40 bg-transparent text-red-100 hover:bg-red-500/10"
          >
            Retry
          </Button>
        </div>
      )}
    </div>
  );
}