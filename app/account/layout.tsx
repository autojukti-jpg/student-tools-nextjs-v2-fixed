import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "আমার অ্যাকাউন্ট | Student Tools",
  description: "নিজের CV, সেভ করা আইটেম, কোর্সের অগ্রগতি, স্কলারশিপ রিমাইন্ডার আর কাজের ইতিহাস এক জায়গায়।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
