"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { examThursday, isLiveNow, weekSubjects } from "@/lib/weekly-exam";
import { feedItems } from "@/lib/feed-data";

const bn = (n: number) => n.toLocaleString("bn-BD");

// হোম পেজে পপআপ কার্ড: সাপ্তাহিক লাইভ পরীক্ষা + সর্বশেষ খবর,
// ছবির কার্ডগুলো হালকা বাঁকানো (tilted) স্টাইলে।
export default function HomePopup() {
  const [open, setOpen] = useState(false);
  const thursday = examThursday();
  const subjects = weekSubjects(thursday);
  const live = isLiveNow();
  const todayDhaka = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
  const todays = feedItems.filter((n) => n.image && n.date === todayDhaka);
  const news = (todays.length ? todays : feedItems.filter((n) => n.image)).slice(0, 4);

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    if (localStorage.getItem("home-popup") !== today) {
      const t = setTimeout(() => setOpen(true), 1200);
      return () => clearTimeout(t);
    }
  }, []);

  const close = () => {
    localStorage.setItem("home-popup", new Date().toISOString().slice(0, 10));
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4" onClick={close}>
      <div
        className="max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-[28px] bg-[#fdf6ec] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <span className="rounded-full bg-[#ffe9c7] px-4 py-1.5 text-[13px] font-bold text-[#8a5a00]">
            {live ? "🔴 এখনই লাইভ চলছে" : "প্রতি বৃহস্পতিবার রাত ৯টা"}
          </span>
          <button type="button" onClick={close} className="text-[22px] font-bold leading-none text-gray-500">
            ✕
          </button>
        </div>

        <h2 className="mt-4 text-center text-[30px] font-black leading-tight text-gray-900 sm:text-[36px]">
          সাপ্তাহিক লাইভ পরীক্ষা
          <br />
          পাশ করলেই ⭐{bn(100)} পয়েন্ট!
        </h2>
        <p className="mt-3 text-center text-[15px] leading-relaxed text-gray-600">
          এই সপ্তাহে — সাধারণ: <b>{subjects.common}</b> · বিজ্ঞান: <b>{subjects.science}</b> ·
          মানবিক: <b>{subjects.arts}</b> · ব্যবসায়: <b>{subjects.commerce}</b>
          <br />
          SSC ও HSC — যার যে বই, সে সেই পরীক্ষাই দেবে।
        </p>

        <div className="mt-6 flex justify-center gap-3">
          {news.map((n, i) => (
            <Link
              key={n.url}
              href="/feed"
              onClick={close}
              className="w-[23%] shrink-0 overflow-hidden rounded-[16px] shadow-md transition hover:-translate-y-1"
              style={{ transform: `rotate(${[-4, 2, -2, 4][i]}deg)` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={n.image} alt={n.title} className="h-[110px] w-full object-cover sm:h-[140px]" loading="lazy" />
              <span className="block bg-white px-2 py-1.5 text-[11px] font-bold leading-tight text-gray-800 line-clamp-2">
                {n.title}
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-3 text-center text-[13px] font-bold text-gray-500">📰 আজকের খবর — ছবিতে চাপ দিলে Feed খুলবে</p>

        <Link
          href="/weekly-exam"
          onClick={close}
          className="mt-6 block rounded-full bg-[#ff5a5f] px-6 py-3.5 text-center text-[17px] font-bold text-white shadow-lg"
        >
          {live ? "🔴 এখনই পরীক্ষা দাও" : "পরীক্ষার বিস্তারিত দেখো"} →
        </Link>
      </div>
    </div>
  );
}
