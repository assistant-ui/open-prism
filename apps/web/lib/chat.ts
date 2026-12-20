// Set NEXT_PUBLIC_CHAT_DISABLED="true" to turn the AI assistant off: the
// drawer shows a notice and /api/chat answers 503 without calling OpenAI.
export const chatDisabled = process.env.NEXT_PUBLIC_CHAT_DISABLED === "true";

export const CHAT_DISABLED_MESSAGE =
  "The AI assistant is turned off on this deployment.";
