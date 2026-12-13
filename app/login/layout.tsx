import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "লগইন ও অ্যাকাউন্ট | Student Tools",
  description: "লগইন করলে তোমার CV, সেভ করা আইটেম আর কাজের হিসাব জমা থাকবে। নতুন অ্যাকাউন্ট খোলাও, পাসওয়ার্ড রিসেটও এখানে।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
