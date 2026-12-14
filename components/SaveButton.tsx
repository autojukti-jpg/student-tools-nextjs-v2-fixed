"use client";

import { useEffect, useState } from "react";
import { track } from "@/lib/track";

const SAVED_KEY = "st_saved_items_v1";

interface SavedItem {
  id: string;
  title?: string;
  meta?: string;
  url?: string;
  kind?: string;
}

function readSaved(): SavedItem[] {
  try {
    const arr = JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
    return Array.isArray(arr) ? arr.filter((s) => s && s.id) : [];
  } catch {
    return [];
  }
}

/**
 * 🔖 সেভ বাটন — এই ব্রাউজারে (localStorage) রাখে, আর লগইন থাকলে
 * অ্যাকাউন্টেও বেঁধে দেয় যাতে "আমার অ্যাকাউন্ট"-এ সেভ করা আইটেম দেখা যায়।
 */
export default function SaveButton({
  id,
  title,
  meta,
  url,
  kind,
}: {
  id: string;
  title: string;
  meta?: string;
  url?: string;
  kind: string;
}) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(readSaved().some((s) => s.id === id));
  }, [id]);

  const toggle = () => {
    const list = readSaved();
    if (saved) {
      try {
        localStorage.setItem(
          SAVED_KEY,
          JSON.stringify(list.filter((s) => s.id !== id)),
        );
      } catch {
        /* স্টোরেজ বন্ধ থাকলেও বাটন কাজ করবে */
      }
      setSaved(false);
      track("saved_item_remove", { id, title, kind });
    } else {
      try {
        localStorage.setItem(
          SAVED_KEY,
          JSON.stringify([{ id, title, meta, url, kind }, ...list]),
        );
      } catch {
        /* স্টোরেজ বন্ধ থাকলেও বাটন কাজ করবে */
      }
      setSaved(true);
      track("saved_item", { id, title, kind, href: url ?? "" });
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={saved}
      className={`rounded-full px-5 py-2.5 text-[15px] font-bold ${
        saved
          ? "bg-amber-100 text-amber-800"
          : "border border-navy/20 bg-white/75 text-navy"
      }`}
    >
      {saved ? "🔖 সেভ করা আছে" : "🔖 সেভ করো"}
    </button>
  );
}
