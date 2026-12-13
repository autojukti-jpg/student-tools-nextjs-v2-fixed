import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "স্কলারশিপ তালিকা | Student Tools",
  description: "দেশি ও বিদেশি স্কলারশিপের তালিকা — যোগ্যতা, আবেদনের সময়সীমা আর অফিসিয়াল লিংকসহ। বৃত্তি নিয়ে পড়তে চায় এমন শিক্ষার্থীদের জন্য।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
