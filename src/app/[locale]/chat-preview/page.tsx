import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { PreviewChat } from "./preview-chat";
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
      <div className={styles.hero}>
        <section className={styles.intro}>
          <p className={styles.kicker}>{hindi ? "वैदिक ज्योतिष" : "Vedic astrology"}</p>
          <h1>{hindi ? "ज्योतिष समझें, अपनी भाषा में।" : "Explore Jyotish, one question at a time."}</h1>
          <p>{hindi ? "कुंडली, पंचांग और कुंडली मिलान समझें, या परामर्श के लिए समय चुनें।" : "Learn how Kundli, Panchang and compatibility work, or find a time to speak with an astrologer."}</p>
          <nav aria-label={hindi ? "ज्योतिष टूल" : "Astrology tools"}>
            <Link href="/kundli">{hindi ? "कुंडली देखें" : "Explore Kundli"} ↗</Link>
            <Link href="/book">{hindi ? "परामर्श बुक करें" : "Book a consultation"} ↗</Link>
          </nav>
        </section>
        <PreviewChat locale={language} />
      </div>
      <footer className={styles.footer}>
        <span>{hindi ? "ज्योतिष एक परंपरा है। इसे आत्मचिंतन के लिए इस्तेमाल करें।" : "Astrology is a tradition for reflection."}</span>
        <a href="https://www.instagram.com/adi_jyotish_guru/">Instagram</a>
        <Link href="/privacy">{hindi ? "गोपनीयता" : "Privacy"}</Link>
        <a href="https://github.com/aman02899999/Adi-Jyotish-saas">{hindi ? "सोर्स कोड" : "Source code"}</a>
      </footer>
    </main>
  );
}
