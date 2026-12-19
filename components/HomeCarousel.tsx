"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { examThursday, isLiveNow, weekSubject } from "@/lib/weekly-exam";
import { feedItems } from "@/lib/feed-data";

// হোম পেজের ব্যানার স্লাইডার — ডান থেকে বামে নিজে নিজে যাবে, নিচে ডট।
export default function HomeCarousel() {
  const todayDhaka = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
  const todays = feedItems.filter((n) => n.image && n.date === todayDhaka);
  const news = (todays.length ? todays : feedItems.filter((n) => n.image)).slice(0, 3);
  const subject = weekSubject(examThursday());
  const live = isLiveNow();

  const slides = [
    {
      href: "/weekly-exam",
      badge: live ? "🔴 এখনই লাইভ" : "প্রতি বৃহস্পতিবার রাত ৯টা",
      title: `সাপ্তাহিক লাইভ পরীক্ষা — ${subject}`,
      sub: "পাশ করলেই ⭐১০০ পয়েন্ট! SSC ও HSC, ২৫টি MCQ",
      cta: live ? "এখনই পরীক্ষা দাও" : "বিস্তারিত দেখো",
      bg: "linear-gradient(120deg,#321080,#6418C8 55%,#238BFF)",
      image: "",
    },
    ...news.map((n) => ({
      href: "/feed",
      badge: "📰 আজকের খবর",
      title: n.title,
      sub: n.source,
      cta: "খবর পড়ো",
      bg: "linear-gradient(120deg,#111827,#374151)",
      image: n.image || "",
    })),
    {
      href: "/ssc-hsc-mcq",
      badge: "🔥 মডেল টেস্ট",
      title: "প্রতি বিষয়ে ৪০টি কঠিন মডেল টেস্ট",
      sub: "বইয়ের কঠিন প্রশ্ন — SSC ও HSC",
      cta: "পরীক্ষা দাও",
      bg: "linear-gradient(120deg,#7c2d12,#ea580c 60%,#f59e0b)",
      image: "",
    },
    {
      href: "/account",
      badge: "🏆 লিডারবোর্ড",
      title: "মাসের টপ হলেই সার্টিফিকেট + বই ফ্রি!",
      sub: "পয়েন্ট জমাও, সবার উপরে ওঠো",
      cta: "র‍্যাংকিং দেখো",
      bg: "linear-gradient(120deg,#064e3b,#059669 60%,#32D9E8)",
      image: "",
    },
  ];

  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slides.length]);

  return (
    <div className="mt-6">
      <div className="relative overflow-hidden rounded-[24px] shadow-xl">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((s, i) => (
            <Link
              key={i}
              href={s.href}
              className="relative block w-full shrink-0"
              style={{ background: s.bg }}
            >
              {s.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={s.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-45"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              )}
              <div className="relative flex min-h-[190px] flex-col items-center justify-center px-6 py-8 text-center sm:min-h-[230px]">
                <span className="rounded-full bg-white/20 px-4 py-1 text-[13px] font-bold text-white">
                  {s.badge}
                </span>
                <h2 className="mt-3 max-w-[640px] text-[24px] font-black leading-snug text-white drop-shadow sm:text-[32px]">
                  {s.title}
                </h2>
                <p className="mt-2 text-[15px] font-medium text-white/90">{s.sub}</p>
                <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-black/60 px-5 py-2 text-[15px] font-bold text-white">
                  ▶ {s.cta}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`স্লাইড ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-[6px] rounded-full transition-all ${
              i === index ? "w-8 bg-gray-800" : "w-5 bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
