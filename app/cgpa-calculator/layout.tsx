import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "CGPA ক্যালকুলেটর | Student Tools",
  description: "ডিপ্লোমা ও BSc CGPA হিসাব করো — BTEB Probidhan-এর যাচাইকৃত ওজন অনুযায়ী, সেমিস্টারভিত্তিক GPA দিলেই।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
