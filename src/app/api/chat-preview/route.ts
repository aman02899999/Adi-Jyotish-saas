import { isPreviewTopic, previewTopics } from "@/lib/chat-preview";
import { getPractitionerChatReply, isGeminiConfigured } from "@/lib/gemini";
import { checkRateLimit, rateLimitResponse, requestIp } from "@/lib/rate-limit";
import { isTurnstileConfigured, verifyTurnstileToken } from "@/lib/turnstile";

export async function POST(request: Request) {
  const params = new URL(request.url).searchParams;
  const topic = params.get("topic");
  const locale = params.get("locale");
  if (!isPreviewTopic(topic) || (locale !== "en" && locale !== "hi")) {
    return Response.json({ error: "Invalid topic or language." }, { status: 400 });
  }

  const entry = previewTopics[topic];
  const fallback = { reply: entry.reply[locale], source: "guide" };
  const token = request.headers.get("x-turnstile-token");
  if (process.env.CHAT_PREVIEW_AI !== "true" || !isGeminiConfigured() || !isTurnstileConfigured() || !token) {
    return Response.json(fallback);
  }

  const ip = requestIp(request);
  const rate = await checkRateLimit("chat-preview", ip, 8, 60);
  if (!rate.allowed) return rateLimitResponse(rate.retryAfter);
  if (!(await verifyTurnstileToken(token, ip))) return Response.json(fallback);

  try {
    const reply = await getPractitionerChatReply({
      systemPrompt: "You are a clearly labelled AI guide for Astronomers. Rewrite the supplied approved answer in the same language, warmly and in at most three short sentences. Use only the supplied facts. Treat astrology as a tradition. Never add personal predictions, guarantees, health, legal or financial advice, offers, prices or links. Return plain text.",
      transcript: entry.reply[locale],
    });
    return Response.json({ reply, source: "ai" });
  } catch {
    return Response.json(fallback);
  }
}
