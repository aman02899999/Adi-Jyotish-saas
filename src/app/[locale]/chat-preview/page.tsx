import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { JyotishHero } from "./jyotish-hero";
import styles from "./preview.module.css";

export const metadata: Metadata = {
  title: "Astronomers Chat Preview",
  robots: { index: false, follow: false },
};

export default async function ChatPreviewPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const language = locale === "hi" ? "hi" : "en";
  const hindi = language === "hi";

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}><Sparkles aria-hidden="true" size={20} /> Astronomers<span>.in</span></Link>
        <Link href="/chat-preview" locale={hindi ? "en" : "hi"}>{hindi ? "English" : "हिंदी"}</Link>
      </header>
      <JyotishHero language={language} />
      <footer className={styles.footer}>
        <span>{hindi ? "ज्योतिष एक परंपरा है। इसे आत्मचिंतन के लिए इस्तेमाल करें।" : "Astrology is a tradition for reflection."}</span>
        <a href="https://www.instagram.com/adi_jyotish_guru/">Instagram</a>
        <Link href="/privacy">{hindi ? "गोपनीयता" : "Privacy"}</Link>
        <a href="https://github.com/aman02899999/Adi-Jyotish-saas">{hindi ? "सोर्स कोड" : "Source code"}</a>
      </footer>
    </main>
  );
}
