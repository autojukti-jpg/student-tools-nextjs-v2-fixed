"use client";

// হোম পেজে এই মাসের লিডারবোর্ড টপ (#১) শিক্ষার্থীর প্রোফাইল।
// প্রতি মাসের ১ তারিখে পয়েন্ট রিসেট হয় — get_leaderboard() শুধু
// চলতি মাসের (Asia/Dhaka) কাজ গোনে।

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const BN = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
function toBn(n: number | string): string {
  return String(n).replace(/[0-9]/g, (d) => BN[+d]);
}

interface LeaderRow {
  user_id: string;
  display_name: string | null;
  photo_url: string | null;
  points: number;
  total_actions: number;
  rank: number;
}

export default function TopChampion() {
  const [rows, setRows] = useState<LeaderRow[] | null>(null);

  useEffect(() => {
    let alive = true;
    supabase
      .rpc("get_leaderboard", { limit_count: 3 })
      .then(({ data, error }) => {
        if (!alive) return;
        setRows(!error && Array.isArray(data) ? (data as LeaderRow[]) : []);
      });
    return () => {
      alive = false;
    };
  }, []);

  const now = new Date();
  const monthName = now.toLocaleDateString("bn-BD", {
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
  const top = rows && rows.length > 0 && rows[0].points > 0 ? rows[0] : null;
  const runners = top ? rows!.slice(1).filter((r) => r.points > 0) : [];

  return (
    <section className="pt-8">
      <div
        className="relative overflow-hidden rounded-[26px] px-5 py-6 text-white sm:px-8"
        style={{
          background:
            "linear-gradient(135deg,#321080 0%,#6418C8 48%,#238BFF 100%)",
          boxShadow: "0 20px 50px rgba(50,16,128,.35)",
        }}
      >
        <span aria-hidden className="absolute right-6 top-4 text-[26px] opacity-70">✨</span>
        <span aria-hidden className="absolute bottom-5 right-16 text-[18px] opacity-50">⭐</span>
        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
          <div className="relative flex-none">
            <span aria-hidden className="absolute -top-5 left-1/2 z-10 -translate-x-1/2 text-[34px] drop-shadow">
              👑
            </span>
            {top?.photo_url ? (
              <img
                src={top.photo_url}
                alt={top.display_name || "টপ শিক্ষার্থী"}
                className="h-24 w-24 rounded-full border-4 border-amber-300 object-cover shadow-xl"
              />
            ) : (
              <span className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-amber-300 bg-white/20 text-[40px] font-extrabold shadow-xl">
                {top ? (top.display_name || "শ").trim().charAt(0) : "🏆"}
              </span>
            )}
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-amber-400 px-3 py-0.5 text-[13px] font-extrabold text-amber-950 shadow">
              🥇 #১
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-bold uppercase tracking-[.16em] text-white/75">
              🏆 {monthName} — লিডারবোর্ড টপ
            </p>
            {rows === null ? (
              <h2 className="mt-1 text-[26px] font-extrabold">লোড হচ্ছে…</h2>
            ) : top ? (
              <>
                <h2 className="mt-1 truncate text-[clamp(26px,5vw,36px)] font-extrabold leading-tight">
                  {top.display_name || "শিক্ষার্থী"}
                </h2>
                <p className="mt-1 text-[15px] text-white/85">
                  ⭐ {toBn(top.points)} পয়েন্ট · মোট কাজ {toBn(top.total_actions)}টা
                  {runners.length > 0
                    ? " · পরের জন: " +
                      runners
                        .map(
                          (r) =>
                            `${r.rank === 2 ? "🥈" : "🥉"} ${r.display_name || "শিক্ষার্থী"} (${toBn(r.points)})`,
                        )
                        .join(" · ")
                    : ""}
                </p>
              </>
            ) : (
              <>
                <h2 className="mt-1 text-[clamp(24px,5vw,34px)] font-extrabold leading-tight">
                  এই মাসের টপ জায়গাটা খালি!
                </h2>
                <p className="mt-1 text-[15px] text-white/85">
                  পরীক্ষা দাও, CV বানাও, কোর্স শেষ করো — পয়েন্ট পেয়ে তুমিই হতে
                  পারো এই মাসের #১।
                </p>
              </>
            )}
            <p className="mt-2 text-[13px] text-white/70">
              প্রতি মাসের ১ তারিখে লিডারবোর্ড রিসেট হয় — সবার নতুন করে টপে
              ওঠার সুযোগ।
            </p>
          </div>

          <Link
            href="/account"
            className="flex-none rounded-full bg-white px-6 py-3 text-[15px] font-extrabold text-[#321080] shadow-lg transition-transform hover:scale-105"
          >
            লিডারবোর্ড দেখো →
          </Link>
        </div>
      </div>
    </section>
  );
}
