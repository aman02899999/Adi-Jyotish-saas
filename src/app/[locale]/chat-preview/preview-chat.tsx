"use client";

import { useState, type FormEvent } from "react";
import { Sparkles } from "lucide-react";
import { TurnstileWidget, isTurnstileEnabled } from "@/components/turnstile-widget";
import { Link } from "@/i18n/navigation";
import { matchPreviewTopic, previewTopics, type PreviewTopic } from "@/lib/chat-preview";
import styles from "./preview.module.css";

export function PreviewChat({ locale }: { locale: "en" | "hi" }) {
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [pending, setPending] = useState(false);
  const [answer, setAnswer] = useState<{ topic: PreviewTopic; reply: string; source: "ai" | "guide" }>();
  const [question, setQuestion] = useState("");
  const [unmatched, setUnmatched] = useState(false);
  const hindi = locale === "hi";

  function submitQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const topic = matchPreviewTopic(question);
    if (topic) {
      setQuestion("");
      void ask(topic);
    } else {
      setAnswer(undefined);
      setUnmatched(true);
    }
  }

  async function ask(topic: PreviewTopic) {
    setUnmatched(false);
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
        {unmatched ? (
          <p className={styles.bubble}>{hindi ? "कुंडली, पंचांग, कुंडली मिलान या बुकिंग में से एक विषय चुनें।" : "Choose one topic to continue: Kundli, Panchang, compatibility or booking."}</p>
        ) : answer ? (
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
      <form className={styles.askForm} onSubmit={submitQuestion}>
        <label htmlFor="jyotish-guide-question">{hindi ? "अपना सवाल लिखें" : "Type a question"}</label>
        <div>
          <input id="jyotish-guide-question" value={question} onChange={(event) => setQuestion(event.currentTarget.value)} maxLength={180} autoComplete="off" />
          <button type="submit" disabled={pending || !question.trim()}>{hindi ? "पूछें" : "Ask"}</button>
        </div>
        <small>{hindi ? "जन्म विवरण या फ़ोन नंबर साझा न करें।" : "Keep birth details and phone numbers out of your question."}</small>
      </form>
      <div className={styles.topics}>
        {(Object.keys(previewTopics) as PreviewTopic[]).map((topic) => (
          <button key={topic} type="button" disabled={pending} onClick={() => void ask(topic)}>{previewTopics[topic][locale]}</button>
        ))}
      </div>
      {isTurnstileEnabled() && <TurnstileWidget key={attempt} onVerify={setToken} />}
    </section>
  );
}
