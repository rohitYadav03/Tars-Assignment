"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { Id } from "../../../../convex/_generated/dataModel";

export default function ConversationPage() {
  const params = useParams();
  const conversationId = params.conversationId as Id<"conversations">;

  const [body, setBody] = useState("");

  // useQuery is a SUBSCRIPTION — not a one-time fetch
  // When any new message is inserted in this conversation,
  // Convex pushes the update and this component re-renders automatically
  const messages = useQuery(api.messages.getMessages, { conversationId });
  const sendMessage = useMutation(api.messages.sendMessage);

  const handleSend = async () => {
    if (!body.trim()) return; // don't send empty messages
    await sendMessage({ conversationId, body });
    setBody(""); // clear input after send
  };

  return (
    <div>
      <h1>Chat</h1>

      {/* Message list */}
      <div>
        {messages?.length === 0 && <p>No messages yet. Say hi!</p>}

        {messages?.map((message) => (
          <div key={message._id}>
            <strong>{message.senderName}</strong>
            <span> {message.body}</span>
            <small> · {new Date(message.createdAt).toLocaleTimeString()}</small>
          </div>
        ))}
      </div>

      {/* Send input */}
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

