import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "CV Analyzer | Student Tools",
  description: "নিজের CV চেক-আপ করো — কতটা সম্পূর্ণ, কোন অংশ দুর্বল, আর কী বদলালে জবের জন্য ভালো হবে।",
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
