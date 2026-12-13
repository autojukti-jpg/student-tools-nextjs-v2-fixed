"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { BASE_PATH } from "@/lib/config";

/*
 * পাসওয়ার্ড রিসেট ল্যান্ডিং পেজ — "পাসওয়ার্ড ভুলে গেছো?" থেকে email-এর
 * recovery link-এ ক্লিক করলে এখানে আসে। Link-এ recovery token থাকে (URL
 * hash-এ), Supabase তখন একটা temporary session বানায় — তারপর
 * `updateUser({password})` দিয়ে নতুন পাসওয়ার্ড সেট করা যায়।
 */

const strength = (p: string) => {
  if (!p) return null;
  return {
    ok: p.length >= 8 && /[0-9!@#$%^&*(),.?":{}|<>]/.test(p),
    long: p.length >= 8,
    hasNumSym: /[0-9!@#$%^&*(),.?":{}|<>]/.test(p),
  };
};

type Mode = "checking" | "form" | "expired";

export default function ResetPasswordPage() {
  const [mode, setMode] = useState<Mode>("checking");
  const [userEmail, setUserEmail] = useState("");
  const [pw1, setPw1] = useState("");
  const [pw2, setPw2] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: "err" | "ok"; text: string } | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const email = data.session?.user?.email;
      if (email) {
        // recovery link-এর temp session অথবা আগে থেকেই signed-in — দুই
        // ক্ষেত্রেই নতুন পাসওয়ার্ড সেট করা যাবে।
        setUserEmail(email);
        setMode("form");
      } else {
        // কোনো session নেই — recovery link পুরনো/ভুল, অথবা সরাসরি এ পেজে।
        setMode("expired");
      }
    });
  }, []);

  async function savePassword() {
    setMsg(null);
    const s = strength(pw1);
    if (!s?.ok) {
      setMsg({
        kind: "err",
        text: "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের, আর অন্তত ১টা number বা symbol থাকতে হবে।",
      });
      return;
    }
    if (pw1 !== pw2) {
      setMsg({ kind: "err", text: "দুই পাসওয়ার্ড মেলছে না — দুই জায়গায় একই লিখো।" });
      return;
    }
    setBusy(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: pw1 });
      if (error) {
        setMsg({
          kind: "err",
          text: "পাসওয়ার্ড সেট করা যায়নি — একটু পরে আবার চেষ্টা করো।",
        });
        return;
      }
      // recovery session শেষ করে ফেলো, যাতে আগের link আর কাজ করে না।
      await supabase.auth.signOut();
      setDone(true);
      setMsg({
        kind: "ok",
        text: "পাসওয়ার্ড বদলে ফেলা হয়েছে — এখন নতুন পাসওয়ার্ড দিয়ে লগইন করো।",
      });
    } catch {
      setMsg({ kind: "err", text: "সার্ভারে পৌঁছানো যাচ্ছে না, একটু পরে আবার চেষ্টা করো।" });
    } finally {
      setBusy(false);
    }
  }

  const loginHref = `${BASE_PATH}/login/`;

  return (
    <section className="mx-auto max-w-[480px] py-10">
      <h1 className="text-center text-[clamp(28px,4.5vw,38px)] font-bold">
        পাসওয়ার্ড বদলাও
      </h1>

      {mode === "checking" && (
        <div className="glass mt-8 rounded-[20px] p-6 text-center text-[15px] text-muted">
          চেক করা হচ্ছে…
        </div>
      )}

      {mode === "expired" && (
        <div className="glass mt-8 rounded-[20px] p-6 text-center">
          <p className="text-[15px] leading-relaxed text-muted">
            কোনো recovery link খোলা যায়নি — হয়তো link পুরনো হয়ে গেছে, অথবা
            সরাসরি এই পেজে এসেছো। লগইন পেজ থেকে আবার request পাঠাও।
          </p>
          <Link
            href={loginHref}
            className="mt-5 inline-block rounded-full bg-navy px-6 py-3 text-[15px] font-bold text-white"
          >
            লগইন পেজে যাও
          </Link>
        </div>
      )}

      {mode === "form" && (
        <div className="glass mt-8 rounded-[20px] p-6">
          {userEmail && (
            <p className="text-[15px] text-muted">
              ইমেইল: <b className="text-ink">{userEmail}</b>
            </p>
          )}
          <div className="mt-4 flex flex-col gap-3">
            <input
              type="password"
              value={pw1}
              onChange={(e) => setPw1(e.target.value)}
              placeholder="নতুন পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)"
              autoComplete="new-password"
              className="w-full rounded-[14px] border border-navy/20 bg-white/80 px-4 py-3 text-[15px] outline-none focus:border-accent"
            />
            <input
              type="password"
              value={pw2}
              onChange={(e) => setPw2(e.target.value)}
              placeholder="নতুন পাসওয়ার্ড (আবার লেখো)"
              autoComplete="new-password"
              className="w-full rounded-[14px] border border-navy/20 bg-white/80 px-4 py-3 text-[15px] outline-none focus:border-accent"
            />
            <p className="text-[13px] leading-relaxed text-muted">
              💡 কমপক্ষে ৮ অক্ষর, আর অন্তত ১টা number বা symbol।
            </p>
            {pw1 && strength(pw1) && !strength(pw1)!.ok && (
              <p className="text-[13px] font-bold text-amber-700">
                {strength(pw1)!.long
                  ? "আর একটা number বা symbol যোগ করো।"
                  : "আরও লম্বা করো (কমপক্ষে ৮ অক্ষর)।"}
              </p>
            )}
            {msg && (
              <p
                className={`rounded-[12px] px-4 py-3 text-[14.5px] ${
                  msg.kind === "err" ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-800"
                }`}
              >
                {msg.text}
              </p>
            )}
            {!done ? (
              <button
                type="button"
                onClick={savePassword}
                disabled={busy}
                className="rounded-full bg-navy py-3 text-[15.5px] font-bold text-white disabled:opacity-60"
              >
                {busy ? "সেভ হচ্ছে…" : "পাসওয়ার্ড সেট করো"}
              </button>
            ) : (
              <Link
                href={loginHref}
                className="rounded-full bg-accent py-3 text-center text-[15.5px] font-bold text-white"
              >
                লগইন পেজে যাও
              </Link>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
