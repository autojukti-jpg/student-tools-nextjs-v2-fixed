import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "পরীক্ষার রুটিন | Student Tools",
  description: "SSC, HSC, ডিপ্লোমা ও বিশ্ববিদ্যালয়ের পরীক্ষার রুটিন দেখো — বোর্ড/প্রতিষ্ঠান বেছে এক নজরে সব বিষয়ের সময়সূচি।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
