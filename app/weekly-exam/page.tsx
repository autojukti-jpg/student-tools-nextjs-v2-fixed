"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { track } from "@/lib/track";
import {
  examThursday,
  isLiveNow,
  weekSubjects,
  PASS_PERCENT,
  PASS_POINTS,
} from "@/lib/weekly-exam";

const bn = (n: number) => n.toLocaleString("bn-BD");

interface McqQuestion {
  q: string;
  options: string[];
  answer: number;
  explanation?: string;
}
interface McqSet {
  subject: string;
  questions: McqQuestion[];
}

type ExamKind = "ssc" | "hsc";
const GROUPS = [
  { key: "common", label: "📚 সাধারণ বিষয় (সবার)" },
  { key: "science", label: "🔬 বিজ্ঞান বিভাগ" },
  { key: "arts", label: "🎨 মানবিক বিভাগ" },
  { key: "commerce", label: "💼 ব্যবসায় শিক্ষা" },
] as const;

function baseSubject(subject: string): string {
  return subject.replace(/ [১২]য় পত্র$/, "").replace(/ [১২]ম পত্র$/, "");
}

export default function WeeklyExamPage() {
  const thursday = useMemo(() => examThursday(), []);
  const subjects = useMemo(() => weekSubjects(thursday), [thursday]);
  const [live, setLive] = useState(isLiveNow());
  const [now, setNow] = useState(Date.now());
  const [exam, setExam] = useState<ExamKind | null>(null);
  const [subject, setSubject] = useState<string | null>(null);
  const [questions, setQuestions] = useState<McqQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30 * 60);
  const tracked = useRef(false);
  const weekKey = thursday.toISOString().slice(0, 10);
  const [alreadyDone, setAlreadyDone] = useState(false);

  useEffect(() => {
    setAlreadyDone(!!localStorage.getItem(`weekly-exam-${weekKey}`));
    const t = setInterval(() => {
      setNow(Date.now());
      setLive(isLiveNow());
    }, 1000);
    return () => clearInterval(t);
  }, [weekKey]);

  useEffect(() => {
    if (!subject || !exam) return;
    fetch(asset("/board-mcq.json"))
      .then((r) => r.json())
      .then((d: Record<ExamKind, McqSet[]>) => {
        const seen = new Set<string>();
        const pool: McqQuestion[] = [];
        for (const set of d[exam]) {
          if (baseSubject(set.subject) !== baseSubject(subject)) continue;
          for (const q of set.questions) {
            if (seen.has(q.q)) continue;
            seen.add(q.q);
            pool.push(q);
          }
        }
        // প্রতি সপ্তাহে সবার জন্য একই প্রশ্ন (weekKey + subject seed)
        let seed = 0;
        for (const c of weekKey + exam + subject) seed = (seed * 31 + c.charCodeAt(0)) % 2147483648;
        const rand = () => {
          seed = (seed * 1103515245 + 12345) % 2147483648;
          return seed / 2147483648;
        };
        const shuffled = [...pool];
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(rand() * (i + 1));
          [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        setQuestions(shuffled.slice(0, 25));
      })
      .catch(() => setQuestions([]));
  }, [exam, subject, weekKey]);

  const total = questions.length;
  const score = questions.reduce((a, q, i) => a + (answers[i] === q.answer ? 1 : 0), 0);
  const percent = total ? Math.round((score / total) * 100) : 0;
  const passed = percent >= PASS_PERCENT;

  const submit = () => {
    setSubmitted(true);
    localStorage.setItem(`weekly-exam-${weekKey}`, "done");
    if (!tracked.current) {
      tracked.current = true;
      void track(passed ? "weekly_exam_pass" : "weekly_exam_fail", {
        title: `সাপ্তাহিক লাইভ পরীক্ষা — ${exam?.toUpperCase()} ${subject}`,
        score,
        total,
        percent,
      });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (!subject || submitted) return;
    if (secondsLeft <= 0) {
      submit();
      return;
    }
    const t = setTimeout(() => setSecondsLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, submitted, subject]);

  const msLeft = thursday.getTime() - now;
  const countdown =
    msLeft > 0
      ? `${bn(Math.floor(msLeft / 86400000))} দিন ${bn(Math.floor((msLeft % 86400000) / 3600000))} ঘণ্টা ${bn(Math.floor((msLeft % 3600000) / 60000))} মিনিট`
      : "এখনই চলছে!";

  return (
    <div className="pb-10 pt-10">
      <Link href="/" className="text-sm font-bold text-accent">
        ← হোমে ফিরে যাও
      </Link>
      <h1 className="mt-4 text-[clamp(30px,5vw,44px)] font-bold leading-tight">
        🔴 সাপ্তাহিক লাইভ পরীক্ষা
      </h1>
      <p className="mt-2 max-w-[640px] text-[17px] leading-[1.6] text-muted">
        প্রতি <b>বৃহস্পতিবার রাত ৯টায়</b> লাইভ MCQ পরীক্ষা — SSC ও HSC দুটোই।
        পাশ করলে <b>⭐ {bn(PASS_POINTS)} পয়েন্ট</b>, ফেল করলে কোনো পয়েন্ট নয়।
        পাশের নম্বর {bn(PASS_PERCENT)}%।
      </p>

      <div className="glass mt-6 rounded-[20px] p-6">
        <p className="text-[19px] font-bold text-navy">
          {live ? "🔴 পরীক্ষা এখন লাইভ চলছে!" : `⏰ পরের পরীক্ষা: বৃহস্পতিবার রাত ৯টা (বাকি ${countdown})`}
        </p>
        <p className="mt-2 text-[15px] text-muted">
          এই সপ্তাহের বিষয় — সাধারণ: <b>{subjects.common}</b> · বিজ্ঞান:{" "}
          <b>{subjects.science}</b> · মানবিক: <b>{subjects.arts}</b> · ব্যবসায়:{" "}
          <b>{subjects.commerce}</b>
        </p>
        <p className="mt-1 text-[14px] text-muted">
          যার যে বই আছে সে সেই বিষয়েই পরীক্ষা দেবে — সব বিভাগের জন্য একই সময়ে।
        </p>
      </div>

      {alreadyDone && !submitted && (
        <div className="glass mt-6 rounded-[20px] p-6 text-[16px] text-muted">
          ✅ এই সপ্তাহের পরীক্ষা তুমি দিয়ে ফেলেছ। পরের বৃহস্পতিবার আবার এসো!
        </div>
      )}

      {!alreadyDone && !exam && (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {(["ssc", "hsc"] as ExamKind[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setExam(k)}
              className="glass rounded-[20px] p-6 text-left sm:p-8"
            >
              <h2 className="text-[26px] font-bold">{k.toUpperCase()} লাইভ পরীক্ষা</h2>
              <p className="mt-2 text-[15px] text-muted">২৫টি MCQ · ৩০ মিনিট · পাশে ⭐{bn(PASS_POINTS)}</p>
              <p className="mt-4 text-[16px] font-bold text-accent">বিষয় বেছে নাও →</p>
            </button>
          ))}
        </div>
      )}

      {!alreadyDone && exam && !subject && (
        <>
          <h2 className="mt-6 text-2xl font-bold text-navy">
            {exam.toUpperCase()} — তোমার বিভাগের বিষয় বেছে নাও
          </h2>
          {!live && (
            <p className="mt-2 text-[15px] font-bold text-red-600">
              ⚠️ পরীক্ষা শুরু হবে বৃহস্পতিবার রাত ৯টায় — এখন বিষয় দেখে রাখো, সময় হলে এসে পরীক্ষা দাও।
            </p>
          )}
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {GROUPS.map((g) => (
              <button
                key={g.key}
                type="button"
                disabled={!live}
                onClick={() => setSubject(subjects[g.key])}
                className="glass rounded-[20px] p-5 text-left disabled:opacity-60"
              >
                <span className="block text-[15px] font-bold text-accent">{g.label}</span>
                <span className="mt-1 block text-[20px] font-bold text-navy">{subjects[g.key]}</span>
                <span className="mt-1 block text-[14px] text-muted">
                  {live ? "পরীক্ষা শুরু করো →" : "বৃহস্পতিবার রাত ৯টায় খুলবে"}
                </span>
              </button>
            ))}
          </div>
        </>
      )}

      {subject && exam && (
        <div className="mt-6">
          <h2 className="text-2xl font-bold text-navy">
            🔴 {exam.toUpperCase()} {subject} — লাইভ পরীক্ষা
          </h2>
          {!submitted && (
            <div className="glass sticky top-3 z-40 mt-5 rounded-full px-5 py-2.5 text-center text-[17px] font-bold text-navy">
              ⏱ বাকি সময়: {bn(Math.floor(secondsLeft / 60))}:
              {String(secondsLeft % 60).padStart(2, "0").replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)])} মিনিট
            </div>
          )}
          {submitted && (
            <div className="glass mt-5 rounded-[20px] p-6 text-center">
              <p className="text-[28px] font-bold text-navy">
                {passed ? "🎉 পাশ করেছ!" : "😔 ফেল — পরের সপ্তাহে আবার চেষ্টা করো"}
              </p>
              <p className="mt-1 text-[18px] text-muted">
                স্কোর: {bn(score)} / {bn(total)} ({bn(percent)}%)
                {passed ? ` · ⭐ +${bn(PASS_POINTS)} পয়েন্ট যোগ হলো!` : " · কোনো পয়েন্ট পাওনি"}
              </p>
            </div>
          )}
          <div className="mt-6 space-y-5">
            {questions.map((q, i) => (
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
                        onClick={() => setAnswers((a) => ({ ...a, [i]: oi }))}
                        className={`rounded-[14px] border px-4 py-3 text-left text-[15px] font-medium ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {submitted && q.explanation && (
                  <p className="mt-3 text-[14px] leading-relaxed text-muted">💡 {q.explanation}</p>
                )}
              </div>
            ))}
          </div>
          {!submitted && total > 0 && (
            <button
              type="button"
              onClick={submit}
              className="mt-8 w-full rounded-full bg-accent px-6 py-4 text-[18px] font-bold text-white"
            >
              পরীক্ষা জমা দাও
            </button>
          )}
        </div>
      )}
    </div>
  );
}
