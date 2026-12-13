import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "যোগাযোগ | Student Tools",
  description: "তথ্যের ভুল জানাতে, নতুন কিছু যোগ করতে, বা যেকোনো প্রশ্নে আমাদের লেখো — autojukti@gmail.com।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
