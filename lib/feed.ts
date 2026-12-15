import { feedItems, type FeedItem } from "@/lib/feed-data";
import liveFile from "@/lib/feed-live.json";

export type { FeedItem };

type LiveFile = {
  fetchedAt?: string;
  count?: number;
  items?: FeedItem[];
};

const live = liveFile as LiveFile;
const liveItems: FeedItem[] = Array.isArray(live?.items) ? live.items : [];

function normalizeUrl(u: string): string {
  try {
    const x = new URL(u);
    x.searchParams.delete("utm_source");
    x.searchParams.delete("utm_medium");
    x.searchParams.delete("utm_campaign");
    x.hash = "";
    return x.toString();
  } catch {
    return u;
  }
}

/**
 * Archive (hand-curated, never deleted) + live RSS items, newest first, deduped by URL.
 * Live items come from scripts/fetch-rss-feeds.cjs → lib/feed-live.json
 */
export function getAllFeedItems(): FeedItem[] {
  const seen = new Set<string>();
  const out: FeedItem[] = [];

  const push = (it: FeedItem) => {
    const key = normalizeUrl(it.url);
    if (seen.has(key)) return;
    seen.add(key);
    out.push(it);
  };

  for (const it of liveItems) push(it);
  for (const it of feedItems) push(it);

  out.sort((a, b) => b.date.localeCompare(a.date));
  return out;
}

export const feedFetchedAt: string | undefined = live?.fetchedAt;
