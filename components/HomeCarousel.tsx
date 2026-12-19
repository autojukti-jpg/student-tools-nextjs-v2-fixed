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


  // সময় অনুযায়ী ট্রেন্ডিং ব্যানার — যে সময় যা চলছে সেটাই আগে দেখাবে
  const month = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Dhaka" })).getMonth() + 1;
  const trending =
    month === 12 || month === 1
      ? { href: "/admission", badge: "🔥 এখন ট্রেন্ডিং", title: "বিশ্ববিদ্যালয় ভর্তি চলছে!", sub: "কোন বিশ্ববিদ্যালয়ে আবেদন করতে পারবে — GPA দিয়ে যাচাই করো", cta: "ভর্তি তথ্য দেখো", bg: "linear-gradient(120deg,#831843,#db2777 60%,#f59e0b)", image: "" }
      : month === 2 || month === 3
        ? { href: "/ssc-hsc-mcq", badge: "🔥 এখন ট্রেন্ডিং", title: "SSC পরীক্ষার প্রস্তুতি নাও!", sub: "মডেল টেস্ট আর MCQ প্র্যাকটিস — প্রতি বিষয়ে ৪০টি সেট", cta: "প্র্যাকটিস শুরু করো", bg: "linear-gradient(120deg,#831843,#db2777 60%,#f59e0b)", image: "" }
        : month === 4 || month === 5
          ? { href: "/result/ssc-hsc", badge: "🔥 এখন ট্রেন্ডিং", title: "SSC রেজাল্ট দেখো এখানে!", sub: "রোল আর রেজিস্ট্রেশন নম্বর দিলেই বোর্ডের গ্রেড শিট", cta: "রেজাল্ট দেখো", bg: "linear-gradient(120deg,#831843,#db2777 60%,#f59e0b)", image: "" }
          : month === 6 || month === 7
            ? { href: "/ssc-hsc-mcq", badge: "🔥 এখন ট্রেন্ডিং", title: "HSC পরীক্ষার প্রস্তুতি নাও!", sub: "মডেল টেস্ট আর MCQ প্র্যাকটিস — প্রতি বিষয়ে ৪০টি সেট", cta: "প্র্যাকটিস শুরু করো", bg: "linear-gradient(120deg,#831843,#db2777 60%,#f59e0b)", image: "" }
            : month === 8 || month === 9
              ? { href: "/result/ssc-hsc", badge: "🔥 এখন ট্রেন্ডিং", title: "HSC রেজাল্ট দেখো এখানে!", sub: "রোল আর রেজিস্ট্রেশন নম্বর দিলেই বোর্ডের গ্রেড শিট", cta: "রেজাল্ট দেখো", bg: "linear-gradient(120deg,#831843,#db2777 60%,#f59e0b)", image: "" }
              : { href: "/scholarships", badge: "🔥 এখন ট্রেন্ডিং", title: "বিদেশে স্কলারশিপের আবেদন চলছে!", sub: "Chevening, MEXT, DAAD সহ ৮টি বড় স্কলারশিপ", cta: "স্কলারশিপ দেখো", bg: "linear-gradient(120deg,#831843,#db2777 60%,#f59e0b)", image: "" };
  const cgpaSlide = { href: "/cgpa-calculator", badge: "🧮 CGPA ক্যালকুলেটর", title: "তোমার CGPA হিসাব করো", sub: "ডিপ্লোমা, SSC/HSC GPA আর BSc — সব এক জায়গায়", cta: "হিসাব করো", bg: "linear-gradient(120deg,#1e3a8a,#2563eb 60%,#32D9E8)", image: "" };
  const jobsSlide = { href: "/jobs", badge: "💼 চাকরির খবর", title: "সরকারি চাকরির নতুন বিজ্ঞপ্তি", sub: "ডেডলাইনসহ সব চলমান সার্কুলার এক জায়গায়", cta: "চাকরি দেখো", bg: "linear-gradient(120deg,#3b0764,#7c3aed 60%,#db2777)", image: "" };

  const slides = [
    trending,
    cgpaSlide,
    jobsSlide,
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
      href: "https://discord.gg/jXFDVWX97W",
      badge: "💬 Discord কমিউনিটি",
      title: "আমাদের Discord সার্ভারে যোগ দাও!",
      sub: "#updates, #general, #live-exam — সব আপডেট সবার আগে",
      cta: "Discord-এ যোগ দাও",
      bg: "linear-gradient(120deg,#312e81,#5865F2 60%,#32D9E8)",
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
              <div className="relative flex min-h-[130px] flex-col items-center justify-center px-5 py-5 text-center sm:min-h-[150px]">
                <span className="rounded-full bg-white/20 px-4 py-1 text-[13px] font-bold text-white">
                  {s.badge}
                </span>
                <h2 className="mt-3 max-w-[640px] text-[20px] font-black leading-snug text-white drop-shadow sm:text-[26px]">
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
