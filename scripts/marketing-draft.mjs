import { mkdir, writeFile } from "node:fs/promises";

const calendar = [
  ["What a Kundli shows", "कुंडली क्या दिखाती है?", "kundli", "A Kundli maps the planetary positions used in traditional Jyotish for a date, time and place.", "Kundli जन्म के समय और स्थान के आधार पर ग्रहों की पारंपरिक स्थिति दिखाती है।"],
  ["Three words to know in Panchang", "पंचांग के तीन शब्द", "panchang", "Start with tithi, nakshatra and yoga. Each describes a different part of the traditional calendar.", "Tithi, nakshatra और yoga से शुरुआत करें। तीनों पंचांग के अलग पहलू बताते हैं।"],
  ["What goes into Kundli matching?", "कुंडली मिलान कैसे होता है?", "kundli-matching", "Ashtakoot compares eight traditional factors in two charts. A score can be a starting point for reflection.", "Ashtakoot दो कुंडलियों के आठ पहलू देखता है। स्कोर को बातचीत की शुरुआत की तरह लें।"],
  ["Explore your daily horoscope", "आज का राशिफल", "horoscope", "Use a horoscope as a prompt for reflection and choose one practical intention for the day.", "आज का rashifal पढ़कर दिन के लिए एक छोटा, practical इरादा तय करें।"],
];

const date = new Date();
const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", dateStyle: "short" }).formatToParts(date);
const part = (type) => day.find((entry) => entry.type === type).value;
const stamp = `${part("year")}-${part("month")}-${part("day")}`;
const week = Math.floor(Date.parse(stamp) / (7 * 86_400_000));
const [title, hindiTitle, path, english, hinglish] = calendar[week % calendar.length];
const url = new URL(path, "https://www.astronomers.in/");
function tracked(channel) {
  const link = new URL(url);
  link.search = new URLSearchParams({ utm_source: channel, utm_medium: "organic_social", utm_campaign: `jyotish-week-${week}` });
  return link.href;
}

const draft = {
  status: "draft",
  date: stamp,
  topic: title,
  headlineHindi: hindiTitle,
  instagram: {
    caption: `${hindiTitle}\n${hinglish}\n${english}\nFind the tool through the link in bio.\n#Jyotish #VedicAstrology`,
    bioLink: tracked("instagram"),
    asset: `${stamp}-poster.png`,
    altText: `Adi Jyotish Guru poster. ${hindiTitle} — ${title}. Explore the free tool at Astronomers.in.`,
  },
  facebook: { message: `${title}\n\n${english}\n\n${hinglish}\n\n${tracked("facebook")}` },
  youtube: {
    title: `${hindiTitle} | ${title}`,
    narration: `${hindiTitle} ${hinglish} ज़्यादा जानने के लिए Astronomers.in का टूल खोलें।`,
    description: `${english}\nExplore the tool: ${tracked("youtube")}`,
    asset: `${stamp}-short.mp4`,
    cover: `${stamp}-short-cover.png`,
    assetBrief: "This draft is silent and displays the headline on screen. Use the narration as an optional voice-over script.",
  },
};
const output = process.argv[2] ?? "marketing-output";
await mkdir(output, { recursive: true });
const draftPath = `${output}/${stamp}.json`;
await writeFile(draftPath, JSON.stringify(draft, null, 2) + "\n");
console.log(draftPath);
