import { describe, expect, it } from "vitest";
import { matchPreviewTopic } from "./chat-preview";

describe("guided question routing", () => {
  it.each([
    ["What is my birth chart?", "kundli"],
    ["Panchang kya hota hai?", "panchang"],
    ["कुंडली मिलान कैसे करें?", "matching"],
    ["परामर्श कैसे बुक करें?", "consultation"],
    ["Can I book an astrologer?", "consultation"],
  ])("routes %s to %s", (question, topic) => {
    expect(matchPreviewTopic(question)).toBe(topic);
  });

  it.each(["", "What is the weather?", "Kundli and Panchang", "book ".repeat(40)])(
    "does not route unsupported or ambiguous text",
    (question) => expect(matchPreviewTopic(question)).toBeUndefined(),
  );
});
