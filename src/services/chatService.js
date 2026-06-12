import apiHandler from "@/lib/apiHandler";

const CHAT_ENDPOINT = import.meta.env.VITE_CHAT_ENDPOINT || "/chat";

function buildFallbackReply(prompt) {
  return `Backend is not connected yet, so this is a local fallback reply for: "${prompt}". Set VITE_API_BASE_URL and your chat route to receive real AI responses.`;
}

function normalizeChatResponse(data, prompt) {
  console.log("Raw API response:", data, data?.data);
  if (typeof data?.data === "string") {
    return data?.data;
  }

  return (
    data?.reply ||
    data?.response ||
    data?.message ||
    data?.data?.reply ||
    buildFallbackReply(prompt)
  );
}

export async function sendChatPrompt(prompt) {
  try {
    const data = await apiHandler.create(CHAT_ENDPOINT, prompt);

    return {
      reply: normalizeChatResponse(data, prompt),
      source: "api",
    };
  } catch (error) {
    if (
      import.meta.env.DEV &&
      (error.message.includes("Network Error") ||
        error.message.includes("Failed to fetch") ||
        error.message.includes("ERR_CONNECTION_REFUSED") ||
        error.message.includes("Request failed"))
    ) {
      return {
        reply: buildFallbackReply(prompt),
        source: "fallback",
      };
    }

    throw error;
  }
}
