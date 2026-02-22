"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { Id } from "../../../../convex/_generated/dataModel";

// Takes a Unix timestamp (number), returns a human-readable string
function formatTimestamp(createdAt: number): string {
  const messageDate = new Date(createdAt);
  const now = new Date();

  const isToday = messageDate.toDateString() === now.toDateString();
  const isSameYear = messageDate.getFullYear() === now.getFullYear();

  const time = messageDate.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  if (isToday) {
    // e.g. "2:34 PM"
    return time;
  }

  const date = messageDate.toLocaleDateString([], {
    month: "short",
    day: "numeric",
    // only include year if it's a different year
    ...(isSameYear ? {} : { year: "numeric" }),
  });

  // e.g. "Feb 15, 2:34 PM"  or  "Feb 15 2023, 2:34 PM"
  return `${date}, ${time}`;
}

export default function ConversationPage() {
  const params = useParams();
  const conversationId = params.conversationId as Id<"conversations">;

  const [body, setBody] = useState("");

  const messages = useQuery(api.messages.getMessages, { conversationId });
  const sendMessage = useMutation(api.messages.sendMessage);

  const handleSend = async () => {
    if (!body.trim()) return;
    await sendMessage({ conversationId, body });
    setBody("");
  };

  return (
    <div>
      <h1>Chat</h1>

      <div>
        {messages?.length === 0 && <p>No messages yet. Say hi!</p>}

        {messages?.map((message) => (
          <div key={message._id}>
            <strong>{message.senderName}</strong>
            <span> {message.body}</span>
            <small> · {formatTimestamp(message.createdAt)}</small>
          </div>
        ))}
      </div>

      <div>
        <input
          value={body}
          onChange={(e) => setBody(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type a message..."
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}


