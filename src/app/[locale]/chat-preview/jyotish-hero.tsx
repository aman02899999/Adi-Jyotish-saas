import { Link } from "@/i18n/navigation";
import type { getHomeHeroContent } from "@/lib/site-content";
import { PreviewChat } from "./preview-chat";
import styles from "./preview.module.css";

export function JyotishHero({ language, copy }: {
  language: "en" | "hi";
  copy?: Awaited<ReturnType<typeof getHomeHeroContent>>;
}) {
  const hindi = language === "hi";

  return (
    <section className={styles.hero} aria-labelledby="jyotish-hero-title">
        <div className={styles.intro}>
          <p className={styles.kicker}>{copy?.eyebrow ?? (hindi ? "वैदिक ज्योतिष" : "Vedic astrology")}</p>
          <h1 id="jyotish-hero-title">{copy?.headline ?? (hindi ? "ज्योतिष समझें, अपनी भाषा में।" : "Explore Jyotish, one question at a time.")}{copy?.headlineEm && <> <em>{copy.headlineEm}</em></>}</h1>
          <p>{copy?.lead ?? (hindi ? "कुंडली, पंचांग और कुंडली मिलान समझें, या परामर्श के लिए समय चुनें।" : "Learn how Kundli, Panchang and compatibility work, or find a time to speak with an astrologer.")}</p>
          <nav aria-label={hindi ? "ज्योतिष टूल" : "Astrology tools"}>
            <Link href={copy?.primaryCtaHref ?? "/kundli"}>{copy?.primaryCtaLabel ?? (hindi ? "कुंडली देखें" : "Explore Kundli")} ↗</Link>
            <Link href={copy?.secondaryCtaHref ?? "/book"}>{copy?.secondaryCtaLabel ?? (hindi ? "परामर्श बुक करें" : "Book a consultation")} ↗</Link>
          </nav>
        </div>
        <PreviewChat locale={language} />
    </section>
  );
}
