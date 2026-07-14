# AdGenius AI — סוכן AI אוטונומי לניהול קמפיינים ב-Meta Ads

מערכת מבוססת AI שמייצרת מודעות (קופי + ויזואל), מקימה ומנהלת קמפיינים ב-Facebook/Instagram (Meta Ads), ואוספת לידים למאגר מרכזי — עם אוטומציות לסנכרון ל-Google Sheets/CRM והתראות אימייל.

## סטאק טכנולוגי

- **Next.js 16** (App Router, TypeScript, Turbopack)
- **Tailwind CSS v4** — עיצוב "Baruch Style" כהה-פרימיום (RTL, זהב, Assistant/Heebo)
- **Framer Motion** — מיקרו-אנימציות
- **Recharts** — ויזואליזציה של נתונים

## מצב הפרויקט: Demo

הפרויקט רץ כרגע במצב **Demo** לפי בחירה מפורשת:

- **נתונים**: מאוחסנים בזיכרון התהליך (לא ב-DB). מתאפסים בכל deploy/cold start — התאמה זמנית לצורך הדגמה.
- **Meta Marketing API / OpenAI (GPT-4o + DALL·E)**: כל האינטגרציות בנויות ומוכנות ([src/lib/integrations](src/lib/integrations)), אך פועלות במצב מדומה (סימולציה) כל עוד לא הוזנו מפתחות אמיתיים.

### כדי לעבור למצב חי

1. גשו לדף **הגדרות** באפליקציה.
2. הזינו:
   - **Meta Marketing API Token** — טוקן גישה לחשבון פרסום (System User Token מומלץ לפרודקשן).
   - **OpenAI API Key** — לצורך יצירת קופי (GPT-4o) ותמונות (DALL·E 3).
   - **Google Sheets Web App URL** — פרסום Apps Script כ-Web App שמקבל POST עם פרטי הליד.
   - **CRM Webhook URL** — endpoint חיצוני כלשהו שמקבל POST עם אובייקט הליד.
3. עבור התראות אימייל בפועל, הגדירו משתנה סביבה `RESEND_API_KEY` (חשבון חינמי ב-[resend.com](https://resend.com)).

> הערה: לפרודקשן אמיתי מומלץ להחליף את שכבת האחסון בזיכרון ב-DB אמיתי (Postgres/Neon/Supabase), ולוודא ש-Meta App עבר App Review לפי ה-scopes הנדרשים (`ads_management`, `leads_retrieval`).

## פיתוח מקומי

```bash
npm install
npm run dev
```

האפליקציה עולה בכתובת http://localhost:3000 ומפנה אוטומטית ל-`/dashboard`.

## דפים

| דף | תיאור |
|---|---|
| `/dashboard` | סטטיסטיקות המרות, גרף ביצועים ל-14 יום, התפלגות סטטוס לידים |
| `/campaigns` | רשימת קמפיינים |
| `/campaigns/new` | אשף יצירת קמפיין: יעד, תקציב, קהל, מוצר → יצירת קריאייטיב אוטומטית ב-AI |
| `/campaigns/[id]` | פרטי קמפיין, מודעות, הפעלה/השהיה, סנכרון ואופטימיזציית תקציב |
| `/leads` | טבלת לידים עם סינון לפי סטטוס, עדכון סטטוס, ייצוא CSV, סימולציית webhook |
| `/settings` | חיבור מפתחות API ואוטומציות |

## מבנה Entities

`User`, `Campaign`, `Ad`, `Lead` — מוגדרים ב-[src/lib/types.ts](src/lib/types.ts).
