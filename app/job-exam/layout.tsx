import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "চাকরি পরীক্ষা প্রস্তুতি — ১২ লেভেল MCQ | Student Tools",
  description: "বিগত চাকরি পরীক্ষার গুরুত্বপূর্ণ বিষয় থেকে ১২ লেভেল, ৩৬০টি MCQ — প্রতিটির ব্যাখ্যা ও উৎসসহ। BCS, ব্যাংক, প্রাইমারি শিক্ষক ধাঁচে।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
