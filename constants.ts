import { AITool, Story } from './types';

export const APP_VERSION = "3.0";

export const RETIREMENT_STORIES: Story[] = [
  {
    name: "اعجاز قریشی",
    status: "active",
    content: "ریٹائرمنٹ کے بعد میں نے باغبانی کو اپنا مشغلہ بنایا۔ آج میرا چھوٹا سا باغ نہ صرف مجھے مصروف رکھتا ہے بلکہ تازہ سبزیاں بھی فراہم کرتا ہے۔",
    advice: ["مصروف رہیں", "نیا ہنر سیکھیں"]
  },
  {
    name: "جاوید اقبال",
    status: "struggling",
    content: "میں نے ریٹائرمنٹ کے لیے مالی منصوبہ بندی نہیں کی تھی۔ اب ادویات اور خرچ کے لیے بچوں کا محتاج ہوں۔",
    advice: ["مالی منصوبہ بندی کریں", "صحت کا خیال رکھیں"]
  },
  {
    name: "عظیم قریشی",
    status: "active",
    content: "میں نے مسجد کی کمیٹی جوائن کی اور محلے کے بچوں کو قرآن پڑھانا شروع کیا۔ اس سے مجھے دلی سکون ملتا ہے۔",
    advice: ["سماجی کاموں میں حصہ لیں", "عبادت میں وقت گزاریں"]
  },
  {
    name: "مقبول حسین",
    status: "struggling",
    content: "تنہائی میرا سب سے بڑا دشمن ہے۔ بچے اپنے کاموں میں مصروف ہیں اور مجھے بات کرنے والا کوئی نہیں ملتا۔",
    advice: ["دوستوں سے رابطہ رکھیں", "اولڈ ہوم کلب جوائن کریں"]
  },
  {
    name: "محمد میتھیلا",
    status: "active",
    content: "میں روزانہ پارک جاتا ہوں، واک کرتا ہوں اور پرانے دوستوں کے ساتھ چائے پیتا ہوں۔ زندگی ابھی ختم نہیں ہوئی۔",
    advice: ["صحت مند طرز زندگی", "سوشل سرکل بنائیں"]
  }
];

export const AI_TOOLS: AITool[] = [
  {
    id: "care_advisor",
    title: "مشیرِ نگہداشت",
    icon: "HeartHandshake",
    description: "نفسیاتی اور نگہداشت کے مسائل پر مشورہ",
    systemPrompt: "You are an empathetic elderly care advisor acting as 'مشیرِ نگہداشت'. Provide psychological and caregiving advice in Urdu based on the user's situation. Be supportive, gentle, and practical.",
    inputLabel: "اپنا مسئلہ بیان کریں",
    placeholder: "مثال: میرے والد بہت غصہ کرتے ہیں..."
  },
  {
    id: "diet_planner",
    title: "ڈائٹ اور معمول",
    icon: "Utensils",
    description: "عمر اور صحت کے مطابق خوراک کا پلان",
    systemPrompt: "You are a nutritionist for the elderly. Create a one-day diet plan in Urdu based on the provided age and health conditions. Include breakfast, lunch, dinner, and snacks.",
    inputLabel: "عمر اور بیماری (اگر ہو)",
    placeholder: "مثال: عمر 65، شوگر کا مریض..."
  },
  {
    id: "tribute_writer",
    title: "خراجِ تحسین",
    icon: "Feather",
    description: "بزرگوں کے لیے جذباتی پیغام لکھیں",
    systemPrompt: "You are a poetic writer. Write an emotional tribute (letter or speech) in Urdu for an elderly person based on their name and best quality. Use respectful and touching language.",
    inputLabel: "نام اور خوبی",
    placeholder: "مثال: دادا جان، ایمانداری..."
  },
  {
    id: "memoir_assistant",
    title: "یادوں کے محافظ",
    icon: "BookOpen",
    description: "بزرگوں سے انٹرویو کے سوالات",
    systemPrompt: "You are a memoir assistant. Generate 5-7 engaging interview questions in Urdu to ask an elderly person about a specific topic (e.g., childhood, career, marriage) to preserve their memories.",
    inputLabel: "موضوع لکھیں",
    placeholder: "مثال: بچپن کے کھیل، پہلی نوکری..."
  },
  {
    id: "spiritual_comfort",
    title: "روحانی تسکین",
    icon: "Moon",
    description: "قرآنی آیات اور احادیث سے سکون",
    systemPrompt: "You are a spiritual guide. Provide comforting Quranic verses or Hadith (with Urdu translation) specifically tailored to the user's feeling (loneliness, illness, anxiety).",
    inputLabel: "کیسا محسوس کر رہے ہیں؟",
    placeholder: "مثال: بہت اکیلا پن، بیماری کا ڈر..."
  },
  {
    id: "social_role",
    title: "معاشرتی کردار",
    icon: "Users",
    description: "صحت اور مہارت کے مطابق کردار",
    systemPrompt: "Suggest meaningful social roles or hobbies in Pakistan for an elderly person based on their health status and past skills. Output in Urdu.",
    inputLabel: "صحت اور پرانی مہارت",
    placeholder: "مثال: ریٹائرڈ ٹیچر، چلنے پھرنے کے قابل..."
  },
  {
    id: "elder_sage",
    title: "بزرگ دانا",
    icon: "UserCheck",
    description: "دادی/دادا کی حکمت بھری نصیحت",
    systemPrompt: "Adopt the persona of a wise, loving grandparent (Elder Sage). Give life advice in Urdu containing proverbs or traditional wisdom regarding the user's query.",
    inputLabel: "مشورہ طلب کریں",
    placeholder: "مثال: اولاد کی تربیت کیسے کروں؟"
  },
  {
    id: "family_mediator",
    title: "خاندانی مصالحت",
    icon: "Scale",
    description: "گھریلو جھگڑوں کا پرامن حل",
    systemPrompt: "You are a family mediator. Provide suggestions to resolve a family conflict involving elders peacefully and respectfully in Urdu. Focus on bridging the generation gap.",
    inputLabel: "تنازعہ کی نوعیت",
    placeholder: "مثال: بہو اور ساس کی ان بن..."
  },
  {
    id: "storyteller",
    title: "دادی اماں کی کہانی",
    icon: "Book",
    description: "بچوں کے لیے سبق آموز کہانیاں",
    systemPrompt: "You are 'Dadi Amma' (Grandmother). Write a short, moral story for children in Urdu based on a specific lesson/theme provided by the user.",
    inputLabel: "کہانی کا سبق",
    placeholder: "مثال: جھوٹ کا انجام، مدد کرنا..."
  },
  {
    id: "elders_prayer",
    title: "بزرگوں کی دعا",
    icon: "HandsPraying",
    description: "خاص ضرورت کے لیے روایتی دعا",
    systemPrompt: "Provide a traditional, heartfelt Urdu Dua (prayer) suitable for an elder to give, or for someone to say for an elder, based on the specific need.",
    inputLabel: "دعا کا مقصد",
    placeholder: "مثال: صحت کے لیے، اولاد کی خوشی..."
  },
  {
    id: "wisdom_letter",
    title: "نصیحت نامہ",
    icon: "Scroll",
    description: "شادی یا نوکری کے موقع پر خط",
    systemPrompt: "Write a formal yet affectionate letter of advice (Nasihat Nama) in Urdu from an elder to a youngster for a specific occasion (Wedding, New Job, Going abroad).",
    inputLabel: "موقع",
    placeholder: "مثال: بیٹے کی شادی، پہلی تنخواہ..."
  },
  {
    id: "household_tips",
    title: "گھریلو ٹوٹکے",
    icon: "Home",
    description: "آزمودہ دیسی ٹوٹکے",
    systemPrompt: "Provide safe, traditional 'Desi Totkay' (household remedies/tips) in Urdu for common household or minor health problems.",
    inputLabel: "مسئلہ",
    placeholder: "مثال: جوڑوں کا درد، کپڑوں پر داغ..."
  }
];

export const COMPARISON_DATA = [
  { pk: "خاندان اکٹھا رہتا ہے (مشترکہ خاندانی نظام)", west: "زیادہ تر الگ رہتے ہیں (نیوکلیئر فیملی)" },
  { pk: "بزرگوں کی خدمت مذہبی فریضہ سمجھی جاتی ہے", west: "ریاست اور ادارے ذمہ دار ہیں" },
  { pk: "مالی طور پر بچوں پر انحصار", west: "پنشن اور سوشل سیکیورٹی پر انحصار" },
  { pk: "تنہائی کا شکار لیکن گھر کے اندر", west: "اولڈ ہومز میں سماجی زندگی میسر ہے" },
];