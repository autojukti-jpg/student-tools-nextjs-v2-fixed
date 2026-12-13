import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "চাকরির বিজ্ঞপ্তি | Student Tools",
  description: "বাংলাদেশের সর্বশেষ যাচাই করা চাকরির বিজ্ঞপ্তি — সরকারি ও বেসরকারি, ডেডলাইন আর আবেদন করার ধাপসহ। প্রতি সপ্তাহে সোমবার হালনাগাদ।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
