"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { itemsOf } from "@/lib/content";
import { useNow } from "@/lib/useNow";
import AdSlot from "@/components/AdSlot";
import SaveButton from "@/components/SaveButton";
import FaqSection from "@/components/FaqSection";
import {
  jobs as fallbackJobs,
  remoteDeshi as fallbackDeshi,
  remoteBideshi as fallbackBideshi,
  type JobItem,
} from "@/lib/site-data";

// Bangla সংখ্যা
const bn = (n: number, digits = 0) =>
  n.toLocaleString("bn-BD", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });

const stripTags = (s: string) => s.replace(/<[^>]*>/g, "").trim();

// ডেডলাইন পর্যন্ত কত বাকি — Bangla লেখা; পেরিয়ে গেলে null
function countdown(deadline: string | null | undefined, now: number): string | null {
  if (!deadline || !now) return null;
  const diff = new Date(deadline).getTime() - now;
  if (diff <= 0) return null;
  const days = Math.floor(diff / 86_400_000);
  if (days > 0) return `আর ${bn(days)} দিন বাকি`;
  const hours = Math.floor(diff / 3_600_000);
  if (hours > 0) return `আর ${bn(hours)} ঘণ্টা বাকি`;
  return "আজই শেষ দিন";
}

const isExpired = (j: JobItem, now: number) =>
  !!j.deadline && new Date(j.deadline).getTime() < now;

// সরকারি/বেসরকারি — org লেখা থেকেই বোঝা যায় ("· বেসরকারি চাকরি" ইত্যাদি);
// নিশ্চিত না হলে null, তখন কার্ড শুধু "সব" ফিল্টারেই দেখাবে (ভুল ভাগ নয়)
type Sector = "govt" | "private";
function sectorOf(j: JobItem): Sector | null {
  const org = j.org ?? "";
  if (org.includes("বেসরকারি")) return "private";
  if (
    /সরকারি|বাংলাদেশ ব্যাংক|Bangladesh Bank|মন্ত্রণালয়|অধিদপ্তর|BPSC|সরকারি কর্ম কমিশন|পুলিশ|সেনাবাহিনী|নৌবাহিনী|বিমান বাহিনী|জেলা প্রশাসন|উপজেলা/.test(
      org,
    )
  )
    return "govt";
  return null;
}

// site_meta-র last_verified (ISO তারিখ হলে Bangla তারিখ, নইলে যেমন আছে)
function bnDate(v: string): string {
  const d = new Date(v);
  if (Number.isNaN(d.getTime()) || !/^\d{4}-\d{2}-\d{2}/.test(v)) return v;
  return d.toLocaleDateString("bn-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
}

// ডেডলাইন কাছে যেটা আগে, সেটা আগে; ডেডলাইন নেই এমন কার্ড সবার শেষে
const byDeadline = (a: JobItem, b: JobItem) => {
  const ta = a.deadline ? new Date(a.deadline).getTime() : Infinity;
  const tb = b.deadline ? new Date(b.deadline).getTime() : Infinity;
  return ta - tb;
};

function asJobArray(v: unknown): JobItem[] {
  if (!Array.isArray(v)) return [];
  return v.filter(
    (x): x is JobItem =>
      typeof x === "object" && x !== null && typeof (x as JobItem).title === "string" &&
      !/TEST ROW|muse_test/i.test((x as JobItem).title ?? ""),
  );
}

function JobCard({ job, verified }: { job: JobItem; verified?: string }) {
  const left = countdown(job.deadline, useNow());
  const apply = job.links?.[0];
  // desc সাধারণত string, তবে পোর্টাল কার্ডে { style, html } অবজেক্ট
  const descRaw = job.desc as unknown;
  const descText =
    typeof descRaw === "string"
      ? descRaw
      : descRaw && typeof descRaw === "object"
        ? stripTags((descRaw as { html?: string }).html ?? "")
        : "";
  return (
    <article className="glass rounded-[20px] p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-[19px] font-bold leading-snug text-ink">
            {job.title}
          </h3>
          {job.org && (
            <p className="mt-1 text-[15px] font-semibold text-muted">{job.org}</p>
          )}
        </div>
        {left ? (
          <span className="shrink-0 rounded-full bg-navy px-3.5 py-1.5 text-sm font-bold text-white">
            ⏳ {left}
          </span>
        ) : job.portalTag ? (
          <span className="shrink-0 rounded-full bg-accent/10 px-3.5 py-1.5 text-sm font-bold text-navy">
            {job.portalTag}
          </span>
        ) : null}
      </div>

      {job.unverified && (
        <p className="mt-3 rounded-xl bg-amber-50 px-3.5 py-2.5 text-sm font-semibold text-amber-800">
          {job.unverified}
        </p>
      )}

      {descText && <p className="mt-3 text-[15px] leading-relaxed text-muted">{descText}</p>}

      {job.facts && job.facts.length > 0 && (
        <dl className="mt-4 space-y-2">
          {job.facts.map((f, i) => (
            <div key={i} className="flex gap-2 text-[15px] leading-relaxed">
              <dt className="shrink-0 font-bold text-navy">{f.k}:</dt>
              <dd className="text-ink">{f.v}</dd>
            </div>
          ))}
        </dl>
      )}

      {job.note?.html && (
        <p className="mt-4 rounded-xl bg-white/60 px-3.5 py-2.5 text-sm leading-relaxed text-muted">
          {stripTags(job.note.html)}
        </p>
      )}

      {job.steps && job.steps.length > 0 && (
        <div className="mt-4">
          <p className="text-[15px] font-bold text-navy">
            {stripTags(job.stepsTitle ?? "📝 কীভাবে আবেদন করবে — ধাপে ধাপে")}
          </p>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink">
            {job.steps.map((s, i) => (
              <li key={i}>{stripTags(s)}</li>
            ))}
          </ol>
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-3">
        {apply && (
          <a
            href={apply.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-navy px-5 py-2.5 text-[15px] font-bold text-white"
          >
            {stripTags(apply.text)}
          </a>
        )}
        {job.links?.slice(1).map((l, i) => (
          <a
            key={i}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-navy/20 bg-white/75 px-5 py-2.5 text-[15px] font-bold text-navy"
          >
            {stripTags(l.text)}
          </a>
        ))}
        <SaveButton
          id={job.bookmark?.id ?? `job-${job.title}`}
          title={job.title ?? "চাকরি"}
          meta={job.org ?? ""}
          url={apply?.href ?? job.bookmark?.url ?? "/jobs"}
          kind="job"
        />
      </div>

      {job.source && (
        <p className="mt-4 text-[13px] leading-relaxed text-muted">{job.source}</p>
      )}
      {verified && (
        <p className="mt-2 text-[13px] font-semibold text-muted">
          ✓ শেষ যাচাই: {verified}
        </p>
      )}
    </article>
  );
}

export default function JobsPage() {
  const [circulars, setCirculars] = useState<JobItem[]>(fallbackJobs);
  const [deshi, setDeshi] = useState<JobItem[]>(fallbackDeshi);
  const [bideshi, setBideshi] = useState<JobItem[]>(fallbackBideshi);
  const [usingLive, setUsingLive] = useState(false);
  const [sector, setSector] = useState<"all" | Sector>("all");
  const [sort, setSort] = useState<"soon" | "late">("soon");
  const [verified, setVerified] = useState("৮ ডিসেম্বর ২০২৬");
  const now = useNow();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const meta = await supabase
        .from("site_meta")
        .select("value")
        .eq("key", "last_verified")
        .maybeSingle();
      if (!cancelled && !meta.error && meta.data) {
        const v = String((meta.data as { value?: unknown }).value ?? "");
        if (v) setVerified(bnDate(v));
      }
      const { data, error } = await supabase
        .from("content_items")
        .select("category, sort_order, data")
        .order("category")
        .order("sort_order");
      if (cancelled || error || !data || data.length === 0) return;
      const byCat = new Map<string, JobItem[]>();
      for (const row of data as { category: string; data: unknown }[]) {
        const items = asJobArray(itemsOf(row.data));
        if (items.length === 0) continue;
        byCat.set(row.category, [...(byCat.get(row.category) ?? []), ...items]);
      }
      const liveJobs = byCat.get("jobs");
      const liveRemote = byCat.get("remoteJobs");
      if (!liveJobs && !liveRemote) return;
      if (liveJobs) setCirculars(liveJobs);
      if (liveRemote) {
        // org-এ "বিদেশি রিমোট" লেখা থাকলে বিদেশি, নইলে দেশি
        setDeshi(liveRemote.filter((j) => !(j.org ?? "").includes("বিদেশি")));
        setBideshi(liveRemote.filter((j) => (j.org ?? "").includes("বিদেশি")));
      }
      setUsingLive(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const activeAll = circulars.filter((j) => !isExpired(j, now));
  const govtCount = activeAll.filter((j) => sectorOf(j) === "govt").length;
  const privateCount = activeAll.filter((j) => sectorOf(j) === "private").length;
  const active = activeAll
    .filter((j) => sector === "all" || sectorOf(j) === sector)
    .sort((a, b) => {
      if (sort === "soon") return byDeadline(a, b);
      // ডেডলাইন দূরে যেটা আগে; ডেডলাইন নেই এমন কার্ড তবু সবার শেষে
      const ta = a.deadline ? new Date(a.deadline).getTime() : -Infinity;
      const tb = b.deadline ? new Date(b.deadline).getTime() : -Infinity;
      return tb - ta;
    });
  const activeDeshi = deshi.filter((j) => !isExpired(j, now));
  const activeBideshi = bideshi.filter((j) => !isExpired(j, now));

  return (
    <div className="pb-10 pt-10">
      <Link href="/" className="text-sm font-bold text-accent">
        ← হোমে ফিরে যাও
      </Link>
      <h1 className="mt-4 text-[clamp(30px,5vw,44px)] font-bold leading-tight">
        চাকরির বিজ্ঞপ্তি
      </h1>
      <p className="mt-2 max-w-[640px] text-[17px] leading-[1.6] text-muted">
        এই মাসের যাচাই করা সরকারি-বেসরকারি চাকরির বিজ্ঞপ্তি — শুধু অফিসিয়াল
        নোটিশ থেকে নেওয়া। ডেডলাইন পেরিয়ে গেলেই কার্ডটা এখান থেকে অটো সরে যায়।
        নিচে আছে দেশি ও বিদেশি রিমোট জব।
      </p>
      <p className="mt-2 text-sm text-muted">
        {usingLive ? "লাইভ তথ্য" : "সংরক্ষিত তথ্য"} · শেষ যাচাই: {verified}
      </p>

      <h2 className="mt-10 text-2xl font-bold text-navy">
        📋 চলমান বিজ্ঞপ্তি ({bn(active.length)}টি)
      </h2>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {(
          [
            ["all", `সব (${bn(activeAll.length)})`],
            ["govt", `সরকারি (${bn(govtCount)})`],
            ["private", `বেসরকারি (${bn(privateCount)})`],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setSector(key)}
            className={
              sector === key
                ? "rounded-full bg-navy px-4 py-2 text-sm font-bold text-white"
                : "rounded-full border border-navy/20 bg-white/75 px-4 py-2 text-sm font-bold text-navy"
            }
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setSort(sort === "soon" ? "late" : "soon")}
          className="rounded-full border border-navy/20 bg-white/75 px-4 py-2 text-sm font-bold text-navy"
        >
          {sort === "soon" ? "⏳ ডেডলাইন কাছে আগে" : "⏳ ডেডলাইন দূরে আগে"}
        </button>
      </div>
      {active.length === 0 ? (
        <p className="glass mt-4 rounded-[20px] p-6 text-[15px] text-muted">
          {sector === "all"
            ? "এই মুহূর্তে চলমান কোনো বিজ্ঞপ্তি পাওয়া যায়নি — নতুন বিজ্ঞপ্তি এলে এখানে দেখা যাবে।"
            : "এই ভাগে এই মুহূর্তে চলমান কোনো বিজ্ঞপ্তি নেই — \"সব\" চাপ দিলে বাকিগুলো দেখা যাবে।"}
        </p>
      ) : (
        <div className="mt-4 space-y-5">
          {active.map((j, i) => (
            <JobCard
              key={j.bookmark?.id ?? `${j.title}-${i}`}
              job={j}
              verified={verified}
            />
          ))}
        </div>
      )}

      <AdSlot place="middle" />

      <h2 className="mt-12 text-2xl font-bold text-navy">💻 রিমোট চাকরি</h2>

      <h3 className="mt-6 text-xl font-bold text-ink">
        🇧🇩 দেশি রিমোট জব ({bn(activeDeshi.length)}টি)
      </h3>
      {activeDeshi.length === 0 ? (
        <p className="glass mt-3 rounded-[20px] p-6 text-[15px] text-muted">
          এখন কোনো দেশি রিমোট জব খোলা নেই।
        </p>
      ) : (
        <div className="mt-3 space-y-5">
          {activeDeshi.map((j, i) => (
            <JobCard key={j.bookmark?.id ?? `d-${i}`} job={j} verified={verified} />
          ))}
        </div>
      )}
      <p className="mt-4 text-sm leading-relaxed text-muted">
        আরও দেশি রিমোট job পেতে <b>Bdjobs</b>-এ গিয়ে &quot;work from home&quot;
        লিখে search করো — সেখানে work-from-home filter আছে।
      </p>

      <h3 className="mt-10 text-xl font-bold text-ink">
        🌍 বিদেশি রিমোট জব ({bn(activeBideshi.length)}টি)
      </h3>
      {activeBideshi.length === 0 ? (
        <p className="glass mt-3 rounded-[20px] p-6 text-[15px] text-muted">
          এখন কোনো বিদেশি রিমোট জব খোলা নেই।
        </p>
      ) : (
        <div className="mt-3 space-y-5">
          {activeBideshi.map((j, i) => (
            <JobCard key={j.bookmark?.id ?? `b-${i}`} job={j} verified={verified} />
          ))}
        </div>
      )}

      <FaqSection
        items={[
          {
            q: "চাকরির বিজ্ঞপ্তিগুলো কোথা থেকে নেওয়া হয়?",
            a: "অফিসিয়াল বিজ্ঞপ্তি থেকে নেওয়া হয়, আর আবেদনের জন্য অফিসিয়াল লিংকই দেওয়া থাকে। আবেদনের আগে অফিসিয়াল বিজ্ঞপ্তিতে যোগ্যতা আর শর্ত মিলিয়ে নাও।",
          },
          {
            q: "তথ্য কতদিন পরপর যাচাই করা হয়?",
            a: "প্রতি সপ্তাহে সোমবার যাচাই করে হালনাগাদ করা হয়। প্রতিটা কার্ডে শেষ যাচাইয়ের তারিখ থাকে, আর ডেডলাইন পেরিয়ে গেলে কার্ড সরে যায়।",
          },
          {
            q: "সরকারি আর বেসরকারি চাকরি আলাদা করে দেখা যায় কি?",
            a: "হ্যাঁ। পেজের উপরে সব, সরকারি আর বেসরকারি — এই ফিল্টার আছে, আর ডেডলাইন কাছে আগে বা দূরে আগে অনুযায়ী সাজানোও যায়।",
          },
          {
            q: "পছন্দের চাকরি সেভ করে রাখা যায় কি?",
            a: "হ্যাঁ, কার্ডের সেভ বাটনে চাপ দিলে সেভ হয়। লগইন করা থাকলে সেভ করা আইটেম তোমার অ্যাকাউন্ট পেজেও দেখা যায়।",
          },
        ]}
      />
    </div>
  );
}
