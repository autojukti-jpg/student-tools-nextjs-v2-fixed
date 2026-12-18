"use client";

// আমার অ্যাকাউন্ট — পুরনো সাইটের #view-account-এর মতোই: নিজের CV, সেভ করা
// আইটেম, কোর্সের অগ্রগতি, আবেদন (রিমাইন্ডার সাইনআপ) আর কাজের ইতিহাস —
// সবই শুধু সাইন-ইন করা ব্যবহারকারীর নিজের ডেটা (RLS + user_id/email ফিল্টার)।
// রোল নম্বর কখনো লগ বা দেখানো হয় না — ইতিহাসে শুধু কাজের ধরন দেখায়।

import { useCallback, useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { safeUrl } from "@/lib/content";
import { courses } from "@/lib/site-data";
import { track } from "@/lib/track";
import Leaderboard from "@/components/Leaderboard";
import { pointsForActivity } from "@/lib/points";

const BN = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
function toBn(n: number | string): string {
  return String(n).replace(/[0-9]/g, (d) => BN[+d]);
}

function timeAgo(ts: string): string {
  const t = new Date(ts).getTime();
  if (Number.isNaN(t)) return "";
  const s = Math.floor((Date.now() - t) / 1000);
  if (s < 60) return "এইমাত্র";
  if (s < 3600) return toBn(Math.floor(s / 60)) + " মিনিট আগে";
  if (s < 86400) return toBn(Math.floor(s / 3600)) + " ঘণ্টা আগে";
  if (s < 86400 * 30) return toBn(Math.floor(s / 86400)) + " দিন আগে";
  return new Date(ts).toLocaleDateString("bn-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function bnDate(ts: string | null): string {
  if (!ts) return "—";
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("bn-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

interface ProfileRow {
  name?: string | null;
  email?: string | null;
  provider?: string | null;
  photo_url?: string | null;
  created_at?: string | null;
  login_count?: number | null;
}

interface ActivityRow {
  action: string;
  detail?: Record<string, unknown> | null;
  created_at: string;
}

interface CvRow {
  name?: string | null;
  email?: string | null;
  category?: string | null;
  status?: string | null;
  created_at: string;
}

interface AppRow {
  item_title?: string | null;
  deadline?: string | null;
  created_at: string;
}

interface SavedItem {
  id: string;
  title?: string;
  meta?: string;
  url?: string;
}

// পুরনো সাইটের accLabel — একই আইকন, একই বাংলা লেখা।
function accLabel(
  action: string,
  d: Record<string, unknown>,
): { ic: string; cls: string; t: string; s: string } {
  const str = (v: unknown) => (typeof v === "string" ? v : "");
  switch (action) {
    case "login":
      return {
        ic: "🔑",
        cls: "green",
        t: "লগইন করেছো",
        s: d.provider === "google" ? "Google দিয়ে" : str(d.provider),
      };
    case "logout":
      return { ic: "🚪", cls: "", t: "লগআউট করেছো", s: "" };
    case "cv_submit":
      return {
        ic: "📄",
        cls: "gold",
        t: "CV জমা দিয়েছো",
        s: d.category ? "ক্যাটাগরি: " + String(d.category) : "CV Maker",
      };
    case "download": {
      const types: Record<string, string> = {
        result_pdf: "ফলাফল PDF",
        cv_pdf: "CV PDF",
        cv_html: "CV HTML",
        routine_pdf: "রুটিন PDF",
        routine_html: "রুটিন HTML",
      };
      const type = str(d.type);
      const file = str(d.file) || str(d.name);
      return {
        ic: "⬇️",
        cls: "green",
        t: "ডাউনলোড করেছো",
        s: (types[type] || type) + (file ? " · " + file : ""),
      };
    }
    case "result_check": {
      const types2: Record<string, string> = {
        diploma: "ডিপ্লোমা",
        ssc_hsc: "SSC / HSC",
        nu: "জাতীয় বিশ্ববিদ্যালয়",
      };
      const exam = str(d.exam) || types2[str(d.type)] || str(d.type);
      const parts = [
        exam,
        str(d.board),
        d.year != null ? String(d.year) : "",
        str(d.institute),
        d.gpa ? "GPA " + String(d.gpa) : "",
        d.cgpa ? "CGPA " + String(d.cgpa) : "",
        str(d.result),
      ].filter(Boolean);
      return { ic: "📋", cls: "", t: "ফলাফল চেক করেছো", s: parts.join(" · ") };
    }
    case "exam_score": {
      const title = str(d.title) || (d.level != null ? "লেভেল " + String(d.level) : "পরীক্ষা");
      const sc =
        d.score != null
          ? "স্কোর " + String(d.score) + (d.total != null ? "/" + String(d.total) : "") +
            (d.percent != null ? " (" + String(d.percent) + "%)" : "")
          : "";
      return { ic: "✅", cls: "green", t: "পরীক্ষা দিয়েছো", s: [title, sc].filter(Boolean).join(" · ") };
    }
    case "cv_created":
      return {
        ic: "📄",
        cls: "gold",
        t: "CV বানিয়েছো",
        s: [str(d.name), str(d.category)].filter(Boolean).join(" · ") || "CV Maker",
      };
    case "saved_item":
      return { ic: "🔖", cls: "gold", t: "সেভ করেছো", s: str(d.title) };
    case "saved_item_remove":
      return { ic: "🔖", cls: "", t: "সেভ থেকে সরিয়েছো", s: str(d.title) };
    case "course_progress":
      return {
        ic: "🎓",
        cls: d.done ? "green" : "",
        t: d.done ? "কোর্স শেষ করেছো" : "কোর্স আবার শুরু করেছো",
        s: str(d.title),
      };
    case "exam_start":
      return {
        ic: "📝",
        cls: "",
        t: "পরীক্ষা শুরু করেছো",
        s:
          d.mode === "practice"
            ? "প্র্যাকটিস: " + str(d.topic)
            : "লেভেল " + (d.level != null ? String(d.level) : ""),
      };
    case "exam_submit": {
      let sub =
        d.mode === "practice"
          ? "প্র্যাকটিস: " + str(d.topic)
          : "লেভেল " + (d.level != null ? String(d.level) : "");
      if (d.score != null)
        sub += " · স্কোর " + String(d.score) + (d.pct != null ? " (" + String(d.pct) + "%)" : "");
      return { ic: "✅", cls: "green", t: "পরীক্ষা জমা দিয়েছো", s: sub };
    }
    case "deadline_reminder_signup":
      return { ic: "⏰", cls: "gold", t: "ডেডলাইন রিমাইন্ডার চেয়েছো", s: str(d.title) };
    case "feedback_submit":
      return { ic: "💬", cls: "", t: "ফিডব্যাক পাঠিয়েছো", s: "" };
    case "bookmark_add":
      return { ic: "🔖", cls: "gold", t: "সেভ করেছো", s: str(d.title) };
    case "bookmark_remove":
      return { ic: "🔖", cls: "", t: "সেভ থেকে সরিয়েছো", s: str(d.title) };
    default:
      return { ic: "•", cls: "", t: action, s: "" };
  }
}

type Filter = "all" | "cv" | "download" | "exam" | "save" | "login";

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "সব" },
  { key: "cv", label: "CV" },
  { key: "download", label: "ডাউনলোড" },
  { key: "exam", label: "পরীক্ষা" },
  { key: "save", label: "সেভ" },
  { key: "login", label: "লগইন" },
];

function filterRows(rows: ActivityRow[], f: Filter): ActivityRow[] {
  return rows.filter((r) => {
    if (f === "all") return true;
    if (f === "cv") return r.action === "cv_submit" || r.action === "cv_created";
    if (f === "download") return r.action === "download";
    if (f === "exam")
      return (
        r.action === "exam_start" ||
        r.action === "exam_submit" ||
        r.action === "exam_score" ||
        r.action === "result_check"
      );
    if (f === "save")
      return (
        r.action === "bookmark_add" ||
        r.action === "bookmark_remove" ||
        r.action === "saved_item" ||
        r.action === "saved_item_remove"
      );
    if (f === "login") return r.action === "login" || r.action === "logout";
    return true;
  });
}

const COURSE_KEY = "st_course_progress_v1";
const SAVED_KEY = "st_saved_items_v1";

export default function AccountPage() {
  const [status, setStatus] = useState<"loading" | "signed-out" | "ready" | "error">("loading");
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<ProfileRow>({});
  const [rows, setRows] = useState<ActivityRow[]>([]);
  const [cvs, setCvs] = useState<CvRow[]>([]);
  const [apps, setApps] = useState<AppRow[]>([]);
  const [saved, setSaved] = useState<SavedItem[]>([]);
  const [courseProg, setCourseProg] = useState<Record<string, number>>({});
  const [filter, setFilter] = useState<Filter>("all");

  const load = useCallback(async (u: User) => {
    const uid = u.id;
    const email = u.email || "";
    const [profRes, actRes, cvRes, appRes] = await Promise.all([
      supabase.from("profiles").select("*").eq("id", uid).maybeSingle(),
      supabase
        .from("user_activity")
        .select("action,detail,created_at")
        .eq("user_id", uid)
        .order("created_at", { ascending: false })
        .limit(300),
      supabase
        .from("cv_submissions")
        .select("name,email,category,status,created_at")
        .eq("user_id", uid)
        .order("created_at", { ascending: false })
        .limit(20),
      supabase
        .from("deadline_subscriptions")
        .select("item_title,deadline,created_at")
        .eq("email", email)
        .order("created_at", { ascending: false })
        .limit(20),
    ]);
    setProfile((profRes.data as ProfileRow | null) || {});
    setRows(((actRes.data as ActivityRow[] | null) || []).filter((r) => r && r.action));
    setCvs((cvRes.data as CvRow[] | null) || []);
    setApps((appRes.data as AppRow[] | null) || []);
  }, []);

  useEffect(() => {
    // সেভ করা আইটেম আর কোর্সের অগ্রগতি — এই ব্রাউজারেই থাকে (localStorage)।
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      setSaved(Array.isArray(arr) ? arr.filter((s) => s && s.id) : []);
    } catch {
      setSaved([]);
    }
    try {
      setCourseProg(JSON.parse(localStorage.getItem(COURSE_KEY) || "{}") || {});
    } catch {
      setCourseProg({});
    }

    let alive = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!alive) return;
      const u = data.session?.user ?? null;
      if (!u) {
        setUser(null);
        setStatus("signed-out");
        return;
      }
      setUser(u);
      try {
        const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
        if (localStorage.getItem("st_login_points_day") !== today) {
          localStorage.setItem("st_login_points_day", today);
          track("login", { provider: u.app_metadata?.provider || "email" });
        }
      } catch { /* পয়েন্ট না গেলেও পেজ চলবে */ }
      load(u)
        .then(() => {
          if (alive) setStatus("ready");
        })
        .catch(() => {
          if (alive) setStatus("error");
        });
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      const u = session?.user ?? null;
      setUser(u);
      if (!u) {
        setStatus("signed-out");
        return;
      }
      load(u)
        .then(() => setStatus("ready"))
        .catch(() => setStatus("error"));
    });
    return () => {
      alive = false;
      sub.subscription.unsubscribe();
    };
  }, [load]);

  function toggleCourse(key: string, checked: boolean) {
    const next = { ...courseProg };
    if (checked) next[key] = 1;
    else delete next[key];
    setCourseProg(next);
    try {
      localStorage.setItem(COURSE_KEY, JSON.stringify(next));
    } catch {
      // স্টোরেজ বন্ধ থাকলেও এই সেশনে কাজ করবে
    }
    // লগইন থাকলে কোর্সের অগ্রগতি অ্যাকাউন্টেও সেভ হয়।
    const idx = Number(key.replace(/^c/, ""));
    track("course_progress", {
      key,
      title: courses[idx]?.title || "কোর্স",
      done: checked,
    });
  }

  async function logout() {
    await supabase.auth.signOut();
    setUser(null);
    setStatus("signed-out");
  }

  const meta = user?.user_metadata || {};
  const name =
    profile.name || (typeof meta.name === "string" && meta.name) ||
    (typeof meta.full_name === "string" && meta.full_name) ||
    "শিক্ষার্থী";
  const email = profile.email || user?.email || "";
  const photo =
    profile.photo_url ||
    (typeof meta.avatar_url === "string" && meta.avatar_url) ||
    (typeof meta.picture === "string" && meta.picture) ||
    "";
  const provider =
    profile.provider === "google"
      ? "Google"
      : profile.provider
        ? profile.provider
        : "ইমেইল";
  const joined = bnDate(profile.created_at ?? null);
  const logins = profile.login_count != null ? toBn(profile.login_count) : "—";
  const nDl = rows.filter((r) => r.action === "download").length;
  const examRows = rows.filter(
    (r) => r.action === "exam_score" || r.action === "exam_submit",
  );
  const nExam = examRows.length;
  const resultRows = rows.filter((r) => r.action === "result_check");
  // অ্যাকাউন্টে সেভ করা আইটেম (সর্বশেষ অবস্থা) + এই ব্রাউজারের পুরনো সেভ —
  // দুটো মিলিয়ে দেখাই, যাতে আগের ডাটা হারিয়ে না যায়।
  const accountSaved: SavedItem[] = [];
  {
    const seen = new Set<string>();
    for (const r of rows) {
      if (r.action !== "saved_item" && r.action !== "saved_item_remove" &&
          r.action !== "bookmark_add" && r.action !== "bookmark_remove") continue;
      const d = r.detail || {};
      const id = String(d.id || d.title || "");
      if (!id || seen.has(id)) continue;
      seen.add(id);
      if (r.action === "saved_item" || r.action === "bookmark_add") {
        accountSaved.push({
          id,
          title: typeof d.title === "string" ? d.title : id,
          url: typeof d.href === "string" ? d.href : undefined,
        });
      }
    }
  }
  const mergedSaved: SavedItem[] = [...accountSaved];
  for (const s of saved) {
    if (!mergedSaved.some((m) => m.id === s.id || (s.title && m.title === s.title)))
      mergedSaved.push(s);
  }
  // কোর্স অগ্রগতি: অ্যাকাউন্টের সর্বশেষ অবস্থা + এই ব্রাউজারের পুরনো ডাটা।
  const mergedCourseProg: Record<string, number> = { ...courseProg };
  {
    const seen = new Set<string>();
    for (const r of rows) {
      if (r.action !== "course_progress") continue;
      const d = r.detail || {};
      const key = typeof d.key === "string" ? d.key : "";
      if (!key || seen.has(key)) continue;
      seen.add(key);
      if (d.done) mergedCourseProg[key] = 1;
      else delete mergedCourseProg[key];
    }
  }
  const doneCount = courses.filter((_, ci) => !!mergedCourseProg["c" + ci]).length;
  const shownRows = filterRows(rows, filter);
  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);
  const myPoints = rows
    .filter((r) => new Date(r.created_at) >= monthStart)
    .reduce((sum, r) => sum + pointsForActivity(r.action, r.detail || {}), 0);

  return (
    <section className="mx-auto max-w-[1080px] py-10">
      <h1 className="text-[clamp(28px,4.5vw,38px)] font-bold">👤 আমার অ্যাকাউন্ট</h1>
      <p className="mb-7 mt-2 max-w-[720px] text-[15px] leading-relaxed text-muted">
        তুমি এই সাইটে যা যা করেছো — CV, ডাউনলোড, সেভ করা, MCQ পরীক্ষা — সব
        সিরিয়ালে এখানে দেখতে পাবে। শুধু তুমিই তোমার তথ্য দেখতে পারো।
      </p>

      {status === "loading" && (
        <p className="py-10 text-center text-muted">লোড হচ্ছে…</p>
      )}

      {status !== "loading" && <Leaderboard myId={user?.id ?? null} />}

      {status === "signed-out" && (
        <div className="glass rounded-[20px] p-8 text-center">
          <p className="mx-auto max-w-[560px] text-[15.5px] leading-relaxed text-muted">
            লগইন করলে তোমার সব ডাটা অ্যাকাউন্টে সেভ থাকবে — কী সেভ করেছো,
            কেমন CV বানিয়েছো, পরীক্ষায় কত পেয়েছো, কোন কোর্স করছো, আর
            SSC/HSC/Diploma/BSc রেজাল্ট চেকের ইতিহাস — সব এই পেজে দেখতে পাবে,
            যেকোনো ডিভাইস থেকে।
          </p>
          <Link
            href="/login"
            className="mt-5 inline-block rounded-full bg-navy px-6 py-3 text-[15px] font-bold text-white"
          >
            লগইন করো →
          </Link>
        </div>
      )}

      {status === "error" && (
        <div className="glass rounded-[20px] p-8 text-center">
          <p className="text-[15.5px] text-muted">
            তথ্য লোড করা যায়নি — একটু পরে আবার চেষ্টা করো।
          </p>
        </div>
      )}

      {status === "ready" && (
        <>
          {/* প্রোফাইল কার্ড */}
          <div className="glass flex items-center gap-4 rounded-[20px] p-5">
            {photo ? (
              <img
                src={photo}
                alt=""
                className="h-16 w-16 flex-none rounded-full object-cover"
              />
            ) : (
              <span className="flex h-16 w-16 flex-none items-center justify-center rounded-full bg-navy text-[28px] font-bold text-white">
                {name.trim().charAt(0) || "?"}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <h2 className="text-[22px] font-bold">{name}</h2>
              <p className="break-all text-[14px] text-muted">{email}</p>
              <p className="text-[14px] text-muted">
                লগইন: {provider} · সদস্য: {joined} · মোট লগইন: {logins} বার
              </p>
            </div>
            <button
              onClick={logout}
              className="flex-none rounded-full border border-navy/30 bg-white/70 px-5 py-2.5 text-[14px] font-bold text-navy"
            >
              লগআউট
            </button>
          </div>

          {/* পরিসংখ্যান */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <div className="glass rounded-[16px] px-4 py-3.5">
              <div className="text-[13px] text-muted">মোট কাজ</div>
              <div className="mt-0.5 text-[28px] font-extrabold">{toBn(rows.length)}</div>
            </div>
            <div className="glass rounded-[16px] px-4 py-3.5">
              <div className="text-[13px] text-muted">CV জমা</div>
              <div className="mt-0.5 text-[28px] font-extrabold">{toBn(cvs.length)}</div>
            </div>
            <div className="glass rounded-[16px] px-4 py-3.5">
              <div className="text-[13px] text-muted">সেভ করা</div>
              <div className="mt-0.5 text-[28px] font-extrabold">{toBn(mergedSaved.length)}</div>
            </div>
            <div className="glass rounded-[16px] px-4 py-3.5">
              <div className="text-[13px] text-muted">ডাউনলোড</div>
              <div className="mt-0.5 text-[28px] font-extrabold">{toBn(nDl)}</div>
            </div>
            <div className="glass rounded-[16px] px-4 py-3.5">
              <div className="text-[13px] text-muted">⭐ এই মাসের পয়েন্ট</div>
              <div className="mt-0.5 text-[28px] font-extrabold">{toBn(myPoints)}</div>
            </div>
            <div className="glass rounded-[16px] px-4 py-3.5">
              <div className="text-[13px] text-muted">পরীক্ষা জমা</div>
              <div className="mt-0.5 text-[28px] font-extrabold">{toBn(nExam)}</div>
            </div>
          </div>

          {/* আমার CV */}
          <div className="glass mt-4 rounded-[20px] p-5">
            <h3 className="text-[18px] font-bold">📄 আমার CV</h3>
            <p className="mb-2 text-[13px] text-muted">
              CV Maker দিয়ে যেসব CV জমা দিয়েছো।
            </p>
            {cvs.length === 0 ? (
              <p className="py-6 text-center text-muted">এখনো কোনো CV জমা দাওনি।</p>
            ) : (
              cvs.map((c, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 border-b border-navy/10 py-3 last:border-b-0"
                >
                  <span className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-full bg-amber-100 text-[18px] text-amber-800">
                    📄
                  </span>
                  <div className="min-w-0 flex-1">
                    <b className="block text-[15px]">{c.name || "CV"}</b>
                    <span className="text-[13px] text-muted">
                      {c.category || ""}
                      {c.status ? " · " + c.status : ""}
                    </span>
                  </div>
                  <span className="whitespace-nowrap text-[12px] text-muted">
                    {timeAgo(c.created_at)}
                  </span>
                </div>
              ))
            )}
          </div>

          {/* সেভ করা আইটেম */}
          <div className="glass mt-4 rounded-[20px] p-5">
            <h3 className="text-[18px] font-bold">
              🔖 আমার সেভ করা আইটেম ({toBn(mergedSaved.length)}টি)
            </h3>
            <p className="mb-2 text-[13px] text-muted">
              যেসব চাকরি, স্কলারশিপ বা ভর্তি তথ্য 🔖 দিয়ে সেভ করেছো।
            </p>
            {mergedSaved.length === 0 ? (
              <p className="py-6 text-center text-muted">এখনো কিছু সেভ করোনি। চাকরি বা স্কলারশিপ কার্ডে 🔖 সেভ করো চাপলেই এখানে আসবে।</p>
            ) : (
              mergedSaved.slice(0, 20).map((s) => (
                <div
                  key={s.id}
                  className="flex items-start gap-3 border-b border-navy/10 py-3 last:border-b-0"
                >
                  <span className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-full bg-amber-100 text-[18px] text-amber-800">
                    🔖
                  </span>
                  <div className="min-w-0 flex-1">
                    <b className="block text-[15px]">
                      <a
                        href={safeUrl(s.url) || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:underline"
                      >
                        {s.title || s.id}
                      </a>
                    </b>
                    {s.meta ? (
                      <span className="text-[13px] text-muted">{s.meta}</span>
                    ) : null}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* আমার কোর্স */}
          <div className="glass mt-4 rounded-[20px] p-5">
            <h3 className="text-[18px] font-bold">
              🎓 আমার কোর্স ({toBn(doneCount)}/{toBn(courses.length)} শেষ)
            </h3>
            <p className="mb-2 text-[13px] text-muted">
              ফ্রি কোর্স পেজের কোর্সগুলো — যেটা শেষ করেছো, সেটায় টিক দাও।
            </p>
            {courses.length === 0 ? (
              <p className="py-6 text-center text-muted">কোর্সের তালিকা পাওয়া যায়নি।</p>
            ) : (
              courses.map((c, ci) => {
                const key = "c" + ci;
                const done = !!mergedCourseProg[key];
                return (
                  <label
                    key={key}
                    className="flex cursor-pointer items-start gap-2.5 border-b border-navy/10 py-2.5 text-[14.5px] last:border-b-0"
                  >
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={(e) => toggleCourse(key, e.target.checked)}
                      className="mt-1"
                    />
                    <span className={done ? "opacity-60 line-through" : ""}>
                      <b className="block">{c.title || "কোর্স"}</b>
                      <small className="text-muted">
                        {(c.org || "") + (c.meta ? " · " + c.meta : "")}
                      </small>
                    </span>
                  </label>
                );
              })
            )}
          </div>

          {/* পরীক্ষার ফলাফল */}
          <div className="glass mt-4 rounded-[20px] p-5">
            <h3 className="text-[18px] font-bold">📝 পরীক্ষার ফলাফল</h3>
            <p className="mb-2 text-[13px] text-muted">
              BCS, Bank মডেল টেস্ট, SSC/HSC MCQ আর চাকরি পরীক্ষায় কত পেয়েছো — স্কোর,
              শতাংশ আর তারিখসহ।
            </p>
            {examRows.length === 0 ? (
              <p className="py-6 text-center text-muted">
                এখনো কোনো পরীক্ষা দাওনি। লগইন অবস্থায় পরীক্ষা জমা দিলেই
                ফলাফল এখানে সেভ থাকবে।
              </p>
            ) : (
              examRows.slice(0, 20).map((r, i) => {
                const L = accLabel(r.action, r.detail || {});
                return (
                  <div
                    key={i}
                    className="flex items-start gap-3 border-b border-navy/10 py-3 last:border-b-0"
                  >
                    <span className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-full bg-emerald-100 text-[18px] text-emerald-800">
                      ✅
                    </span>
                    <div className="min-w-0 flex-1">
                      <b className="block text-[15px]">{L.s || L.t}</b>
                      <span className="text-[13px] text-muted">{bnDate(r.created_at)}</span>
                    </div>
                    <span className="whitespace-nowrap text-[12px] text-muted">
                      {timeAgo(r.created_at)}
                    </span>
                  </div>
                );
              })
            )}
          </div>

          {/* রেজাল্ট চেকের ইতিহাস */}
          <div className="glass mt-4 rounded-[20px] p-5">
            <h3 className="text-[18px] font-bold">📋 রেজাল্ট চেকের ইতিহাস</h3>
            <p className="mb-2 text-[13px] text-muted">
              SSC, HSC, Diploma আর BSc — কোন রেজাল্ট কবে চেক করেছো, GPA/CGPA
              কত ছিল। রোল নম্বর এখানে রাখা হয় না।
            </p>
            {resultRows.length === 0 ? (
              <p className="py-6 text-center text-muted">
                এখনো কোনো রেজাল্ট চেক করোনি। লগইন অবস্থায় রেজাল্ট চেক
                করলেই ইতিহাস এখানে সেভ থাকবে।
              </p>
            ) : (
              resultRows.slice(0, 20).map((r, i) => {
                const L = accLabel(r.action, r.detail || {});
                return (
                  <div
                    key={i}
                    className="flex items-start gap-3 border-b border-navy/10 py-3 last:border-b-0"
                  >
                    <span className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-full bg-indigo-100 text-[18px] text-indigo-800">
                      📋
                    </span>
                    <div className="min-w-0 flex-1">
                      <b className="block text-[15px]">{L.s || "ফলাফল চেক"}</b>
                      <span className="text-[13px] text-muted">{bnDate(r.created_at)}</span>
                    </div>
                    <span className="whitespace-nowrap text-[12px] text-muted">
                      {timeAgo(r.created_at)}
                    </span>
                  </div>
                );
              })
            )}
          </div>

          {/* আমার আবেদন */}
          <div className="glass mt-4 rounded-[20px] p-5">
            <h3 className="text-[18px] font-bold">📝 আমার আবেদন</h3>
            <p className="mb-2 text-[13px] text-muted">
              যেসব ডেডলাইনের জন্য “রিমাইন্ডার চাই” করেছো — তোমার ইমেইল দিয়ে জমা
              থাকা সাইনআপগুলো।
            </p>
            {apps.length === 0 ? (
              <p className="py-6 text-center text-muted">
                এখনো কোনো রিমাইন্ডার সাইনআপ পাওয়া যায়নি। ডেডলাইন কার্ডে
                “রিমাইন্ডার চাই” চাপলে এখানে দেখাবে।
              </p>
            ) : (
              apps.map((a, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 border-b border-navy/10 py-3 last:border-b-0"
                >
                  <span className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-full bg-amber-100 text-[18px] text-amber-800">
                    ⏰
                  </span>
                  <div className="min-w-0 flex-1">
                    <b className="block text-[15px]">{a.item_title || "ডেডলাইন"}</b>
                    <span className="text-[13px] text-muted">
                      রিমাইন্ডার চাওয়া হয়েছে
                      {a.deadline ? " · ডেডলাইন: " + a.deadline : ""}
                    </span>
                  </div>
                  <span className="whitespace-nowrap text-[12px] text-muted">
                    {timeAgo(a.created_at)}
                  </span>
                </div>
              ))
            )}
          </div>

          {/* আমার কাজের ইতিহাস */}
          <div className="glass mt-4 rounded-[20px] p-5">
            <h3 className="text-[18px] font-bold">🕘 আমার কাজের ইতিহাস</h3>
            <p className="mb-2 text-[13px] text-muted">
              নতুন থেকে পুরনো — সিরিয়ালে সাজানো।
            </p>
            <div className="mb-2 flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`rounded-full border-[1.5px] px-3.5 py-1.5 text-[14px] font-bold ${
                    filter === f.key
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-navy/20 bg-transparent text-muted"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            {shownRows.length === 0 ? (
              <p className="py-6 text-center text-muted">
                এই ধরনের কোনো কাজ এখনো নেই।
              </p>
            ) : (
              shownRows.map((r, i) => {
                const L = accLabel(r.action, r.detail || {});
                return (
                  <div
                    key={i}
                    className="flex items-start gap-3 border-b border-navy/10 py-3 last:border-b-0"
                  >
                    <span
                      className={`flex h-[38px] w-[38px] flex-none items-center justify-center rounded-full text-[18px] ${
                        L.cls === "green"
                          ? "bg-emerald-100 text-emerald-800"
                          : L.cls === "gold"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-indigo-100 text-indigo-800"
                      }`}
                    >
                      {L.ic}
                    </span>
                    <div className="min-w-0 flex-1">
                      <b className="block text-[15px]">{L.t}</b>
                      {L.s ? (
                        <span className="text-[13px] text-muted">{L.s}</span>
                      ) : null}
                    </div>
                    <span className="whitespace-nowrap text-right text-[12px] text-muted">
                      {pointsForActivity(r.action, r.detail || {}) > 0 ? (
                        <b className="block text-[13px] text-amber-700">
                          ⭐ +{toBn(pointsForActivity(r.action, r.detail || {}))}
                        </b>
                      ) : null}
                      {timeAgo(r.created_at)}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </>
      )}
    </section>
  );
}
