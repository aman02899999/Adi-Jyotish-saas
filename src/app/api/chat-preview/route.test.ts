import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const provider = vi.hoisted(() => ({ reply: vi.fn(), verify: vi.fn() }));
vi.mock("@/lib/gemini", () => ({ isGeminiConfigured: () => true, getPractitionerChatReply: provider.reply }));
vi.mock("@/lib/turnstile", () => ({ isTurnstileConfigured: () => true, verifyTurnstileToken: provider.verify }));

function request(topic: string, locale = "en", verified = false) {
  return new Request(`https://www.astronomers.in/api/chat-preview?${new URLSearchParams({ topic, locale })}`, {
    method: "POST",
    headers: verified ? { "x-turnstile-token": "test" } : {},
  });
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetAllMocks();
});

describe("chat preview", () => {
  it("rejects unapproved and inherited topic names", async () => {
    expect((await POST(request("toString"))).status).toBe(400);
    expect((await POST(request("kundli", "other"))).status).toBe(400);
    expect(provider.reply).not.toHaveBeenCalled();
  });

  it("returns a saved Hindi guide when AI is disabled", async () => {
    vi.stubEnv("CHAT_PREVIEW_AI", "false");
    const response = await POST(request("kundli", "hi", true));
    expect(await response.json()).toMatchObject({ source: "guide", reply: expect.stringContaining("कुंडली") });
    expect(provider.reply).not.toHaveBeenCalled();
  });

  it("generates a labelled reply only after verification", async () => {
    vi.stubEnv("CHAT_PREVIEW_AI", "true");
    provider.verify.mockResolvedValueOnce(false).mockResolvedValueOnce(true);
    provider.reply.mockResolvedValue("Start with the daily calendar.");
    expect(await (await POST(request("panchang", "en", true))).json()).toMatchObject({ source: "guide" });
    expect(provider.reply).not.toHaveBeenCalled();
    expect(await (await POST(request("panchang", "en", true))).json()).toEqual({
      source: "ai",
      reply: "Start with the daily calendar.",
    });
  });

  it("returns the saved guide if generation fails", async () => {
    vi.stubEnv("CHAT_PREVIEW_AI", "true");
    provider.verify.mockResolvedValue(true);
    provider.reply.mockRejectedValue(new Error("unavailable"));
    expect(await (await POST(request("matching", "en", true))).json()).toMatchObject({ source: "guide" });
  });
});
