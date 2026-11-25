import { list, get } from "@vercel/blob";

/**
 * READ-ONLY access to the blog posts published from the former admin
 * dashboard, which still live in the site's private Vercel Blob store.
 *
 * The admin console, the weekly draft cron and every write path were removed
 * on 2026-11-25. What stays is exactly what the PUBLIC blog reads at request
 * time: the published records and the hidden-slugs list. getAllPosts merges
 * them with the code posts in content/blog.ts. Nothing on the site writes to
 * these keys any more.
 */

/**
 * Approved posts, served by the PUBLIC blog at request time.
 *
 * Publishing used to mean "paste into content/blog.ts and deploy", because
 * posts are code. That is still true for cornerstone posts — but this project
 * deploys from the CLI, not from git, so a publish button could not trigger a
 * build. Instead the blog merges these records with the code posts at render
 * time: approving a draft moves it here and the site updates on the next
 * request, no deploy involved.
 */
const PUBLISHED = "blog-drafts/published/";

export interface DraftContent {
  title: string;
  description: string;
  excerpt: string;
  body: { t: "p" | "h2" | "ul" | "ol" | "note"; text?: string; items?: string[] }[];
}

/**
 * Reads go through the SDK's authenticated `get`, not `fetch(blob.url)` — a
 * private blob's URL is not publicly fetchable, and routing reads through the
 * token is the point of making them private.
 */
async function readAll<T>(prefix: string): Promise<T[]> {
  const { blobs } = await list({ prefix });
  // Cast because Promise.all widens T to Awaited<T>, which the compiler cannot
  // prove equals T for an unconstrained generic. The runtime shape is a
  // parsed JSON object either way.
  const out = (await Promise.all(
    blobs.map(async (b) => {
      const result = await get(b.pathname, { access: "private" });
      /**
       * Only a genuinely-missing blob is skipped — one that vanished between
       * list and get must not blank the whole queue.
       *
       * Anything else THROWS. This used to swallow every non-200, which meant
       * a systemic read failure (bad token, wrong store, permissions) rendered
       * as a cheerful empty queue rather than an error. A silent empty list is
       * the worst possible output for a page whose entire job is to tell you
       * whether something is waiting.
       */
      // A null result is the SDK's "not found" — the vanished-between-list-
      // and-get case, which is the only one safe to skip.
      if (!result) return null;
      if (result.statusCode !== 200 || !result.stream) {
        throw new Error(`blob read failed for ${b.pathname} (status ${result.statusCode ?? "none"})`);
      }
      return (await new Response(result.stream).json()) as T;
    }),
  )) as (T | null)[];
  return out.filter((x): x is T => x !== null);
}

/** The exact shape content/blog.ts posts have — frozen at publish time. */
export interface PublishedPost {
  slug: string;
  date: string;
  tags: { ar: string[]; en: string[] };
  ar: DraftContent;
  en: DraftContent;
  cover?: string;
}

/**
 * Slugs the public site must not serve, whatever their source.
 *
 * One list covering BOTH code and dashboard posts, because hiding a code post
 * cannot touch the code: the bundle is immutable until the next CLI deploy.
 * getAllPosts filters against this, so a hidden post drops out of the index,
 * feeds, sitemap and homepage at once, and its URL 404s.
 */
const HIDDEN = "blog-drafts/hidden.json";

export async function getHiddenSlugs(): Promise<string[]> {
  const result = await get(HIDDEN, { access: "private" });
  if (!result || result.statusCode !== 200 || !result.stream) return [];
  const parsed = (await new Response(result.stream).json()) as unknown;
  return Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === "string") : [];
}

export async function listPublished(): Promise<PublishedPost[]> {
  return readAll<PublishedPost>(PUBLISHED);
}
