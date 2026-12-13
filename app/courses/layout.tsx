import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "ফ্রি অনলাইন কোর্স | Student Tools",
  description: "প্রোগ্রামিং, AI, ইংরেজি, ডিজিটাল মার্কেটিং — বিনামূল্যের অনলাইন কোর্সের তালিকা, সাইট আর লিংকসহ।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
