import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "SSC ও HSC রেজাল্ট চেক | Student Tools",
  description: "শিক্ষা বোর্ডের SSC আর HSC রেজাল্ট — বোর্ড, সাল, রোল ও রেজিস্ট্রেশন নম্বর দিয়ে চেক করো। বোর্ড-স্টাইল রেজাল্ট কার্ড ও প্রিন্ট সুবিধা।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
