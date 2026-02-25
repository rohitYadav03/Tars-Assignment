// FILE: lib/utils.ts
// ─────────────────────────────────────────────────────────────
// WHAT: One helper function: cn() for combining CSS class names.
//
// WHY:
//   Problem 1 — Conditional classes:
//     Old way: "px-4 text-white " + (isActive ? "bg-indigo-500" : "bg-gray-800")
//     With cn(): cn("px-4 text-white", isActive && "bg-indigo-500")  ← cleaner
//
//   Problem 2 — Tailwind conflicts:
//     "px-2 px-4" → both apply, px-2 wins (wrong!)
//     cn("px-2", "px-4") → "px-4" (last one wins, correct!)
//
// HOW:
//   clsx  = handles conditional/array class names → returns string
//   twMerge = resolves Tailwind conflicts in that string
//   Together = cn() = clean + conflict-free class names
// ─────────────────────────────────────────────────────────────

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
// ```

// ---

// ## How to migrate from old code to this new code

// **Step 1** — Delete these files from the old code:
// ```
// components/sidebar/Sidebar.tsx      ← replace with new version
// components/chat/MessageList.tsx     ← replace with new version
// components/chat/MessageBubble.tsx   ← replace with new version
// components/chat/MessageInput.tsx    ← replace with new version
// app/layout.tsx                      ← replace
// app/page.tsx                        ← replace
// app/chat/layout.tsx                 ← replace
// app/chat/[conversationId]/page.tsx  ← replace
// ```

// **Step 2** — Add new file:
// ```
// app/chat/page.tsx    ← this is NEW (default empty state page)
// ```

// **Step 3** — The Convex backend files stay 100% untouched:
// ```
// convex/users.ts        ← don't touch
// convex/messages.ts     ← don't touch
// convex/conversations.ts ← don't touch
// convex/auth.config.ts  ← don't touch