/**
 * Lightweight retrieval over verified RESOURCES + PROGRAMS for Ask answers.
 * Prefer verified hits; never invent ids. Used by scripted Ask + evals.
 */
import { RESOURCES } from "@/components/data";
import { PROGRAMS } from "@/components/programs-data";
import { CA_COUNTIES } from "@/lib/ca-counties";
import { expandQuery } from "@/lib/search-catalog";

/**
 * @typedef {{ id: string, kind: 'resource'|'guide', title: string, blurb: string, href: string, sourceUrl?: string|null, verifiedDate?: string|null, verified?: boolean, score: number }} AskHit
 */

/**
 * Score a haystack against expanded query tokens.
 * @param {string} hay
 * @param {string[]} tokens
 */
function scoreHay(hay, tokens) {
  const h = hay.toLowerCase();
  let score = 0;
  for (const tok of tokens) {
    if (!tok || tok.length < 2) continue;
    if (h.includes(tok)) score += tok.length > 4 ? 3 : 2;
  }
  return score;
}

/**
 * Normalize a free-text California county name.
 * @param {string} raw
 * @returns {string}
 */
function normalizeCountyName(raw) {
  return String(raw || "")
    .trim()
    .toLowerCase()
    .replace(/\s+county$/i, "")
    .replace(/\s+/g, " ");
}

/**
 * Resolve typed county text to exactly one official California county.
 * Partial names such as "San" are rejected because they match many counties.
 * @param {string} raw
 * @returns {string | null}
 */
export function resolveCaliforniaCounty(raw) {
  const needle = normalizeCountyName(raw);
  if (!needle) return null;
  const exact = CA_COUNTIES.find((c) => normalizeCountyName(c) === needle);
  if (exact) return exact;
  const prefixed = CA_COUNTIES.filter((c) => normalizeCountyName(c).startsWith(needle));
  return prefixed.length === 1 ? prefixed[0] : null;
}

/**
 * Parse an ages string or Ask band such as "14-26" or "18-20".
 * @param {string} raw
 * @returns {[number, number] | null}
 */
export function parseAgeBand(raw) {
  const text = String(raw || "");
  const range = text.match(/(\d{1,2})\s*[-–]\s*(\d{1,2})/);
  if (range) {
    const start = Number(range[1]);
    const end = Number(range[2]);
    if (start <= end) return [start, end];
  }
  const single = text.match(/\b(\d{1,2})\b/);
  if (!single) return null;
  const age = Number(single[1]);
  return [age, age];
}

/**
 * True when two age bands overlap.
 * @param {[number, number] | null} a
 * @param {[number, number] | null} b
 * @returns {boolean}
 */
function ageBandsOverlap(a, b) {
  if (!a || !b) return false;
  return a[0] <= b[1] && b[0] <= a[1];
}

/**
 * Retrieve catalog + guide hits for a youth question.
 * @param {string} query
 * @param {{ limit?: number, preferVerified?: boolean, county?: string, situation?: string, age?: string }} [opts]
 * @returns {AskHit[]}
 */
export function retrieveAskHits(query, opts = {}) {
  const limit = opts.limit ?? 5;
  const preferVerified = opts.preferVerified !== false;
  const tokens = expandQuery(query);
  const resolvedCounty = resolveCaliforniaCounty(opts.county || "");
  const ageBand = parseAgeBand(opts.age || "");
  const situationNeedle = (opts.situation || "").trim().toLowerCase();
  /** @type {AskHit[]} */
  const hits = [];

  for (const [id, r] of Object.entries(RESOURCES)) {
    if (resolvedCounty) {
      const counties = (r.counties || (r.county ? [r.county] : ["Statewide"])).map((c) =>
        String(c)
      );
      const ok =
        counties.some((c) => c.toLowerCase() === "statewide") ||
        counties.includes(resolvedCounty) ||
        r.county === resolvedCounty;
      if (!ok) continue;
    }
    const hay = `${r.name} ${r.blurb} ${r.cat} ${(r.keywords || []).join(" ")}`;
    let score = scoreHay(hay, tokens);
    if (preferVerified && r.verified) score += 2;
    if (situationNeedle && hay.toLowerCase().includes(situationNeedle)) score += 3;
    if (ageBand && ageBandsOverlap(ageBand, parseAgeBand(r.ages || ""))) score += 1;
    // Require a real token hit before the verified bonus can surface noise.
    if (scoreHay(hay, tokens) <= 0) continue;
    if (score <= 0) continue;
    hits.push({
      id,
      kind: "resource",
      title: r.name,
      blurb: r.blurb,
      href: `/directory?focus=${encodeURIComponent(id)}`,
      sourceUrl: r.sourceUrl || r.url || null,
      verifiedDate: r.verifiedDate || null,
      verified: !!r.verified,
      score,
    });
  }

  for (const p of PROGRAMS) {
    const hay = `${p.title} ${p.shortTitle || ""} ${p.tagline || ""} ${p.category || ""}`;
    const score = scoreHay(hay, tokens);
    if (score <= 0) continue;
    hits.push({
      id: p.slug,
      kind: "guide",
      title: p.shortTitle || p.title,
      blurb: p.tagline || "",
      href: `/programs/${p.slug}`,
      sourceUrl: null,
      verifiedDate: null,
      verified: true,
      score,
    });
  }

  hits.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
  return hits.slice(0, limit);
}

/** @type {{ label: string, value: string }[]} */
const AGE_OPTIONS = [
  { label: "14–17", value: "14-17" },
  { label: "18–20", value: "18-20" },
  { label: "21–26", value: "21-26" },
];

/** @type {{ label: string, value: string }[]} */
const SITUATION_OPTIONS = [
  { label: "Housing", value: "housing" },
  { label: "Money", value: "money" },
  { label: "School", value: "school" },
  { label: "Health", value: "health" },
  { label: "Court", value: "court" },
];

/**
 * Build a grounded scripted answer with citations — refuses to guess.
 * @param {string} query
 * @param {{ county?: string, age?: string, situation?: string }} [ctx]
 */
export function buildCitedAskReply(query, ctx = {}) {
  const hits = retrieveAskHits(query, {
    limit: 4,
    county: ctx.county,
    situation: ctx.situation,
    age: ctx.age,
  }).filter((h) => h.score >= 4);
  const verifiedHits = hits.filter((h) => h.kind === "guide" || h.verified);
  const usable = verifiedHits.length ? verifiedHits : hits.filter((h) => h.kind === "guide");

  if (!usable.length) {
    return {
      answer:
        "I don’t have a verified listing that matches that yet — I won’t guess a phone number. Dial 211, or open the directory and filter by what you need. If you’re in danger now, call or text 988.",
      steps: [
        "Open the directory and try Crisis, Housing, or Food filters.",
        "Call 211 for local routing.",
        "If you’re unsafe tonight, use the Panic help in the app or call 988.",
      ],
      resources: ["211", "988"],
      citations: [],
      followups: [
        { field: "age", prompt: "How old are you?", options: AGE_OPTIONS },
        { field: "county", prompt: "Which California county are you in?", options: null },
        { field: "situation", prompt: "What is this about?", options: SITUATION_OPTIONS },
      ],
      refuseGuess: true,
    };
  }

  const resourceIds = usable.filter((h) => h.kind === "resource").map((h) => h.id).slice(0, 3);
  const citations = usable.map((h) => ({
    id: h.id,
    kind: h.kind,
    title: h.title,
    href: h.href,
    sourceUrl: h.sourceUrl || null,
    verifiedDate: h.verifiedDate || null,
  }));

  const resolvedCounty = resolveCaliforniaCounty(ctx.county || "");
  const ageBit = ctx.age ? ` For age ${ctx.age},` : "";
  const countyBit = resolvedCounty ? ` in ${resolvedCounty} County,` : "";

  return {
    answer: `Here’s what I can cite from our verified catalog${countyBit}${ageBit} based on what you asked. Confirm hours and eligibility yourself — we don’t invent numbers.`,
    steps: usable.slice(0, 3).map((h) =>
      h.kind === "resource"
        ? `Open ${h.title}${h.verifiedDate ? ` (verified ${h.verifiedDate})` : ""} and call or visit the official link.`
        : `Read the guide “${h.title}” for step-by-step next moves.`
    ),
    resources: resourceIds.length ? resourceIds : ["211"],
    citations,
    followups: [
      ctx.age ? null : { field: "age", prompt: "How old are you?", options: AGE_OPTIONS },
      resolvedCounty || !String(ctx.county || "").trim()
        ? null
        : { field: "county", prompt: "Which California county are you in?", options: null },
      ctx.situation
        ? null
        : { field: "situation", prompt: "What is this about?", options: SITUATION_OPTIONS },
    ].filter(Boolean),
    refuseGuess: false,
  };
}
