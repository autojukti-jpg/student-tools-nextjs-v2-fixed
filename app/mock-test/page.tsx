"use client";

import { useState } from "react";
import Link from "next/link";
import ExamRunner from "@/components/ExamRunner";

const bn = (n: number) => n.toLocaleString("bn-BD");

/* বিগত বছরের আসল প্রশ্ন — BCS ১০ সেট + Bank ১০ সেট, সালসহ
   (exam-data.json level 13–32) */
const TESTS = [
  { level: 13, name: "৪৭তম BCS প্রিলিমিনারি — ২০২৫", desc: "এই সেটের সব প্রশ্ন আসল BCS প্রিলিমিনারি পরীক্ষায় এসেছিল।", badge: "BCS বিগত বছরের প্রশ্ন", category: "bcs" as const },
  { level: 14, name: "৪৬তম BCS প্রিলিমিনারি — ২০২৪", desc: "এই সেটের সব প্রশ্ন আসল BCS প্রিলিমিনারি পরীক্ষায় এসেছিল।", badge: "BCS বিগত বছরের প্রশ্ন", category: "bcs" as const },
  { level: 15, name: "৪৫তম BCS প্রিলিমিনারি — ২০২৩", desc: "এই সেটের সব প্রশ্ন আসল BCS প্রিলিমিনারি পরীক্ষায় এসেছিল।", badge: "BCS বিগত বছরের প্রশ্ন", category: "bcs" as const },
  { level: 16, name: "৪৪তম BCS প্রিলিমিনারি — ২০২২", desc: "এই সেটের সব প্রশ্ন আসল BCS প্রিলিমিনারি পরীক্ষায় এসেছিল।", badge: "BCS বিগত বছরের প্রশ্ন", category: "bcs" as const },
  { level: 17, name: "৪৩তম BCS প্রিলিমিনারি — ২০২১", desc: "এই সেটের সব প্রশ্ন আসল BCS প্রিলিমিনারি পরীক্ষায় এসেছিল।", badge: "BCS বিগত বছরের প্রশ্ন", category: "bcs" as const },
  { level: 18, name: "৪১তম BCS প্রিলিমিনারি — ২০২১", desc: "এই সেটের সব প্রশ্ন আসল BCS প্রিলিমিনারি পরীক্ষায় এসেছিল।", badge: "BCS বিগত বছরের প্রশ্ন", category: "bcs" as const },
  { level: 19, name: "৪০তম BCS প্রিলিমিনারি — ২০১৯", desc: "এই সেটের সব প্রশ্ন আসল BCS প্রিলিমিনারি পরীক্ষায় এসেছিল।", badge: "BCS বিগত বছরের প্রশ্ন", category: "bcs" as const },
  { level: 20, name: "৩৯তম BCS প্রিলিমিনারি — ২০১৮", desc: "এই সেটের সব প্রশ্ন আসল BCS প্রিলিমিনারি পরীক্ষায় এসেছিল।", badge: "BCS বিগত বছরের প্রশ্ন", category: "bcs" as const },
  { level: 21, name: "৩৮তম BCS প্রিলিমিনারি — ২০১৭", desc: "এই সেটের সব প্রশ্ন আসল BCS প্রিলিমিনারি পরীক্ষায় এসেছিল।", badge: "BCS বিগত বছরের প্রশ্ন", category: "bcs" as const },
  { level: 22, name: "৩৭তম BCS প্রিলিমিনারি — ২০১৬", desc: "এই সেটের সব প্রশ্ন আসল BCS প্রিলিমিনারি পরীক্ষায় এসেছিল।", badge: "BCS বিগত বছরের প্রশ্ন", category: "bcs" as const },
  { level: 23, name: "Combined 9 Bank Officer (General) — ২০২৫", desc: "এই সেটের সব প্রশ্ন আসল ব্যাংক নিয়োগ পরীক্ষায় এসেছিল।", badge: "Bank বিগত বছরের প্রশ্ন", category: "bank" as const },
  { level: 24, name: "Combined 7 Bank Officer (Cash) — ২০২৪", desc: "এই সেটের সব প্রশ্ন আসল ব্যাংক নিয়োগ পরীক্ষায় এসেছিল।", badge: "Bank বিগত বছরের প্রশ্ন", category: "bank" as const },
  { level: 25, name: "Combined 10 Bank Officer (General) — ২০২৪", desc: "এই সেটের সব প্রশ্ন আসল ব্যাংক নিয়োগ পরীক্ষায় এসেছিল।", badge: "Bank বিগত বছরের প্রশ্ন", category: "bank" as const },
  { level: 26, name: "Bangladesh Bank Assistant Director — ২০২৩", desc: "এই সেটের সব প্রশ্ন আসল ব্যাংক নিয়োগ পরীক্ষায় এসেছিল।", badge: "Bank বিগত বছরের প্রশ্ন", category: "bank" as const },
  { level: 27, name: "Combined 10 Bank Senior Officer — ২০২৩", desc: "এই সেটের সব প্রশ্ন আসল ব্যাংক নিয়োগ পরীক্ষায় এসেছিল।", badge: "Bank বিগত বছরের প্রশ্ন", category: "bank" as const },
  { level: 28, name: "Combined 5 Bank Officer — ২০১৯", desc: "এই সেটের সব প্রশ্ন আসল ব্যাংক নিয়োগ পরীক্ষায় এসেছিল।", badge: "Bank বিগত বছরের প্রশ্ন", category: "bank" as const },
  { level: 29, name: "Combined 8 Bank Officer — ২০১৯", desc: "এই সেটের সব প্রশ্ন আসল ব্যাংক নিয়োগ পরীক্ষায় এসেছিল।", badge: "Bank বিগত বছরের প্রশ্ন", category: "bank" as const },
  { level: 30, name: "Bangladesh Bank Officer (General) — ২০১৯", desc: "এই সেটের সব প্রশ্ন আসল ব্যাংক নিয়োগ পরীক্ষায় এসেছিল।", badge: "Bank বিগত বছরের প্রশ্ন", category: "bank" as const },
  { level: 31, name: "Rupali Bank Senior Officer — ২০১৯", desc: "এই সেটের সব প্রশ্ন আসল ব্যাংক নিয়োগ পরীক্ষায় এসেছিল।", badge: "Bank বিগত বছরের প্রশ্ন", category: "bank" as const },
  { level: 32, name: "Bangladesh Bank Assistant Director — ২০১৮", desc: "এই সেটের সব প্রশ্ন আসল ব্যাংক নিয়োগ পরীক্ষায় এসেছিল।", badge: "Bank বিগত বছরের প্রশ্ন", category: "bank" as const },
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
              BCS বিগত বছরের প্রশ্ন
            </span>
            <h2 className="mt-4 text-[26px] font-bold leading-snug">BCS মডেল টেস্ট</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              বিগত ১০টি BCS পরীক্ষার আসল প্রশ্ন, সালসহ — যেকোনো একটা বেছে সরাসরি পরীক্ষা দাও।
            </p>
            <p className="mt-4 text-[16px] font-bold text-accent">মডেল টেস্টগুলো দেখো →</p>
          </button>
          <button
            type="button"
            onClick={() => setCategory("bank")}
            className="glass rounded-[20px] p-6 text-left sm:p-8"
          >
            <span className="w-fit rounded-full bg-navy px-3 py-1 text-[13px] font-bold text-white">
              Bank বিগত বছরের প্রশ্ন
            </span>
            <h2 className="mt-4 text-[26px] font-bold leading-snug">Bank মডেল টেস্ট</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              বিগত ১০টি ব্যাংক পরীক্ষার আসল প্রশ্ন, সালসহ — যেকোনো একটা বেছে সরাসরি পরীক্ষা দাও।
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
            {category === "bcs" ? "BCS বিগত বছরের প্রশ্ন" : "Bank বিগত বছরের প্রশ্ন"}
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
