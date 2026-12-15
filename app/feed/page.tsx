import type { Metadata } from "next";
import FeedList from "@/components/FeedList";

export const metadata: Metadata = {
  title: "News Feed — Student Tools",
  description:
    "আজকের AI news আর student news একসাথে। Google Discover স্টাইলে পড়ুন, ক্লিক করলে পুরো খবর খুলবে।",
};

export default function FeedPage() {
  return (
    <div className="pb-10 pt-4 sm:pt-6">
      <FeedList />
    </div>
  );
}
