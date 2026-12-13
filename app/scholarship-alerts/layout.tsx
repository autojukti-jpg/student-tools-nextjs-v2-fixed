import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "স্কলারশিপ অ্যালার্ট | Student Tools",
  description: "পছন্দসই স্কলারশিপের ডেডলাইন মিস করা যাবে না — মনে রাখিয়ে রাখো, শেষ হওয়ার আগে রিমাইন্ডার পাবে।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
