import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "CV Maker — নিজের CV বানাও | Student Tools",
  description: "ফ্রিতে নিজের CV বানাও, লাইভ প্রিভিউ দেখো, ডাউনলোড করো, আর এক ক্লিকে সেই CV দিয়ে জব খুঁজো। খসড়া নিজে থেকে সেভ হয়।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
