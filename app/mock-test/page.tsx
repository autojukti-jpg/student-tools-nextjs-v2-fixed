"use client";

import { useState } from "react";
import Link from "next/link";
import ExamRunner from "@/components/ExamRunner";

const bn = (n: number) => n.toLocaleString("bn-BD");

const bnNum = (n: number) => n.toLocaleString("bn-BD");

/* BCS ১০টি + Bank ১০টি মডেল টেস্ট, সালসহ। প্রশ্ন যাচাই করা প্রশ্নব্যাংক
   থেকে বিষয়ভিত্তিক কোটায় সাজানো (exam-data.json level 13–32)। */
const TESTS = [
  ...Array.from({ length: 10 }, (_, i) => ({
    level: 13 + i,
    name: `BCS মডেল টেস্ট ${bnNum(i + 1)} — ২০২৬`,
    desc: "BCS প্রিলিমিনারি পরীক্ষার আদলে সাজানো পূর্ণাঙ্গ মডেল টেস্ট — বাংলা, ইংরেজি, গণিত, বাংলাদেশ ও আন্তর্জাতিক বিষয়াবলি, বিজ্ঞান, আইসিটি ও মানসিক দক্ষতা।",
    badge: "BCS প্রিলিমিনারি · ২০২৬",
    category: "bcs" as const,
  })),
  ...Array.from({ length: 10 }, (_, i) => ({
    level: 23 + i,
    name: `Bank মডেল টেস্ট ${bnNum(i + 1)} — ২০২৬`,
    desc: "ব্যাংক নিয়োগ পরীক্ষার আদলে সাজানো পূর্ণাঙ্গ মডেল টেস্ট — বাংলা, ইংরেজি, গণিত, বাংলাদেশ ও আন্তর্জাতিক বিষয়াবলি, বিজ্ঞান, আইসিটি ও মানসিক দক্ষতা।",
    badge: "ব্যাংক নিয়োগ · ২০২৬",
    category: "bank" as const,
  })),
];

export default function MockTestPage() {
  const [category, setCategory] = useState<"bcs" | "bank" | null>(null);
  const [chosenLevel, setChosenLevel] = useState<number | null>(null);

  const chosen = TESTS.find((t) => t.level === chosenLevel);

  return (
    <div className="pb-10 pt-10">
      <Link href="/" className="text-sm font-bold text-accent">
        ← হোমে ফিরে যাও
      </Link>
      <h1 className="mt-4 text-[clamp(30px,5vw,44px)] font-bold leading-tight">
        প্রিমিয়াম মক টেস্ট
      </h1>
      <p className="mt-2 max-w-[640px] text-[17px] leading-[1.6] text-muted">
        আসল পরীক্ষার মতো করে নিজেকে যাচাই করো — প্রতিটি মডেল টেস্টে {bn(30)}টি
        প্রশ্ন, সময় {bn(30)} মিনিট। জমা দিলেই স্কোর, বিষয়ভিত্তিক ফলাফল আর
        ব্যাখ্যাসহ পূর্ণ উত্তরপত্র পাবে।
      </p>

      {chosenLevel === null && category === null ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <button
            type="button"
            onClick={() => setCategory("bcs")}
            className="glass rounded-[20px] p-6 text-left sm:p-8"
          >
            <span className="w-fit rounded-full bg-navy px-3 py-1 text-[13px] font-bold text-white">
              BCS প্রিলিমিনারি · ২০২৬
            </span>
            <h2 className="mt-4 text-[26px] font-bold leading-snug">BCS মডেল টেস্ট</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              ১০টি মডেল টেস্ট — যেকোনো একটা বেছে সরাসরি পরীক্ষা দাও।
            </p>
            <p className="mt-4 text-[16px] font-bold text-accent">মডেল টেস্টগুলো দেখো →</p>
          </button>
          <button
            type="button"
            onClick={() => setCategory("bank")}
            className="glass rounded-[20px] p-6 text-left sm:p-8"
          >
            <span className="w-fit rounded-full bg-navy px-3 py-1 text-[13px] font-bold text-white">
              ব্যাংক নিয়োগ · ২০২৬
            </span>
            <h2 className="mt-4 text-[26px] font-bold leading-snug">Bank মডেল টেস্ট</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              ১০টি মডেল টেস্ট — যেকোনো একটা বেছে সরাসরি পরীক্ষা দাও।
            </p>
            <p className="mt-4 text-[16px] font-bold text-accent">মডেল টেস্টগুলো দেখো →</p>
          </button>
        </div>
      ) : chosenLevel === null ? (
        <>
          <button
            type="button"
            onClick={() => setCategory(null)}
            className="mt-6 rounded-full bg-white/70 px-5 py-2.5 text-[15px] font-bold text-navy shadow-sm"
          >
            ← BCS / Bank বেছে নাও
          </button>
          <h2 className="mt-5 text-2xl font-bold text-navy">
            {category === "bcs" ? "BCS মডেল টেস্ট — ২০২৬" : "Bank মডেল টেস্ট — ২০২৬"}
          </h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
          {TESTS.filter((t) => t.category === category).map((test) => (
            <div
              key={test.level}
              className="glass flex flex-col rounded-[20px] p-6 sm:p-8"
            >
              <span className="w-fit rounded-full bg-navy px-3 py-1 text-[13px] font-bold text-white">
                {test.badge}
              </span>
              <h2 className="mt-4 text-[24px] font-bold leading-snug">
                {test.name}
              </h2>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">
                {test.desc}
              </p>
              <p className="mt-3 text-[15px] font-bold text-navy">
                {bn(30)}টি প্রশ্ন • {bn(30)} মিনিট
              </p>
              <button
                type="button"
                onClick={() => setChosenLevel(test.level)}
                className="mt-5 rounded-full bg-navy px-6 py-3 text-[16px] font-bold text-white"
              >
                পরীক্ষা শুরু করো
              </button>
            </div>
          ))}
          </div>
        </>
      ) : (
        <>
          <button
            type="button"
            onClick={() => setChosenLevel(null)}
            className="mt-6 rounded-full bg-white/70 px-5 py-2.5 text-[15px] font-bold text-navy shadow-sm"
          >
            ← অন্য মডেল টেস্ট বেছে নাও
          </button>
          <div className="mt-6">
            <ExamRunner
              key={chosenLevel}
              level={chosenLevel}
              title={chosen?.name ?? "মক টেস্ট"}
              leaderboardNote
            />
          </div>
        </>
      )}
    </div>
  );
}
