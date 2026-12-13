import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "মক টেস্ট | Student Tools",
  description: "সময়ের মধ্যে পুরো পরীক্ষা দিয়ে নিজেকে পরীক্ষা করো — স্কোর, বিষয়ভিত্তিক ফলাফল আর উত্তরপত্রসহ।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
