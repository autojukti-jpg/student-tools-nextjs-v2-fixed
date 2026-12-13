import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "ডিপ্লোমা CGPA (Regulation ২০১৬) | Student Tools",
  description: "BTEB Regulation 2016-এর ওজন (§1.8.3) অনুযায়ী ডিপ্লোমা CGPA হিসাব করো — ৮ সেমিস্টারের GPA দিলেই।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
