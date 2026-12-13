import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "BSc (জাতীয় বিশ্ববিদ্যালয়) রেজাল্ট | Student Tools",
  description: "জাতীয় বিশ্ববিদ্যালয়ের অনার্স BSc রেজাল্ট — বর্ষ, সাল, রোল ও রেজিস্ট্রেশন নম্বর দিয়ে চেক করো।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
