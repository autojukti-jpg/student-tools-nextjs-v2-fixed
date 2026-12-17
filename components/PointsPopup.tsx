"use client";

// Beautiful English points popup — shown whenever the user earns rating
// points (exam, CV, course, save, result check, daily login...).
// lib/track.ts fires a "st-points" window event after saving the activity.

import { useEffect, useRef, useState } from "react";

interface Popup {
  id: number;
  points: number;
  title: string;
  message: string;
}

const MESSAGES: Record<string, { title: string; message: string }> = {
  exam_score: { title: "Exam Completed!", message: "Great job! Your score earned you points." },
  exam_submit: { title: "Exam Completed!", message: "Great job! Your score earned you points." },
  cv_created: { title: "CV Created!", message: "Your CV is ready. Keep climbing the leaderboard!" },
  cv_submit: { title: "CV Submitted!", message: "Well done! Keep climbing the leaderboard!" },
  course_progress: { title: "Course Completed!", message: "Amazing work! One step closer to the top." },
  result_check: { title: "Result Checked!", message: "You earned points for checking your result." },
  download: { title: "Download Complete!", message: "You earned points for this download." },
  saved_item: { title: "Saved!", message: "Nice pick! Points added to your account." },
  bookmark_add: { title: "Saved!", message: "Nice pick! Points added to your account." },
  login: { title: "Welcome Back!", message: "Daily login bonus added to your account." },
  deadline_reminder_signup: { title: "Reminder Set!", message: "We will remind you before the deadline." },
  feedback_submit: { title: "Thank You!", message: "Your feedback earned you points." },
};

export default function PointsPopup() {
  const [popups, setPopups] = useState<Popup[]>([]);
  const nextId = useRef(1);

  useEffect(() => {
    function onPoints(e: Event) {
      const d = (e as CustomEvent<{ action: string; points: number }>).detail;
      if (!d || !d.points || d.points <= 0) return;
      const m = MESSAGES[d.action] || {
        title: "Points Earned!",
        message: "Keep going — every action counts!",
      };
      const id = nextId.current++;
      setPopups((prev) => [...prev.slice(-2), { id, points: d.points, ...m }]);
      window.setTimeout(() => {
        setPopups((prev) => prev.filter((p) => p.id !== id));
      }, 4200);
    }
    window.addEventListener("st-points", onPoints);
    return () => window.removeEventListener("st-points", onPoints);
  }, []);

  if (popups.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-4 z-[9999] flex flex-col items-center gap-2 px-4"
    >
      <style>{`
        @keyframes st-pop-in {
          0% { opacity: 0; transform: translateY(-24px) scale(.85); }
          55% { opacity: 1; transform: translateY(4px) scale(1.04); }
          75% { transform: translateY(0) scale(.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes st-star-spin {
          0% { transform: rotate(-18deg) scale(.6); }
          60% { transform: rotate(14deg) scale(1.25); }
          100% { transform: rotate(0deg) scale(1); }
        }
        @keyframes st-sparkle {
          0% { opacity: 0; transform: translateY(6px) scale(.4); }
          40% { opacity: 1; }
          100% { opacity: 0; transform: translateY(-18px) scale(1.1); }
        }
        .st-points-card { animation: st-pop-in .55s cubic-bezier(.2,1.4,.4,1) both; }
        .st-points-star { animation: st-star-spin .7s ease-out both; }
        .st-sparkle { animation: st-sparkle 1.4s ease-out both; }
      `}</style>
      {popups.map((p) => (
        <div
          key={p.id}
          className="st-points-card relative w-full max-w-[380px] overflow-hidden rounded-[22px] px-5 py-4 text-white shadow-2xl"
          style={{
            background:
              "linear-gradient(135deg,#321080 0%,#6418C8 45%,#238BFF 100%)",
            boxShadow: "0 18px 45px rgba(50,16,128,.45)",
            fontFamily: "Inter, Hind Siliguri, sans-serif",
          }}
        >
          <span aria-hidden className="st-sparkle absolute left-6 top-2 text-[14px]">✨</span>
          <span aria-hidden className="st-sparkle absolute right-8 top-3 text-[12px]" style={{ animationDelay: ".25s" }}>✨</span>
          <span aria-hidden className="st-sparkle absolute bottom-2 left-16 text-[11px]" style={{ animationDelay: ".5s" }}>⭐</span>
          <div className="flex items-center gap-4">
            <span
              aria-hidden
              className="st-points-star flex h-14 w-14 flex-none items-center justify-center rounded-full text-[30px]"
              style={{
                background: "linear-gradient(145deg,#FFD66B,#FF9B42)",
                boxShadow: "0 8px 20px rgba(255,155,66,.55), inset 0 2px 6px rgba(255,255,255,.7)",
              }}
            >
              ⭐
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[19px] font-extrabold leading-tight tracking-tight">
                {p.title}
              </div>
              <div className="mt-0.5 text-[13.5px] leading-snug text-white/85">
                {p.message}
              </div>
            </div>
            <div className="flex-none text-center">
              <div
                className="rounded-full px-3.5 py-1.5 text-[19px] font-extrabold"
                style={{
                  background: "rgba(255,255,255,.18)",
                  border: "1.5px solid rgba(255,255,255,.45)",
                  backdropFilter: "blur(6px)",
                }}
              >
                +{p.points}
              </div>
              <div className="mt-1 text-[11px] font-bold uppercase tracking-[.14em] text-white/80">
                Points
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
