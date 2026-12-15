import Link from "next/link";
import FeedList from "@/components/FeedList";

export default function FeedPage() {
  return (
    <div className="pb-10 pt-10">
      <Link href="/" className="text-sm font-bold text-accent">
        ← হোমে ফিরে যাও
      </Link>
      <h1 className="mt-4 text-[clamp(30px,5vw,44px)] font-bold leading-tight">
        📰 Feed
      </h1>
      <p className="mt-2 max-w-[640px] text-[17px] leading-[1.6] text-muted">
        আজকের তাজা খবর সবার আগে — AI কী করছে আর শিক্ষার্থীদের নিয়ে বিশ্বে কী
        ঘটছে, সব একসাথে। নিচে স্ক্রল করলে গতকাল, তার আগের দিন — এভাবে সব
        পুরনো খবর আসতে থাকবে।
      </p>

      <FeedList />
    </div>
  );
}
