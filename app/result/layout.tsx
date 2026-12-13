import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "ফলাফল দেখো | Student Tools",
  description: "ডিপ্লোমা (BTEB), SSC/HSC (শিক্ষা বোর্ড) আর BSc (জাতীয় বিশ্ববিদ্যালয়) রেজাল্ট — রোল নম্বর দিয়ে চেক করো।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
