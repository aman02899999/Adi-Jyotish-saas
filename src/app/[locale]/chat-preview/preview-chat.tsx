"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { TurnstileWidget, isTurnstileEnabled } from "@/components/turnstile-widget";
import { Link } from "@/i18n/navigation";
import { previewTopics, type PreviewTopic } from "@/lib/chat-preview";
import styles from "./preview.module.css";

export function PreviewChat({ locale }: { locale: "en" | "hi" }) {
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [pending, setPending] = useState(false);
  const [answer, setAnswer] = useState<{ topic: PreviewTopic; reply: string; source: "ai" | "guide" }>();
  const hindi = locale === "hi";

  async function ask(topic: PreviewTopic) {
    setPending(true);
    const fallback = { topic, reply: previewTopics[topic].reply[locale], source: "guide" } as const;
    try {
      const response = await fetch(`/api/chat-preview?${new URLSearchParams({ topic, locale })}`, {
        method: "POST",
        headers: token ? { "x-turnstile-token": token } : undefined,
        signal: AbortSignal.timeout(12_000),
      });
      const body = response.ok ? await response.json() : null;
      setAnswer(body?.source === "ai" && typeof body.reply === "string"
        ? { topic, reply: body.reply, source: "ai" }
        : fallback);
    } catch {
      setAnswer(fallback);
    } finally {
      setPending(false);
      if (token) {
        setToken("");
        setAttempt((value) => value + 1);
      }
    }
  }

  return (
    <section className={styles.chat} aria-labelledby="preview-guide-title">
      <header>
        <span className={styles.icon}><Sparkles aria-hidden="true" size={22} /></span>
        <div>
          <h2 id="preview-guide-title">{hindi ? "ज्योतिष AI गाइड" : "Jyotish AI guide"}</h2>
          <p>{hindi ? "कोई सवाल चुनें" : "Choose a question to start"}</p>
        </div>
      </header>
      <div className={styles.thread} aria-live="polite" aria-busy={pending}>
        {answer ? (
          <>
            <p className={styles.question}>{previewTopics[answer.topic][locale]}</p>
            <div className={styles.bubble}>
              <strong>{answer.source === "ai" ? (hindi ? "AI का जवाब" : "AI answer") : (hindi ? "तैयार गाइड" : "Saved guide")}</strong>
              <p>{answer.reply}</p>
              <Link href={previewTopics[answer.topic].href}>{hindi ? "पेज खोलें" : "Open page"} ↗</Link>
            </div>
          </>
        ) : (
          <p className={styles.bubble}>{hindi ? "नमस्ते! आज आप ज्योतिष के बारे में क्या जानना चाहेंगे?" : "Namaste! What would you like to learn about Jyotish today?"}</p>
        )}
      </div>
      <div className={styles.topics}>
        {(Object.keys(previewTopics) as PreviewTopic[]).map((topic) => (
          <button key={topic} type="button" disabled={pending} onClick={() => void ask(topic)}>{previewTopics[topic][locale]}</button>
        ))}
      </div>
      {isTurnstileEnabled() && <TurnstileWidget key={attempt} onVerify={setToken} />}
    </section>
  );
}
