// সাপ্তাহিক লাইভ পরীক্ষা — প্রতি বৃহস্পতিবার রাত ৯টা (Asia/Dhaka)।
// প্রতি সপ্তাহে একটা সাধারণ বিষয় (সবার আছে) + বিজ্ঞান/মানবিক/ব্যবসায়
// শিক্ষার আলাদা বিষয় একই সময়ে, যাতে সবাই নিজের বইয়ের পরীক্ষা দিতে পারে।
export interface WeekSubjects {
  common: string;
  science: string;
  arts: string;
  commerce: string;
}
export const WEEK_ROTATION: WeekSubjects[] = [
  { common: "বাংলা", science: "পদার্থবিজ্ঞান", arts: "বাংলাদেশ ও বিশ্বপরিচয়", commerce: "হিসাববিজ্ঞান" },
  { common: "ইংরেজি", science: "রসায়ন", arts: "পৌরনীতি ও সুশাসন", commerce: "হিসাববিজ্ঞান" },
  { common: "গণিত", science: "জীববিজ্ঞান", arts: "অর্থনীতি", commerce: "হিসাববিজ্ঞান" },
  { common: "ICT", science: "উচ্চতর গণিত", arts: "ইসলাম ও নৈতিক শিক্ষা", commerce: "হিসাববিজ্ঞান" },
];
export function dhakaNow(): Date {
  return new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Dhaka" }));
}
// এই সপ্তাহের বৃহস্পতিবার রাত ৯টা
export function examThursday(from = dhakaNow()): Date {
  const d = new Date(from);
  d.setHours(21, 0, 0, 0);
  const diff = (4 - d.getDay() + 7) % 7; // 4 = বৃহস্পতিবার
  d.setDate(d.getDate() + diff);
  // বৃহস্পতিবার রাত ১০টা পার হলে পরের সপ্তাহ
  if (from.getTime() > d.getTime() + 60 * 60 * 1000) d.setDate(d.getDate() + 7);
  return d;
}
export function weekIndex(thursday: Date): number {
  const epoch = new Date(2026, 11, 24); // প্রথম পরীক্ষা: ২৪ ডিসেম্বর ২০২৬
  const weeks = Math.round((thursday.getTime() - epoch.getTime()) / (7 * 24 * 3600 * 1000));
  return ((weeks % WEEK_ROTATION.length) + WEEK_ROTATION.length) % WEEK_ROTATION.length;
}
export function weekSubjects(thursday = examThursday()): WeekSubjects {
  return WEEK_ROTATION[weekIndex(thursday)];
}
export function isLiveNow(now = dhakaNow()): boolean {
  const start = examThursday(now);
  return now.getTime() >= start.getTime() && now.getTime() <= start.getTime() + 60 * 60 * 1000;
}
export const PASS_PERCENT = 60;
export const PASS_POINTS = 100;
