"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { track } from "@/lib/track";

const bn = (n: number) => n.toLocaleString("bn-BD");
const bnYear = (y: number) =>
  String(y).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);

interface McqQuestion {
  q: string;
  options: string[];
  answer: number;
  explanation?: string;
}
interface McqSet {
  title?: string;
  subject: string;
  subjectEn?: string;
  year: number;
  board: string;
  questions: McqQuestion[];
}
interface BoardMcq {
  ssc: McqSet[];
  hsc: McqSet[];
}

type ExamKind = "ssc" | "hsc";
type SourceKind = "board" | "model";


// মডেল টেস্ট: স্কুলের প্রশ্ন নয় — বইয়ের কঠিন প্রশ্ন (উদ্দীপক, হিসাবভিত্তিক,
// লম্বা প্রশ্ন) বেছে সাজানো। SSC ২৫টি + HSC ২৫টি = মোট ৫০টি মডেল টেস্ট।
const MODEL_COUNT: Record<ExamKind, Record<string, number>> = {
  ssc: {
    "পদার্থবিজ্ঞান": 3, "রসায়ন": 3, "জীববিজ্ঞান": 3, "গণিত": 3,
    "উচ্চতর গণিত": 2, "ICT": 3, "বাংলা": 2, "ইংরেজি": 1,
    "বাংলাদেশ ও বিশ্বপরিচয়": 3, "ইসলাম ও নৈতিক শিক্ষা": 2,
  },
  hsc: {
    "পদার্থবিজ্ঞান": 3, "রসায়ন": 3, "জীববিজ্ঞান": 2, "উচ্চতর গণিত": 3,
    "ICT": 4, "বাংলা": 2, "ইংরেজি": 1, "হিসাববিজ্ঞান": 3,
    "অর্থনীতি": 2, "পৌরনীতি ও সুশাসন": 2,
  },
};
function baseSubject(subject: string): string {
  return subject.replace(/ [১২]য় পত্র$/, "").replace(/ [১২]ম পত্র$/, "");
}
function hardScore(q: McqQuestion): number {
  let score = q.q.length;
  if (q.q.includes("উদ্দীপক")) score += 220;
  score += (q.q.match(/[0-9০-৯]/g) || []).length * 9;
  if (/কোনটি সঠিক|নিচের কোন|i, ii|১, ২|সঠিক উত্তর/.test(q.q)) score += 90;
  score += Math.min(120, (q.explanation || "").length);
  return score;
}
function makeModelTests(exam: ExamKind, subject: string, sets: McqSet[]): McqSet[] {
  const base = baseSubject(subject);
  const count = MODEL_COUNT[exam][base] || 2;
  const seen = new Set<string>();
  const pool: McqQuestion[] = [];
  for (const set of sets) {
    if (baseSubject(set.subject) !== base) continue;
    for (const q of set.questions) {
      if (seen.has(q.q)) continue;
      seen.add(q.q);
      pool.push(q);
    }
  }
  pool.sort((a, b) => hardScore(b) - hardScore(a));
  const target = Math.min(25, pool.length);
  return Array.from({ length: count }, (_, mi) => {
    const picked: McqQuestion[] = [];
    const used = new Set<number>();
    let idx = pool.length ? (mi * 7) % pool.length : 0;
    while (picked.length < target && used.size < pool.length) {
      if (!used.has(idx)) { used.add(idx); picked.push(pool[idx]); }
      idx = (idx + 3) % pool.length;
    }
    return {
      title: `মডেল টেস্ট ${bn(mi + 1)} (কঠিন)`,
      subject: base,
      year: 2026,
      board: `মডেল টেস্ট ${bn(mi + 1)}`,
      questions: picked,
    };
  });
}

export default function SscHscMcqPage() {
  const [data, setData] = useState<BoardMcq | null>(null);
  const [exam, setExam] = useState<ExamKind | null>(null);
  const [subject, setSubject] = useState<string | null>(null);
  const [source, setSource] = useState<SourceKind | null>(null);
  const [chosen, setChosen] = useState<McqSet | null>(null);
  const [board, setBoard] = useState<string | null>(null);

  useEffect(() => {
    fetch(asset("/board-mcq.json"))
      .then((r) => r.json())
      .then((d: BoardMcq) => setData(d))
      .catch(() => setData({ ssc: [], hsc: [] }));
  }, []);

  const sets = useMemo(
    () => (data && exam ? data[exam] : []),
    [data, exam]
  );
  const subjects = useMemo(
    () => Array.from(new Set(sets.map((s) => s.subject))),
    [sets]
  );
  const subjectSets = useMemo(
    () => sets.filter((s) => s.subject === subject),
    [sets, subject]
  );
  const modelSets = useMemo(
    () => (exam && subject ? makeModelTests(exam, subject, sets) : []),
    [exam, subject, sets]
  );

  const back = () => {
    if (chosen) setChosen(null);
    else if (board) setBoard(null);
    else if (source) setSource(null);
    else if (subject) setSubject(null);
    else if (exam) setExam(null);
  };

  return (
    <div className="pb-10 pt-10">
      <Link href="/" className="text-sm font-bold text-accent">
        ← হোমে ফিরে যাও
      </Link>
      <h1 className="mt-4 text-[clamp(30px,5vw,44px)] font-bold leading-tight">
        SSC/HSC MCQ Exam Test
      </h1>
      <p className="mt-2 max-w-[640px] text-[17px] leading-[1.6] text-muted">
        SSC/HSC MCQ প্রশ্নে পরীক্ষা দাও — বিষয় বেছে নাও, তারপর বোর্ডের সেট
        অথবা বইয়ের কঠিন প্রশ্নের মডেল টেস্ট (SSC ২৫টি + HSC ২৫টি = ৫০টি)।
      </p>

      {exam && (
        <button
          type="button"
          onClick={back}
          className="mt-6 rounded-full bg-white/70 px-5 py-2.5 text-[15px] font-bold text-navy shadow-sm"
        >
          ← পেছনে যাও
        </button>
      )}

      {!exam && (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {(
            [
              { k: "ssc" as const, name: "SSC MCQ", desc: "মাধ্যমিকের সব বিষয়ের MCQ প্রশ্ন" },
              { k: "hsc" as const, name: "HSC MCQ", desc: "উচ্চমাধ্যমিকের সব বিষয়ের MCQ প্রশ্ন" },
            ]
          ).map((e) => (
            <button
              key={e.k}
              type="button"
              onClick={() => setExam(e.k)}
              className="glass rounded-[20px] p-6 text-left sm:p-8"
            >
              <h2 className="text-[26px] font-bold">{e.name}</h2>
              <p className="mt-2 text-[15px] text-muted">{e.desc}</p>
              <p className="mt-4 text-[16px] font-bold text-accent">
                বিষয় বেছে নাও →
              </p>
            </button>
          ))}
        </div>
      )}

      {exam && !subject && (
        <>
          <h2 className="mt-6 text-2xl font-bold text-navy">
            {exam === "ssc" ? "SSC" : "HSC"} — কোন বইয়ের MCQ দেবে?
          </h2>
          {!data ? (
            <p className="mt-4 text-muted">প্রশ্ন লোড হচ্ছে…</p>
          ) : (
            <div className="mt-5 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {subjects.map((s) => {
                const count = sets
                  .filter((x) => x.subject === s)
                  .reduce((a, x) => a + x.questions.length, 0);
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSubject(s)}
                    className="glass rounded-[20px] p-5 text-left"
                  >
                    <span className="block text-[19px] font-bold text-navy">
                      {s}
                    </span>
                    <span className="mt-1 block text-[14px] text-muted">
                      {bn(count)}টি প্রশ্ন
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}

      {exam && subject && !source && (
        <>
          <h2 className="mt-6 text-2xl font-bold text-navy">
            {subject} — বোর্ডের সেট নাকি মডেল টেস্ট?
          </h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <button
              type="button"
              onClick={() => setSource("board")}
              className="glass rounded-[20px] p-6 text-left sm:p-8"
            >
              <h3 className="text-[24px] font-bold">বোর্ডের প্রশ্ন</h3>
              <p className="mt-2 text-[15px] text-muted">
                কোন বোর্ড, কোন সাল — বেছে নিয়ে পরীক্ষা দাও।
              </p>
              <p className="mt-4 text-[16px] font-bold text-accent">
                বোর্ড বেছে নাও →
              </p>
            </button>
            <button
              type="button"
              onClick={() => setSource("model")}
              className="glass rounded-[20px] p-6 text-left sm:p-8"
            >
              <h3 className="text-[24px] font-bold">🔥 মডেল টেস্ট (কঠিন)</h3>
              <p className="mt-2 text-[15px] text-muted">
                স্কুলের প্রশ্ন নয় — বইয়ের কঠিন প্রশ্ন (উদ্দীপক আর
                হিসাবভিত্তিক) বেছে সাজানো মডেল টেস্ট।
              </p>
              <p className="mt-4 text-[16px] font-bold text-accent">
                মডেল টেস্ট বেছে নাও →
              </p>
            </button>
          </div>
        </>
      )}

      {exam && subject && source === "model" && !chosen && (
        <>
          <h2 className="mt-6 text-2xl font-bold text-navy">
            {subject} — 🔥 মডেল টেস্ট (কঠিন)
          </h2>
          <p className="mt-1 text-[15px] text-muted">
            বইয়ের কঠিন প্রশ্ন থেকে সাজানো — প্রতিটা মডেল টেস্টে আলাদা
            প্রশ্ন, ৩০ মিনিট সময়।
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {modelSets.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setChosen(s)}
                className="glass rounded-[20px] p-5 text-left"
              >
                <span className="block text-[19px] font-bold text-navy">
                  🔥 {s.title}
                </span>
                <span className="mt-1 block text-[14px] text-muted">
                  {exam === "ssc" ? "SSC" : "HSC"} {s.subject} ·{" "}
                  {bn(s.questions.length)}টি কঠিন প্রশ্ন · ৩০ মিনিট
                </span>
                <span className="mt-3 block text-[15px] font-bold text-accent">
                  পরীক্ষা শুরু করো →
                </span>
              </button>
            ))}
          </div>
        </>
      )}

      {exam && subject && source === "board" && !board && !chosen && (
        <>
          <h2 className="mt-6 text-2xl font-bold text-navy">
            {subject} — কোন বোর্ডের প্রশ্ন?
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {Array.from(new Set(subjectSets.map((s) => s.board))).map(
              (b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBoard(b)}
                  className="glass rounded-[20px] p-5 text-left"
                >
                  <span className="block text-[19px] font-bold text-navy">
                    {b}
                  </span>
                  <span className="mt-1 block text-[14px] text-muted">
                    {subjectSets
                      .filter((s) => s.board === b)
                      .map((s) => bnYear(s.year))
                      .join(", ")}{" "}
                    সালের প্রশ্ন
                  </span>
                </button>
              )
            )}
          </div>
        </>
      )}

      {exam && subject && source === "board" && board && !chosen && (
        <>
          <h2 className="mt-6 text-2xl font-bold text-navy">
            {board} — কোন সালের প্রশ্নে পরীক্ষা দেবে?
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {subjectSets
              .filter((s) => s.board === board)
              .sort((a, b) => b.year - a.year)
              .map((s, i) => (
                <button
                  key={`${s.board}-${s.year}-${i}`}
                  type="button"
                  onClick={() => setChosen(s)}
                  className="glass rounded-[20px] p-5 text-left"
                >
                  <span className="block text-[19px] font-bold text-navy">
                    {s.board} {bnYear(s.year)}
                  </span>
                  <span className="mt-1 block text-[14px] text-muted">
                    {exam === "ssc" ? "SSC" : "HSC"} {subject} ·{" "}
                    {bn(s.questions.length)}টি প্রশ্ন · ৩০ মিনিট
                  </span>
                  <span className="mt-3 block text-[15px] font-bold text-accent">
                    পরীক্ষা শুরু করো →
                  </span>
                </button>
              ))}
          </div>
        </>
      )}

      {chosen && exam && (
        <McqRunner
          key={`${chosen.board}-${chosen.year}-${chosen.subject}`}
          set={chosen}
          exam={exam}
        />
      )}
    </div>
  );
}

function McqRunner({ set, exam }: { set: McqSet; exam: ExamKind }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30 * 60);
  const tracked = useRef(false);
  const total = set.questions.length;
  const score = set.questions.reduce(
    (a, q, i) => a + (answers[i] === q.answer ? 1 : 0),
    0
  );

  useEffect(() => {
    if (submitted) return;
    if (secondsLeft <= 0) {
      submit();
      return;
    }
    const t = setTimeout(() => setSecondsLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, submitted]);

  const submit = () => {
    setSubmitted(true);
    if (!tracked.current) {
      tracked.current = true;
      void track("exam_score", {
        title: `${exam.toUpperCase()} ${set.subject} — ${set.title || `${set.board} ${set.year}`}`,
        score,
        total,
        percent: total ? Math.round((score / total) * 100) : 0,
      });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mt-6">
      <h2 className="text-2xl font-bold text-navy">
        {exam === "ssc" ? "SSC" : "HSC"} {set.subject} —{" "}
        {set.title || `${set.board} ${bn(set.year)}`}
      </h2>
      <p className="mt-1 text-[15px] text-muted">
        আসল পরীক্ষার মতোই — {bn(total)}টি প্রশ্ন, সময় ৩০
        মিনিট। সময় শেষ হলে নিজে নিজেই জমা হয়ে যাবে।
      </p>
      {!submitted && (
        <div className="glass sticky top-3 z-40 mt-5 rounded-full px-5 py-2.5 text-center text-[17px] font-bold text-navy">
          ⏱ বাকি সময়: {bn(Math.floor(secondsLeft / 60))}:
          {String(secondsLeft % 60).padStart(2, "0").replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)])} মিনিট
        </div>
      )}
      {submitted && (
        <div className="glass mt-5 rounded-[20px] p-6 text-center">
          <p className="text-[28px] font-bold text-navy">
            তোমার স্কোর: {bn(score)} / {bn(total)}
          </p>
          <p className="mt-1 text-[16px] text-muted">
            {bn(total ? Math.round((score / total) * 100) : 0)}% সঠিক
          </p>
        </div>
      )}
      <div className="mt-6 space-y-5">
        {set.questions.map((q, i) => (
          <div key={i} className="glass rounded-[20px] p-5 sm:p-6">
            <p className="text-[16.5px] font-bold leading-relaxed text-ink">
              {bn(i + 1)}. {q.q}
            </p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {q.options.map((opt, oi) => {
                const picked = answers[i] === oi;
                const correct = q.answer === oi;
                const cls = submitted
                  ? correct
                    ? "border-green-600 bg-green-50 text-green-900"
                    : picked
                      ? "border-red-500 bg-red-50 text-red-900"
                      : "border-white/70 bg-white/60 text-ink"
                  : picked
                    ? "border-accent bg-accent/10 text-navy"
                    : "border-white/70 bg-white/60 text-ink hover:bg-accent/10";
                return (
                  <button
                    key={oi}
                    type="button"
                    disabled={submitted}
                    onClick={() =>
                      setAnswers((a) => ({ ...a, [i]: oi }))
                    }
                    className={`rounded-[14px] border px-4 py-3 text-left text-[15px] font-medium ${cls}`}
                  >
                    {["ক", "খ", "গ", "ঘ"][oi]}. {opt}
                    {submitted && correct ? " ✓" : ""}
                    {submitted && picked && !correct ? " ✕" : ""}
                  </button>
                );
              })}
            </div>
            {submitted && q.explanation && (
              <p className="mt-3 text-[14px] leading-relaxed text-muted">
                ব্যাখ্যা: {q.explanation}
              </p>
            )}
          </div>
        ))}
      </div>
      {!submitted && (
        <button
          type="button"
          onClick={submit}
          className="mt-6 rounded-full bg-navy px-8 py-3.5 text-[16px] font-bold text-white"
        >
          জমা দাও ({bn(Object.keys(answers).length)}/{bn(total)} উত্তর
          দিয়েছ)
        </button>
      )}
    </div>
  );
}
