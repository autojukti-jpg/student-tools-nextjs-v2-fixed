import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "খোঁজা | Student Tools",
  description: "চাকরি, স্কলারশিপ, কোর্স, বই, রুটিন — Student Tools-এর সব তথ্য এক জায়গায় খোঁজো।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
