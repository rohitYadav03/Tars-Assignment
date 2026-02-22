"use client";

import { useParams } from "next/navigation";

export default function ConversationPage() {
  // useParams reads the dynamic segment from the URL
  // URL: /chat/conv_xyz  →  params.conversationId = "conv_xyz"
  const params = useParams();
  const conversationId = params.conversationId as string;

  return (
    <div>
      <h1>Conversation</h1>
      <p>Conversation ID: {conversationId}</p>
    </div>
  );
}
