// প্রতিটা কাজের রেটিং পয়েন্ট — লিডারবোর্ডে এই পয়েন্ট যোগ হয়।
// Supabase-এর get_leaderboard() ফাংশনেও ঠিক একই হিসাব আছে
// (supabase-12-leaderboard.sql) — একটা বদলালে অন্যটাও বদলাতে হবে।

export interface RatingRule {
  action: string;
  label: string;
  points: string;
}

export const RATING_RULES: RatingRule[] = [
  { action: "exam_score", label: "পরীক্ষা জমা (স্কোর অনুযায়ী)", points: "১০–২০" },
  { action: "weekly_exam_pass", label: "সাপ্তাহিক লাইভ পরীক্ষায় পাশ", points: "১০০" },
  { action: "cv_created", label: "CV বানানো / জমা", points: "২০" },
  { action: "course_progress", label: "কোর্স শেষ করা", points: "১৫" },
  { action: "result_check", label: "রেজাল্ট চেক", points: "৫" },
  { action: "download", label: "ডাউনলোড", points: "৫" },
  { action: "deadline_reminder_signup", label: "ডেডলাইন রিমাইন্ডার", points: "৫" },
  { action: "feedback_submit", label: "ফিডব্যাক পাঠানো", points: "৫" },
  { action: "saved_item", label: "চাকরি / স্কলারশিপ সেভ", points: "৩" },
  { action: "login", label: "প্রতিদিন লগইন", points: "২" },
];

export function pointsForActivity(
  action: string,
  detail: Record<string, unknown> = {},
): number {
  switch (action) {
    case "exam_score":
    case "exam_submit": {
      const pct =
        typeof detail.percent === "number"
          ? detail.percent
          : typeof detail.pct === "number"
            ? detail.pct
            : null;
      if (pct == null || Number.isNaN(pct)) return 10;
      return 10 + Math.min(10, Math.max(0, Math.round(pct / 10)));
    }
    case "weekly_exam_pass":
      return 100;
    case "weekly_exam_fail":
      return 0;
    case "cv_created":
    case "cv_submit":
      return 20;
    case "course_progress":
      return detail.done ? 15 : 0;
    case "result_check":
    case "download":
    case "deadline_reminder_signup":
    case "feedback_submit":
      return 5;
    case "saved_item":
    case "bookmark_add":
      return 3;
    case "login":
      return 2;
    case "saved_item_remove":
    case "bookmark_remove":
    case "logout":
      return 0;
    default:
      return 1;
  }
}
