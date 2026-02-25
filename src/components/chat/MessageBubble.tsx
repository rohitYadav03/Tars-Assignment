import { cn } from "@/lib/utils";

function formatTimestamp(createdAt: number): string {
  const messageDate = new Date(createdAt);
  const now = new Date();

  // toDateString() = "Mon Feb 23 2026" — comparing this ignores time
  const isToday = messageDate.toDateString() === now.toDateString();
  const isSameYear = messageDate.getFullYear() === now.getFullYear();

  const time = messageDate.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  if (isToday) return time;

  const date = messageDate.toLocaleDateString([], {
    month: "short",
    day: "numeric",
    ...(isSameYear ? {} : { year: "numeric" }), // add year only if different
  });

  return `${date}, ${time}`;
}

type Props = {
  body: string;
  senderName: string;
  createdAt: number;
  isMe: boolean;
};
// render one message properly 
export default function MessageBubble({ body, senderName, createdAt, isMe }: Props) {
  return (
    <div className={cn(
      "flex flex-col max-w-[75%]",
      isMe ? "items-end ml-auto" : "items-start mr-auto"
    )}>

      {!isMe && (
        <p className="text-xs text-gray-500 mb-1 px-1">{senderName}</p>
      )}

      <div className={cn(
        "px-4 py-2.5 rounded-2xl text-sm break-words",
        isMe
          ? "bg-indigo-500 text-white rounded-br-sm"
          : "bg-gray-800 text-gray-100 rounded-bl-sm"
      )}>
        {body}
      </div>

      <p className="text-xs text-gray-600 mt-1 px-1">
        {formatTimestamp(createdAt)}
      </p>

    </div>
  );
}