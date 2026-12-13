import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "পাসওয়ার্ড রিসেট | Student Tools",
  description: "পাসওয়ার্ড ভুলে গেলে email-এর recovery link দিয়ে নতুন পাসওয়ার্ড সেট করো।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
