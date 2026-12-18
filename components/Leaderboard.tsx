"use client";

// লিডারবোর্ড — সবাই সবার র‍্যাংকিং দেখতে পারবে। ডেটা আসে Supabase-এর
// get_leaderboard() ফাংশন থেকে (শুধু নাম, ছবি, পয়েন্ট, কাজের সংখ্যা —
// ইমেইল বা ব্যক্তিগত তথ্য কখনো আসে না)।

import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { RATING_RULES } from "@/lib/points";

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

const MEDALS = ["🥇", "🥈", "🥉"];

export default function Leaderboard({ myId }: { myId?: string | null }) {
  const [rows, setRows] = useState<LeaderRow[] | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await supabase.rpc("get_leaderboard", {
      limit_count: 50,
    });
    if (error || !Array.isArray(data)) {
      setFailed(true);
      setRows([]);
      return;
    }
    setFailed(false);
    setRows(data as LeaderRow[]);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const mine = myId ? rows?.find((r) => r.user_id === myId) : undefined;

  return (
    <div className="glass mt-4 rounded-[20px] p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-[18px] font-bold">🏆 এই মাসের লিডারবোর্ড</h3>
          <p className="mb-2 text-[13px] text-muted">
            সব শিক্ষার্থীর র‍্যাংকিং — প্রতিটা কাজে রেটিং পয়েন্ট যোগ হয়, বেশি
            পয়েন্ট মানেই উপরে। প্রতি মাসের ১ তারিখে পয়েন্ট রিসেট হয়ে নতুন
            করে শুরু হয়, আর মাসের টপ শিক্ষার্থীর প্রোফাইল হোম পেজে দেখায়।
          </p>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          className="rounded-full border border-navy/20 bg-white/70 px-4 py-1.5 text-[13px] font-bold text-navy"
        >
          ↻ রিফ্রেশ
        </button>
      </div>

      {mine ? (
        <div className="mb-3 rounded-[14px] bg-navy px-4 py-3 text-white">
          <span className="text-[14px]">
            তোমার র‍্যাংক: <b className="text-[18px]">#{toBn(mine.rank)}</b>
            {" · "}পয়েন্ট: <b className="text-[18px]">{toBn(mine.points)}</b>
            {" · "}মোট কাজ: {toBn(mine.total_actions)}টা
          </span>
        </div>
      ) : myId && rows && rows.length > 0 ? (
        <p className="mb-3 rounded-[14px] bg-amber-100 px-4 py-3 text-[14px] text-amber-900">
          তুমি এখনো টপ ৫০-এ নেই — পরীক্ষা দাও, CV বানাও, কোর্স শেষ করো,
          পয়েন্ট বাড়লেই র‍্যাংকে উঠে আসবে।
        </p>
      ) : null}

      {rows === null ? (
        <p className="py-6 text-center text-muted">লিডারবোর্ড লোড হচ্ছে…</p>
      ) : failed ? (
        <p className="py-6 text-center text-muted">
          লিডারবোর্ড এখন লোড করা যাচ্ছে না — একটু পরে আবার চেষ্টা করো।
        </p>
      ) : rows.length === 0 ? (
        <p className="py-6 text-center text-muted">
          এখনো কেউ পয়েন্ট পায়নি। লগইন করে পরীক্ষা দিলে বা CV বানালে তুমিই
          প্রথম হতে পারো!
        </p>
      ) : (
        <div>
          {rows.map((r) => {
            const isMe = !!myId && r.user_id === myId;
            const name = (r.display_name || "শিক্ষার্থী").trim() || "শিক্ষার্থী";
            return (
              <div
                key={r.user_id}
                className={`flex items-center gap-3 border-b border-navy/10 px-2 py-3 last:border-b-0 ${
                  isMe ? "rounded-[12px] bg-emerald-100/70" : ""
                }`}
              >
                <span className="w-10 flex-none text-center text-[18px] font-extrabold">
                  {r.rank <= 3 ? MEDALS[r.rank - 1] : "#" + toBn(r.rank)}
                </span>
                {r.photo_url ? (
                  <img
                    src={r.photo_url}
                    alt=""
                    className="h-11 w-11 flex-none rounded-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-navy text-[18px] font-bold text-white">
                    {name.charAt(0)}
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <b className="block truncate text-[15px]">
                    {name}
                    {isMe ? " (তুমি)" : ""}
                  </b>
                  <span className="text-[13px] text-muted">
                    মোট কাজ {toBn(r.total_actions)}টা
                  </span>
                </div>
                <span className="flex-none rounded-full bg-amber-100 px-3.5 py-1.5 text-[15px] font-extrabold text-amber-900">
                  ⭐ {toBn(r.points)}
                </span>
              </div>
            );
          })}
        </div>
      )}

      <details className="mt-3">
        <summary className="cursor-pointer text-[14px] font-bold text-navy">
          কোন কাজে কত পয়েন্ট?
        </summary>
        <div className="mt-2">
          {RATING_RULES.map((r) => (
            <div
              key={r.action}
              className="flex items-center justify-between border-b border-navy/10 py-2 text-[14px] last:border-b-0"
            >
              <span>{r.label}</span>
              <b>⭐ {r.points} পয়েন্ট</b>
            </div>
          ))}
          <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
            একই কাজ বারবার করে পয়েন্ট বাড়ানো যাবে না — প্রতিদিনের একটা সীমা
            আছে। সেভ সরিয়ে ফেললে বা লগআউটে কোনো পয়েন্ট মেলে না।
          </p>
        </div>
      </details>
    </div>
  );
}
