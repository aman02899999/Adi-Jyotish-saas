export const previewTopics = {
  kundli: { href: "/kundli", en: "What is a Kundli?", hi: "कुंडली क्या है?", reply: { en: "A Kundli is a birth chart used in Vedic astrology. It maps the traditional planetary positions for a birth date, time and place. You can explore your chart in the Kundli tool.", hi: "कुंडली वैदिक ज्योतिष में इस्तेमाल होने वाला जन्म चार्ट है। यह जन्म की तारीख, समय और स्थान के आधार पर ग्रहों की स्थिति दिखाता है। अपनी कुंडली देखने के लिए टूल खोलें।" } },
  panchang: { href: "/panchang", en: "What does Panchang show?", hi: "पंचांग में क्या देखें?", reply: { en: "Panchang is a traditional calendar. It shows details such as tithi, nakshatra and other parts of the lunar day. The daily tool is a good place to start.", hi: "पंचांग एक पारंपरिक कैलेंडर है। इसमें तिथि, नक्षत्र और चंद्र दिवस की अन्य जानकारी मिलती है। शुरुआत आज के पंचांग से करें।" } },
  matching: { href: "/kundli-matching", en: "How does Kundli matching work?", hi: "कुंडली मिलान कैसे होता है?", reply: { en: "Traditional Ashtakoot matching compares eight factors in two birth charts. The score can start a conversation. Decisions about a relationship are yours to make.", hi: "पारंपरिक अष्टकूट मिलान में दो कुंडलियों के आठ पहलुओं की तुलना होती है। इस स्कोर को बातचीत की शुरुआत की तरह देखें। रिश्ते का फैसला आपका है।" } },
  consultation: { href: "/book", en: "How do I book a consultation?", hi: "परामर्श कैसे बुक करें?", reply: { en: "Open the booking page to view services and available times. You can review the details before choosing a session.", hi: "सेवाएँ और उपलब्ध समय देखने के लिए बुकिंग पेज खोलें। सेशन चुनने से पहले उसकी जानकारी देख लें।" } },
} as const;

export type PreviewTopic = keyof typeof previewTopics;

export function isPreviewTopic(value: unknown): value is PreviewTopic {
  return typeof value === "string" && Object.hasOwn(previewTopics, value);
}
