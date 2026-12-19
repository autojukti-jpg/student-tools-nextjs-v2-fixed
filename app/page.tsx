"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import LiveMeta from "@/components/LiveMeta";
import DeadlineBoard from "@/components/DeadlineBoard";
import TopChampion from "@/components/TopChampion";
import HomePopup from "@/components/HomePopup";
import HomeCarousel from "@/components/HomeCarousel";
import AdSlot from "@/components/AdSlot";
import FaqSection from "@/components/FaqSection";
import { courses, foreignScholarships, jobs } from "@/lib/site-data";
import { flatSearchResults, KIND_LABEL } from "@/components/Header";

/** Counts a stat number up when it scrolls into view (Bangla digits). */
function StatValue({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(() => target.toLocaleString("bn-BD") + suffix);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1200;
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(
            Math.round(target * eased).toLocaleString("bn-BD") + suffix
          );
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target, suffix]);
  return (
    <b ref={ref} className="block font-display text-[28px] text-navy">
      {display}
    </b>
  );
}

type Tool = {
  icon: string;
  title: string;
  desc: string;
  href: string;
};

const TOOLS: Tool[] = [
  {
    icon: "📊",
    title: "CGPA Calculator",
    desc: "SSC, HSC, ডিপ্লোমা আর BSc — BTEB Probidhan 2016 ও Regulation 2022 দুই নিয়মেই CGPA হিসাব করো।",
    href: "/cgpa-calculator",
  },
  {
    icon: "📄",
    title: "CV Maker",
    desc: "ফ্রি-তে প্রফেশনাল CV বানাও, PDF ডাউনলোড করো, আর সেই CV দিয়ে মিলে যাওয়া জব খুঁজো।",
    href: "/cv-maker",
  },
  {
    icon: "🎓",
    title: "Result Checker",
    desc: "Diploma, SSC, HSC আর BSc রেজাল্ট — রোল দিয়ে দেখো, PDF ডাউনলোড করো।",
    href: "/result",
  },
  {
    icon: "💼",
    title: "Job Circular",
    desc: "চলমান সরকারি-বেসরকারি চাকরির বিজ্ঞপ্তি আর রিমোট জব — ডেডলাইন আর অফিসিয়াল লিংকসহ।",
    href: "/jobs",
  },
  {
    icon: "🌍",
    title: "Scholarship",
    desc: "দেশি উপবৃত্তি আর বিদেশি স্কলারশিপ — যোগ্যতা আর ডেডলাইন অফিসিয়াল সাইট থেকে যাচাই করা।",
    href: "/scholarships",
  },
  {
    icon: "📝",
    title: "Job Exam Prep",
    desc: "৩৬০টি MCQ, ১২টি লেভেল, ৩০ মিনিটের টাইমার — BCS ও ব্যাংক মডেল টেস্টসহ।",
    href: "/job-exam",
  },
  {
    icon: "🎯",
    title: "SSC/HSC MCQ Exam Test",
    desc: "SSC/HSC MCQ প্রশ্ন — বিষয়, বোর্ড/মডেল টেস্ট আর সাল বেছে সরাসরি পরীক্ষা দাও।",
    href: "/ssc-hsc-mcq",
  },
  {
    icon: "🗓️",
    title: "Routine Maker",
    desc: "নিজের পড়ার রুটিন বানাও, PDF ডাউনলোড করো — সম্পূর্ণ ফ্রি।",
    href: "/routine",
  },
  {
    icon: "📚",
    title: "Free Courses",
    desc: "১৪টি যাচাই করা ফ্রি কোর্স আর ২৩টি NCTB বই — পড়ো আর ডাউনলোড করো।",
    href: "/courses",
  },
  {
    icon: "🏛️",
    title: "ভর্তি তথ্য",
    desc: "বিশ্ববিদ্যালয় ভর্তির তথ্য আর GPA যোগ্যতা যাচাই — ২০২৫-২৬ সালের আসল নিয়ম অনুযায়ী।",
    href: "/admission",
  },
];

// সংখ্যাগুলো আসল তথ্য থেকে গোনা — হাতে লেখা নয়।
const STATS = [
  { target: jobs.filter((j) => !j.portalTag && (!j.deadline || new Date(j.deadline).getTime() > Date.now())).length, suffix: "", label: "চাকরির বিজ্ঞপ্তি" },
  { target: foreignScholarships.length, suffix: "", label: "বিদেশি স্কলারশিপ" },
  { target: 360, suffix: "", label: "MCQ প্রশ্ন" },
  { target: courses.length, suffix: "", label: "ফ্রি কোর্স" },
];

const WHY = [
  {
    title: "✓ যাচাইকৃত তথ্য",
    desc: "প্রতিটি তথ্য অফিসিয়াল উৎস (BTEB, BPSC, বাংলাদেশ ব্যাংক) থেকে যাচাই করা। ভুল তথ্য কখনো না।",
  },
  {
    title: "🔄 প্রতি সপ্তাহে আপডেট",
    desc: "নতুন চাকরি আর স্কলারশিপ প্রতি সোমবার যাচাই করে আপডেট করা হয় — ডেডলাইন মিস হবে না।",
  },
  {
    title: "🆓 সম্পূর্ণ ফ্রি",
    desc: "সব বেসিক টুল সবার জন্য ফ্রি। কোনো লুকানো চার্জ নেই।",
  },
];

export default function Home() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [suggestOpen, setSuggestOpen] = useState(false);
  const suggestions = useMemo(
    () => (query.trim() ? flatSearchResults(query.trim(), 8) : []),
    [query]
  );
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOOLS;
    return TOOLS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      {/* Hero */}
      <div className="grid items-center gap-8 pb-4 pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:pt-14">
        <div className="min-w-0 text-center lg:text-left">
          <h1 className="animate-hero font-display text-[clamp(38px,11vw,96px)] font-extrabold leading-[1.02] tracking-[-0.02em]">
            Student
            <br />
            Tools<span className="text-accent">.</span>
          </h1>
          <p className="animate-hero-delay-1 mx-auto mt-4 max-w-[540px] text-[clamp(17px,2.2vw,20px)] leading-[1.6] text-muted lg:mx-0">
            শিক্ষার্থীদের সব প্রয়োজনীয় টুল এক জায়গায় — চাকরি, স্কলারশিপ,
            রেজাল্ট, CGPA, CV আর পরীক্ষার প্রস্তুতি। সম্পূর্ণ ফ্রি।
          </p>

          <div className="relative mx-auto w-full min-w-0 max-w-[540px] lg:mx-0">
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              const q = query.trim();
              if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
            }}
            className="animate-hero-delay-2 mt-6 flex items-center rounded-full border border-white/90 bg-white/85 py-1.5 pl-5 pr-1.5 shadow-[0_12px_32px_rgba(23,59,112,0.12)] backdrop-blur-md focus-within:ring-2 focus-within:ring-accent/40 lg:mx-0"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setSuggestOpen(true); }}
              onFocus={() => { if (query.trim()) setSuggestOpen(true); }}
              placeholder="চাকরি, CGPA, CV…"
              aria-label="টুল খুঁজুন"
              className="min-w-0 flex-1 bg-transparent font-bangla text-base text-ink outline-none focus:outline-none focus-visible:outline-none placeholder:text-[#6b7499]"
            />
            <button type="submit" className="rounded-full bg-accent px-6 py-3 text-[15.5px] font-bold text-white">
              খুঁজো
            </button>
          </form>
          {suggestOpen && query.trim() && (
            <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-[24px] border border-white/80 bg-white/95 text-left shadow-[0_18px_44px_rgba(23,59,112,0.16)] backdrop-blur">
              {suggestions.length === 0 ? (
                <p className="px-4 py-3 text-[14.5px] text-muted">
                  “{query.trim()}” দিয়ে কিছু পাওয়া যায়নি
                </p>
              ) : (
                <ul>
                  {suggestions.map((hit, i) => (
                    <li key={`${hit.kind}-${hit.href}-${i}`}>
                      <button
                        type="button"
                        onClick={() => {
                          setSuggestOpen(false);
                          if (hit.external) window.open(hit.href, "_blank", "noopener,noreferrer");
                          else router.push(hit.href);
                        }}
                        className="flex w-full items-start gap-2.5 px-4 py-3 text-left hover:bg-accent/10"
                      >
                        <span className="mt-0.5 shrink-0 rounded-full bg-accent/10 px-2.5 py-0.5 text-[12px] font-bold text-accent">
                          {KIND_LABEL[hit.kind]}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-[15px] font-bold text-ink">{hit.title}</span>
                          <span className="block truncate text-[13px] text-muted">{hit.meta}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
          </div>

          <div className="animate-hero-delay-3 mt-5 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#tools" className="inline-block rounded-full bg-navy px-6 py-3 text-[15.5px] font-bold text-white">
              সব টুল দেখো
            </a>
            <Link href="/cgpa-calculator" className="inline-block rounded-full border border-navy/20 bg-white/75 px-6 py-3 text-[15.5px] font-bold text-navy">
              CGPA হিসাব করো
            </Link>
          </div>
        </div>
        <DeadlineBoard />
      </div>

      <HomeCarousel />

      <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} data-reveal className="rounded-[18px] border border-white/85 bg-white/65 px-3 py-4 text-center">
            <StatValue target={s.target} suffix={s.suffix} />
            <span className="text-sm text-muted">{s.label}</span>
          </div>
        ))}
      </div>
      <HomePopup />
      <TopChampion />
      <LiveMeta />
      <AdSlot place="middle" />

      {/* Tools grid */}
      <section id="tools" className="scroll-mt-28 pb-2.5 pt-8">
        <h2 className="text-center text-[clamp(28px,4.5vw,40px)] font-bold">
          সব টুল
        </h2>
        <p className="mb-[30px] text-center text-[17px] text-muted">
          শিক্ষার্থীদের সবচেয়ে কাজের টুলগুলো — এক ক্লিকে ব্যবহার করো
        </p>
        {filtered.length === 0 ? (
          <p className="py-10 text-center text-muted">
            “{query}” দিয়ে কোনো টুল পাওয়া যায়নি — অন্য কিছু লিখে দেখো।
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-[18px] lg:grid-cols-3">
            {filtered.map((tool) => (
              <Link key={tool.title} href={tool.href} className="glass group flex flex-col rounded-[20px] p-4 sm:p-6">
                <span aria-hidden="true" className="mb-3 flex h-[46px] w-[46px] items-center justify-center rounded-[14px] bg-[#e7edff] text-[23px] transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6">
                  {tool.icon}
                </span>
                <h3 className="mb-1.5 text-[16px] font-bold leading-snug sm:text-lg">{tool.title}</h3>
                <p className="hidden text-sm leading-[1.55] text-muted sm:block">{tool.desc}</p>
                <span className="mt-auto pt-2 text-sm font-bold text-accent">ব্যবহার করো</span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Why */}
      <section className="pb-2.5 pt-11">
        <h2 className="text-center text-[clamp(28px,4.5vw,40px)] font-bold">
          কেন Student Tools?
        </h2>
        <p className="mb-[30px] text-center text-[17px] text-muted">
          শুধু সুন্দর না — তথ্যও সঠিক
        </p>
        <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
          {WHY.map((w) => (
            <div key={w.title} className="glass rounded-[20px] p-6">
              <h3 className="mb-1.5 text-lg font-bold">{w.title}</h3>
              <p className="text-sm leading-[1.55] text-muted">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <FaqSection
        items={[
          {
            q: "Student Tools কি সম্পূর্ণ ফ্রি?",
            a: "হ্যাঁ। চাকরির বিজ্ঞপ্তি, স্কলারশিপ, রেজাল্ট চেকার, CGPA ক্যালকুলেটর, CV Maker আর MCQ পরীক্ষা — সব টুলই ফ্রি ব্যবহার করা যায়।",
          },
          {
            q: "এখানে কী কী পাওয়া যায়?",
            a: "চলমান চাকরির বিজ্ঞপ্তি ও রিমোট জব, দেশি-বিদেশি স্কলারশিপ, SSC/HSC MCQ পরীক্ষা, BCS ও ব্যাংকের আগের বছরের প্রশ্ন, ডিপ্লোমা/SSC/HSC/BSc রেজাল্ট, CGPA ক্যালকুলেটর, CV Maker, ভর্তি তথ্য, ফ্রি কোর্স আর NCTB বই।",
          },
          {
            q: "চাকরি আর স্কলারশিপের তথ্য কতদিন পরপর হালনাগাদ হয়?",
            a: "প্রতি সপ্তাহে সোমবার যাচাই করে হালনাগাদ করা হয়। প্রতিটা কার্ডে শেষ যাচাইয়ের তারিখ থাকে, আর ডেডলাইন পেরিয়ে গেলে কার্ড সরে যায়।",
          },
          {
            q: "অ্যাকাউন্ট খুলতে হবে কি?",
            a: "বেশিরভাগ টুল অ্যাকাউন্ট ছাড়াই ব্যবহার করা যায়। লগইন করলে জব/স্কলারশিপ সেভ করা, নিজের CV আর পরীক্ষার ফলাফল অ্যাকাউন্টে দেখা যায়।",
          },
        ]}
      />
    </>
  );
}
