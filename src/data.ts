export interface CategoryItem {
  id: string;
  category: string;
  title: string;
  cheapestPlaces: string[];
  tip: string;
  compareUrl: string;
  compareLabel: string;
}

export const CATEGORIES_DATA: CategoryItem[] = [
  {
    id: "1",
    category: "פירות, ירקות ומזון",
    title: "סל מזון ותוצרת טרייה",
    cheapestPlaces: [
      "שווקים פתוחים (מחנה יהודה / הכרמל)",
      "רמי לוי",
      "אושר עד",
      "יוחננוף",
    ],
    tip: 'קניית פירות וירקות בעונה בשוק בשעות הצהריים-אחה"צ חוסכת עד 40%. בסופר – העדיפו מותג פרטי במוצרי בסיס.',
    compareUrl: "https://chp.co.il",
    compareLabel: "השוואת סל ב-CHP",
  },
  {
    id: "2",
    category: "פארם וניקיון",
    title: "טואלטיקה, קוסמטיקה וחומרי ניקוי",
    cheapestPlaces: ["גוד פארם", "מקס סטוק", "אושר עד", "iHerb (אונליין)"],
    tip: 'אל תקנו טואלטיקה במחיר מלא ברשתות הפארם הגדולות – המתינו למבצעי עומק (1+1) או הזמינו תוספים וקוסמטיקה מחו"ל.',
    compareUrl: "https://pricez.co.il",
    compareLabel: "בדיקת מחיר ב-Pricez",
  },
  {
    id: "3",
    category: "מוצרי חשמל",
    title: "מוצרי חשמל לבית ואלקטרוניקה",
    cheapestPlaces: [
      "KSP",
      "מחסני חשמל",
      'קנייה באילת (ללא מע"מ)',
      "מועדוני צרכנות (חבר/הייטקזון)",
    ],
    tip: "דגם של השנה הקודמת זול לרוב ב-20%–30% מדגם חדש עם מפרט כמעט זהה. תמיד השוו מחיר סופי כולל הובלה.",
    compareUrl: "https://zap.co.il",
    compareLabel: "השוואה ב-Zap",
  },
  {
    id: "4",
    category: "ביגוד והנעלה",
    title: "אופנה, נעליים וציוד לבית",
    cheapestPlaces: [
      "AliExpress / Temu",
      "Next / ASOS",
      "רשתות סטוק וביגוד בסיסי",
    ],
    tip: 'בהזמנה מחו"ל, פצלו חבילות כך שכל הזמנה תהיה מתחת לרף $75 (כולל משלוח) כדי להימנע מתשלום 18% מע"מ.',
    compareUrl: "https://next.co.il",
    compareLabel: "מעבר ל-Next ישראל",
  },
  {
    id: "5",
    category: "חשבונות קבועים",
    title: "חשמל, סלולר, אינטרנט וביטוח",
    cheapestPlaces: [
      "ספקי חשמל פרטיים (הנחה 5%-7%)",
      'חבילות סלולר ב-29-39 ש"ח',
      "הר הביטוח",
    ],
    tip: 'שימו תזכורת ביומן חודש לפני סיום "מחיר מבצע" באינטרנט ובסלולר – המחיר קופץ אוטומטית אם לא מתקשרים לחדש.',
    compareUrl: "https://kamaze.co.il",
    compareLabel: "השוואת תקשורת ב-כמה זה?",
  },
];

export const INITIAL_CHECKLIST = [
  {
    id: 1,
    text: "מעבר לספק חשמל פרטי (חיסכון של מאות שקלים בשנה בלי להחליף מונה)",
    done: false,
  },
  {
    id: 2,
    text: "בדיקת חיובים בכרטיס האשראי וביטול מנויים כפולים או לא פעילים",
    done: false,
  },
  { id: 3, text: 'בדיקת כפל ביטוחים באתר הממשלתי "הר הביטוח"', done: false },
  {
    id: 4,
    text: "השוואת מחירי סלולר ואינטרנט ביתי והורדת עלויות",
    done: false,
  },
  {
    id: 5,
    text: "הגדרת הוראת קבע לחיסכון בתחילת החודש (ולא רק ממה שנשאר בסוף)",
    done: false,
  },
  { id: 6, text: "בדיקת דמי ניהול בקרן הפנסיה וקרן ההשתלמות", done: false },
];
export interface CategoryItem {
  id: string;
  category: string;
  title: string;
  cheapestPlaces: string[];
  tip: string;
  compareUrl: string;
  compareLabel: string;
}

export interface ExpenseItem {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
}

export interface ChecklistItem {
  id: number;
  text: string;
  done: boolean;
}

export const CATEGORIES_DATA: CategoryItem[] = [
  {
    id: "1",
    category: "פירות, ירקות ומזון",
    title: "סל מזון ותוצרת טרייה",
    cheapestPlaces: [
      "שווקים פתוחים (מחנה יהודה / הכרמל)",
      "רמי לוי",
      "אושר עד",
      "יוחננוף",
    ],
    tip: 'קניית פירות וירקות בעונה בשוק בשעות הצהריים-אחה"צ חוסכת עד 40%. בסופר – העדיפו מותג פרטי במוצרי בסיס.',
    compareUrl: "https://chp.co.il",
    compareLabel: "השוואת סל ב-CHP",
  },
  {
    id: "2",
    category: "פארם וניקיון",
    title: "טואלטיקה, קוסמטיקה וחומרי ניקוי",
    cheapestPlaces: ["גוד פארם", "מקס סטוק", "אושר עד", "iHerb (אונליין)"],
    tip: 'אל תקנו טואלטיקה במחיר מלא ברשתות הפארם הגדולות – המתינו למבצעי עומק (1+1) או הזמינו תוספים וקוסמטיקה מחו"ל.',
    compareUrl: "https://pricez.co.il",
    compareLabel: "בדיקת מחיר ב-Pricez",
  },
  {
    id: "3",
    category: "מוצרי חשמל",
    title: "מוצרי חשמל לבית ואלקטרוניקה",
    cheapestPlaces: [
      "KSP",
      "מחסני חשמל",
      'קנייה באילת (ללא מע"מ)',
      "מועדוני צרכנות (חבר/הייטקזון)",
    ],
    tip: "דגם של השנה הקודמת זול לרוב ב-20%–30% מדגם חדש עם מפרט כמעט זהה. תמיד השוו מחיר סופי כולל הובלה.",
    compareUrl: "https://zap.co.il",
    compareLabel: "השוואה ב-Zap",
  },
  {
    id: "4",
    category: "ביגוד והנעלה",
    title: "אופנה, נעליים וציוד לבית",
    cheapestPlaces: [
      "AliExpress / Temu",
      "Next / ASOS",
      "רשתות סטוק וביגוד בסיסי",
    ],
    tip: 'בהזמנה מחו"ל, פצלו חבילות כך שכל הזמנה תהיה מתחת לרף $75 (כולל משלוח) כדי להימנע מתשלום 18% מע"מ.',
    compareUrl: "https://next.co.il",
    compareLabel: "מעבר ל-Next ישראל",
  },
  {
    id: "5",
    category: "חשבונות קבועים",
    title: "חשמל, סלולר, אינטרנט וביטוח",
    cheapestPlaces: [
      "ספקי חשמל פרטיים (הנחה 5%-7%)",
      'חבילות סלולר ב-29-39 ש"ח',
      "הר הביטוח",
    ],
    tip: 'שימו תזכורת ביומן חודש לפני סיום "מחיר מבצע" באינטרנט ובסלולר – המחיר קופץ אוטומטית אם לא מתקשרים לחדש.',
    compareUrl: "https://kamaze.co.il",
    compareLabel: "השוואת תקשורת ב-כמה זה?",
  },
];

export const INITIAL_CHECKLIST: ChecklistItem[] = [
  {
    id: 1,
    text: "מעבר לספק חשמל פרטי (חיסכון של מאות שקלים בשנה בלי להחליף מונה)",
    done: false,
  },
  {
    id: 2,
    text: "בדיקת חיובים בכרטיס האשראי וביטול מנויים כפולים או לא פעילים",
    done: false,
  },
  { id: 3, text: 'בדיקת כפל ביטוחים באתר הממשלתי "הר הביטוח"', done: false },
  {
    id: 4,
    text: "השוואת מחירי סלולר ואינטרנט ביתי והורדת עלויות",
    done: false,
  },
  {
    id: 5,
    text: "הגדרת הוראת קבע לחיסכון בתחילת החודש (ולא רק ממה שנשאר בסוף)",
    done: false,
  },
  { id: 6, text: "בדיקת דמי ניהול בקרן הפנסיה וקרן ההשתלמות", done: false },
];
