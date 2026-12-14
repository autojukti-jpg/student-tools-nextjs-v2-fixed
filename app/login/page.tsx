"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { BASE_PATH } from "@/lib/config";

// লগইন / নতুন অ্যাকাউন্ট — পুরনো সাইটের মতোই: ইমেইল-পাসওয়ার্ড + Google।
// সফল সাইন-ইনে public.logins-এ একটা রো যায় (অভিনন্দন ইমেইল + হিসাবের জন্য),
// রোল নম্বর বা IP কখনো লেখা হয় না।
function authErrText(msg: string): string {
  const m = msg.toLowerCase();
  if (m.includes("invalid login credentials")) return "ইমেইল বা পাসওয়ার্ড ভুল হয়েছে।";
  if (m.includes("user already registered") || m.includes("already registered"))
    return "এই ইমেইলে অ্যাকাউন্ট আছে — লগইন করো।";
  if (m.includes("password should be at least"))
    return "পাসওয়ার্ডটা দুর্বল — আরও লম্বা পাসওয়ার্ড দাও।";
  if (m.includes("email not confirmed") || m.includes("not confirmed"))
    return "ইমেইল এখনো কনফার্ম হয়নি — ইনবক্সের লিংকে ক্লিক করো।";
  return "কিছু একটা ভুল হয়েছে, আবার চেষ্টা করো।";
}

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: "err" | "info"; text: string } | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user?.email) setUserEmail(data.session.user.email);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUserEmail(session?.user?.email ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  async function recordLogin(
    userId: string,
    userMail: string,
    provider: string,
    action: string,
  ) {
    try {
      await supabase.from("logins").insert({
        user_id: userId,
        email: userMail,
        login_at: new Date().toISOString(),
        ip: null,
        user_agent: navigator.userAgent || "",
        provider,
        action,
      });
    } catch {
      // লগইন হিসাব না গেলেও সাইন-ইন আটকাবে না
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setMsg(null);
    if (!email.includes("@") || pass.length < (mode === "signup" ? 8 : 6)) {
      setMsg({ kind: "err", text: mode === "signup" ? "সঠিক ইমেইল দাও আর পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের দাও।" : "সঠিক ইমেইল আর পাসওয়ার্ড দাও।" });
      return;
    }
    setBusy(true);
    try {
      if (mode === "signup") {
        const res = await supabase.auth.signUp({
          email,
          password: pass,
          options: { data: { name: name.trim() } },
        });
        if (res.error) {
          setMsg({ kind: "err", text: authErrText(res.error.message) });
        } else if (res.data.session && res.data.user) {
          await recordLogin(res.data.user.id, res.data.user.email || email, "email", "signup");
          setPass("");
          router.push("/");
          router.refresh();
        } else {
          setMode("login");
          setMsg({
            kind: "info",
            text: "অ্যাকাউন্ট তৈরি হয়েছে — ইমেইল কনফার্ম করো, ইনবক্সে লিংক গেছে। তারপর লগইন করো।",
          });
        }
      } else {
        const res = await supabase.auth.signInWithPassword({ email, password: pass });
        if (res.error) {
          setMsg({ kind: "err", text: authErrText(res.error.message) });
        } else if (res.data.user) {
          await recordLogin(res.data.user.id, res.data.user.email || email, "email", "login");
          setPass("");
          router.push("/");
          router.refresh();
        }
      }
    } catch {
      setMsg({ kind: "err", text: "সার্ভারে পৌঁছানো যাচ্ছে না, একটু পরে আবার চেষ্টা করো।" });
    } finally {
      setBusy(false);
    }
  }

  // পাসওয়ার্ড ভুলে গেলে: ইমেইলে reset link পাঠানো (Supabase-এর
  // resetPasswordForEmail)। Redirect-এ লগইন পেজ-ই ফিরিয়ে আনছি, যাতে
  // link-এ ক্লিক করলেই নতুন পাসওয়ার্ড সেট করার form খোলে।
  async function forgot() {
    setMsg(null);
    if (!email.includes("@")) {
      setMsg({ kind: "err", text: "পাসওয়ার্ড রিসেট করতে তোমার ইমেইলটা দাও।" });
      return;
    }
    setBusy(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}${BASE_PATH}/reset-password/`,
      });
      if (error) {
        setMsg({ kind: "err", text: authErrText(error.message) });
      } else {
        setMsg({
          kind: "info",
          text: `ইমেইল পাঠানো হয়েছে — ${email} ইনবক্সে reset link খোলা। লিংকে গেলে নতুন পাসওয়ার্ড সেট করা যাবে।`,
        });
        setMode("login");
      }
    } catch {
      setMsg({ kind: "err", text: "সার্ভারে পৌঁছানো যাচ্ছে না, একটু পরে আবার চেষ্টা করো।" });
    } finally {
      setBusy(false);
    }
  }

  async function google() {
    setMsg(null);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}${BASE_PATH}/login/` },
    });
    if (error) setMsg({ kind: "err", text: authErrText(error.message) });
  }

  async function logout() {
    await supabase.auth.signOut();
    setUserEmail(null);
    router.refresh();
  }

  return (
    <section className="mx-auto max-w-[480px] py-10">
      <h1 className="text-center text-[clamp(28px,4.5vw,38px)] font-bold">
        {userEmail ? "আমার অ্যাকাউন্ট" : mode === "login" ? "লগইন করো" : "নতুন অ্যাকাউন্ট"}
      </h1>
      <p className="mb-7 mt-2 text-center text-[15px] text-muted">
        {userEmail
          ? "তুমি সাইন ইন করে আছো।"
          : "লগইন করলে তোমার CV, সেভ করা আইটেম আর কাজের হিসাব জমা থাকবে।"}
      </p>

      {userEmail ? (
        <div className="glass rounded-[20px] p-6 text-center">
          <p className="text-[15px] text-muted">সাইন ইন করা আছে</p>
          <p className="mt-1 break-all text-lg font-bold">{userEmail}</p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/"
              className="rounded-full bg-navy px-6 py-3 text-[15px] font-bold text-white"
            >
              হোমে যাও
            </Link>
            <button
              onClick={logout}
              className="rounded-full border border-navy/30 bg-white/70 px-6 py-3 text-[15px] font-bold text-navy"
            >
              লগআউট
            </button>
          </div>
        </div>
      ) : (
        <div className="glass rounded-[20px] p-6">
          <button
            onClick={google}
            className="flex w-full items-center justify-center gap-2.5 rounded-full py-3 text-[15.5px] font-bold text-white shadow-md transition hover:brightness-110"
            style={{ background: "#4285F4" }}
          >
            <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
              <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/>
              <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
              <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
              <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/>
            </svg>
            Google দিয়ে সাইন ইন
          </button>
          <p className="mt-2 text-center text-[13px] text-muted">
            Google সাইন ইন আপাতত শুধু অ্যাডমিনের জন্য চালু — কাজ না করলে
            ইমেইল-পাসওয়ার্ডে লগইন করো।
          </p>

          <div className="my-5 flex items-center gap-3 text-[13px] text-muted">
            <span className="h-px flex-1 bg-navy/15" />
            অথবা ইমেইল দিয়ে
            <span className="h-px flex-1 bg-navy/15" />
          </div>

          <form onSubmit={submit} className="flex flex-col gap-3">
            {mode === "signup" && (
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="তোমার নাম"
                className="w-full rounded-[14px] border border-navy/20 bg-white/80 px-4 py-3 text-[15px] outline-none focus:border-accent"
              />
            )}
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ইমেইল"
              required
              className="w-full rounded-[14px] border border-navy/20 bg-white/80 px-4 py-3 text-[15px] outline-none focus:border-accent"
            />
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder={mode === "signup" ? "পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)" : "পাসওয়ার্ড"}
              aria-label="পাসওয়ার্ড"
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              required
              className="w-full rounded-[14px] border border-navy/20 bg-white/80 px-4 py-3 text-[15px] outline-none focus:border-accent"
            />
            {mode === "login" && (
              <button
                type="button"
                onClick={forgot}
                disabled={busy}
                className="self-end text-right text-[13.5px] font-bold text-accent disabled:opacity-60"
              >
                পাসওয়ার্ড ভুলে গেছো?
              </button>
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
            <button
              type="submit"
              disabled={busy}
              className="mt-1 rounded-full bg-navy py-3 text-[15.5px] font-bold text-white disabled:opacity-60"
            >
              {busy ? "অপেক্ষা করো…" : mode === "login" ? "লগইন করো" : "অ্যাকাউন্ট তৈরি করো"}
            </button>
          </form>

          <p className="mt-5 text-center text-[14.5px] text-muted">
            {mode === "login" ? (
              <>
                অ্যাকাউন্ট নেই?{" "}
                <button
                  onClick={() => {
                    setMode("signup");
                    setMsg(null);
                  }}
                  className="font-bold text-accent"
                >
                  নতুন অ্যাকাউন্ট বানাও
                </button>
              </>
            ) : (
              <>
                অ্যাকাউন্ট আছে?{" "}
                <button
                  onClick={() => {
                    setMode("login");
                    setMsg(null);
                  }}
                  className="font-bold text-accent"
                >
                  লগইন করো
                </button>
              </>
            )}
          </p>
        </div>
      )}

      <p className="mt-6 text-center text-[13.5px] leading-relaxed text-muted">
        লগইন করলে তুমি{" "}
        <Link href="/privacy" className="font-bold text-accent">
          Privacy Policy
        </Link>
        {" "}আর{" "}
        <Link href="/terms" className="font-bold text-accent">
          Terms
        </Link>{" "}
        মেনে নিচ্ছো।
      </p>
    </section>
  );
}
