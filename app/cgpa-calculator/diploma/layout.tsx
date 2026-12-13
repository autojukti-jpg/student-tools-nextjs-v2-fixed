import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "ডিপ্লোমা CGPA ক্যালকুলেটর | Student Tools",
  description: "BTEB ডিপ্লোমা CGPA হিসাব করো — Probidhan 2016 ও 2022-এর ওজন বেছে সেমিস্টারের GPA দিলেই।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
