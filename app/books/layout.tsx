import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "পাঠ্যবই ও সহায়ক বই | Student Tools",
  description: "NCTB-র পাঠ্যবই আর স্কুল/কলেজ/ইঞ্জিনিয়ারিং-এর সহায়ক বইয়ের তালিকা — ফ্রি PDF লিংকসহ।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
