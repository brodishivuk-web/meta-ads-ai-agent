import type { Ad, Campaign, DailyPoint, Lead, User } from "./types";

interface Store {
  user: User;
  campaigns: Campaign[];
  ads: Ad[];
  leads: Lead[];
  history: DailyPoint[];
}

function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

function seed(): Store {
  const now = Date.now();
  const day = 86_400_000;

  const campaigns: Campaign[] = [
    {
      id: "cmp_1",
      name: "מבצע קיץ - קורס דיגיטל",
      objective: "LEAD_GENERATION",
      budgetDaily: 150,
      status: "ACTIVE",
      audience: "גברים ונשים 25-45, ישראל, מתעניינים ביזמות ושיווק דיגיטלי",
      productDescription: "קורס אונליין ללימוד שיווק דיגיטלי מאפס תוך 8 שבועות",
      createdAt: new Date(now - 14 * day).toISOString(),
      metrics: { spend: 2140, impressions: 186_400, clicks: 4920, leads: 213, ctr: 2.64, cpl: 10.05 },
    },
    {
      id: "cmp_2",
      name: "השקת אפליקציית פיננסים",
      objective: "CONVERSIONS",
      budgetDaily: 300,
      status: "ACTIVE",
      audience: "גיל 22-40, ישראל, טכנולוגיה ופיננסים אישיים",
      productDescription: "אפליקציה לניהול תקציב אישי עם AI",
      createdAt: new Date(now - 9 * day).toISOString(),
      metrics: { spend: 4380, impressions: 302_100, clicks: 7650, leads: 341, ctr: 2.53, cpl: 12.84 },
    },
    {
      id: "cmp_3",
      name: "קליניקת שיניים - יעוץ חינם",
      objective: "LEAD_GENERATION",
      budgetDaily: 80,
      status: "PAUSED",
      audience: "רדיוס 15 ק\"מ ממרכז תל אביב, גיל 30-60",
      productDescription: "פגישת יעוץ חינם לטיפולי שיניים אסתטיים",
      createdAt: new Date(now - 21 * day).toISOString(),
      metrics: { spend: 960, impressions: 74_300, clicks: 1810, leads: 96, ctr: 2.44, cpl: 10.0 },
    },
    {
      id: "cmp_4",
      name: "ובינר נדל\"ן - השקעה חכמה",
      objective: "TRAFFIC",
      budgetDaily: 60,
      status: "DRAFT",
      audience: "גיל 35-55, בעלי הון פנוי, מתעניינים בנדל\"ן",
      productDescription: "ובינר חינם על השקעות נדל\"ן בחו\"ל",
      createdAt: new Date(now - 2 * day).toISOString(),
      metrics: { spend: 0, impressions: 0, clicks: 0, leads: 0, ctr: 0, cpl: 0 },
    },
  ];

  const ads: Ad[] = [
    {
      id: "ad_1",
      campaignId: "cmp_1",
      headline: "הופכים אתכם למומחי שיווק דיגיטלי - תוך 8 שבועות בלבד",
      primaryText:
        "רוצים לעבוד מהבית, לבחור את הלקוחות שלכם ולהרוויח בהתאם למאמץ שלכם? הקורס המלא שלנו לוקח אתכם מאפס להשמה תוך 8 שבועות, עם ליווי אישי וקבוצת תמיכה פעילה.",
      description: "השארת פרטים ונקבע לכם שיחת ייעוץ חינם",
      imagePrompt: "אדם צעיר יושב מול מחשב נייד עם גרפים של צמיחה, תאורה חמה, סטייל SaaS פרימיום",
      imageUrl: "",
      destinationUrl: "https://example.com/lp/digital-course",
      performance: { impressions: 92_100, clicks: 2510, spend: 1080, leads: 118 },
    },
    {
      id: "ad_2",
      campaignId: "cmp_1",
      headline: "מהמסך הזה למשרה חדשה - סיפורי הצלחה אמיתיים",
      primaryText:
        "מאות בוגרים כבר עשו את זה. עכשיו תורכם. קורס דיגיטל מלא עם תעודת גמר, פרויקט תיק עבודות וליווי אישי.",
      description: "מקומות אחרונים למחזור הקרוב",
      imagePrompt: "קולאז' של אנשים מחייכים מול מחשבים, סטייל מודרני נקי",
      imageUrl: "",
      destinationUrl: "https://example.com/lp/digital-course",
      performance: { impressions: 94_300, clicks: 2410, spend: 1060, leads: 95 },
    },
    {
      id: "ad_3",
      campaignId: "cmp_2",
      headline: "האפליקציה שסוף סוף עוזרת לכם לחסוך",
      primaryText:
        "AI אישי שמנתח את ההוצאות שלכם, מזהיר לפני חריגה מהתקציב, ועוזר לכם לחסוך בממוצע 18% מההכנסה החודשית.",
      description: "הורדה חינם - התחילו לחסוך היום",
      imagePrompt: "מסך אפליקציה מינימליסטי על iPhone, רקע כהה עם נגיעות זהב",
      imageUrl: "",
      destinationUrl: "https://example.com/app/download",
      performance: { impressions: 302_100, clicks: 7650, spend: 4380, leads: 341 },
    },
  ];

  const statuses: Lead["status"][] = ["NEW", "CONTACTED", "QUALIFIED", "WON", "LOST"];
  const names = ["דניאל כהן", "מאיה לוי", "יוסי אברהם", "נועה בר", "עידן פרץ", "שירה גל", "אלון מזרחי", "טל שני"];
  const leads: Lead[] = Array.from({ length: 24 }).map((_, i) => {
    const campaign = campaigns[i % 3];
    const ad = ads.find((a) => a.campaignId === campaign.id) ?? ads[0];
    return {
      id: uid("lead"),
      campaignId: campaign.id,
      adId: ad.id,
      name: names[i % names.length],
      phone: `05${(i % 9) + 1}-${1000000 + i * 137}`,
      email: `lead${i + 1}@example.com`,
      status: statuses[i % statuses.length],
      receivedAt: new Date(now - i * (day / 3)).toISOString(),
    };
  });

  const history: DailyPoint[] = Array.from({ length: 14 }).map((_, i) => {
    const d = new Date(now - (13 - i) * day);
    const base = 250 + Math.sin(i / 2) * 60;
    return {
      date: d.toISOString().slice(0, 10),
      spend: Math.round(base + i * 8),
      leads: Math.round(10 + Math.sin(i / 1.5) * 4 + i * 0.6),
      clicks: Math.round(320 + Math.cos(i / 2) * 80 + i * 5),
    };
  });

  const user: User = {
    id: "user_1",
    name: "דמו",
    email: "demo@adgenius.ai",
    metaApiToken: null,
    openAiApiKey: null,
    crmWebhookUrl: null,
    googleSheetsUrl: null,
    notificationEmail: "demo@adgenius.ai",
  };

  return { user, campaigns, ads, leads, history };
}

declare global {
  // eslint-disable-next-line no-var
  var __metaAdsStore: Store | undefined;
}

export function getStore(): Store {
  if (!globalThis.__metaAdsStore) {
    globalThis.__metaAdsStore = seed();
  }
  return globalThis.__metaAdsStore;
}

export { uid };
