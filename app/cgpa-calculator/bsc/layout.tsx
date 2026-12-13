import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "BSc CGPA ক্যালকুলেটর | Student Tools",
  description: "জাতীয় বিশ্ববিদ্যালয়ের অনার্স CGPA হিসাব করো — বর্ষভিত্তিক GPA দিলেই মোট CGPA বের হবে।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
