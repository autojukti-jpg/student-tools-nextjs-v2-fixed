import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "ডিপ্লোমা (BTEB) রেজাল্ট চেক | Student Tools",
  description: "BTEB-র ডিপ্লোমা ও পলিটেকনিক রেজাল্ট — শুধু রোল নম্বর আর কারিকুলাম দিলেই CGPA ও সেমিস্টারভিত্তিক ফলাফল দেখা যায়।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
