import { supabase } from "@/lib/supabase";
import { pointsForActivity } from "@/lib/points";

/**
 * ইউজারের কাজ অ্যাকাউন্টের সাথে বেঁধে রাখা — user_activity টেবিলে insert।
 * লগইন থাকলেই user_id + email সহ সেভ হয়, যাতে "আমার অ্যাকাউন্ট" পেজে
 * ইউজার নিজের সব ডাটা দেখতে পারে। লগইন না থাকলে কিছুই হয় না।
 * কখনো throw করে না, UI আটকায় না — ব্যর্থ হলে চুপচাপ বাদ।
 * রোল/রেজিস্ট্রেশন নম্বরের মতো গোপন তথ্য এখানে কখনো পাঠানো যাবে না।
 */
export function track(action: string, detail: Record<string, unknown> = {}): void {
  try {
    void (async () => {
      try {
        const { data } = await supabase.auth.getSession();
        const user = data.session?.user;
        if (!user) return; // লগইন ছাড়া অ্যাকাউন্টে বাঁধা যায় না
        const points = pointsForActivity(action, detail);
        const { error } = await supabase.from("user_activity").insert({
          user_id: user.id,
          email: user.email ?? null,
          action,
          detail: { ...detail, points },
        });
        if (!error && points > 0 && typeof window !== "undefined") {
          window.dispatchEvent(
            new CustomEvent("st-points", { detail: { action, points } }),
          );
        }
      } catch {
        /* সেভ না হলেও মূল কাজ চলবে */
      }
    })();
  } catch {
    /* কখনোই UI আটকাবে না */
  }
}
