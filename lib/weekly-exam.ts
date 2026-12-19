// সাপ্তাহিক লাইভ পরীক্ষা — প্রতি বৃহস্পতিবার রাত ৯টা (Asia/Dhaka)।
// প্রতি সপ্তাহে মাত্র একটা বিষয়, সবার আছে এমন সাধারণ বিষয় ঘুরে ঘুরে।
export const WEEK_SUBJECTS = ["বাংলা", "ইংরেজি", "গণিত", "ICT"];
export function dhakaNow(): Date {
  return new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Dhaka" }));
}
export function examThursday(from = dhakaNow()): Date {
  const d = new Date(from);
  d.setHours(21, 0, 0, 0);
  const diff = (4 - d.getDay() + 7) % 7;
  d.setDate(d.getDate() + diff);
  if (from.getTime() > d.getTime() + 60 * 60 * 1000) d.setDate(d.getDate() + 7);
  return d;
}
export function weekSubject(thursday = examThursday()): string {
  const epoch = new Date(2026, 11, 24);
  const weeks = Math.round((thursday.getTime() - epoch.getTime()) / (7 * 24 * 3600 * 1000));
  const i = ((weeks % WEEK_SUBJECTS.length) + WEEK_SUBJECTS.length) % WEEK_SUBJECTS.length;
  return WEEK_SUBJECTS[i];
}
export function isLiveNow(now = dhakaNow()): boolean {
  const start = examThursday(now);
  return now.getTime() >= start.getTime() && now.getTime() <= start.getTime() + 60 * 60 * 1000;
}
export const PASS_PERCENT = 60;
export const PASS_POINTS = 100;
