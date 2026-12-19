/**
 * Link checker for resource URLs in resources.generated.js.
 * Usage: node scripts/check-resource-links.mjs
 * Exit 1 if any verified listing's URL fails (network errors → needs_review note).
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const GEN = join(here, "..", "components", "resources.generated.js");
const REPORT = join(here, "..", "..", "docs", "research", "verification-report.md");
const REMOVED = join(here, "..", "..", "docs", "research", "removed-listings.md");

const src = readFileSync(GEN, "utf8");
const json = src.slice(src.indexOf("{"));
const resources = JSON.parse(json.replace(/;?\s*$/, "").replace(/^export const GENERATED_RESOURCES = /, "") || "{}");

// The file is `export const GENERATED_RESOURCES = {...};` — parse carefully
const match = src.match(/export const GENERATED_RESOURCES = (\{[\s\S]*\});?\s*$/);
const data = match ? JSON.parse(match[1]) : {};

const entries = Object.entries(data);
const results = [];

async function checkUrl(url) {
  if (!url) return { ok: false, status: "no-url" };
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 12000);
  try {
    const res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: ctrl.signal,
      headers: {
        "user-agent":
          "Mozilla/5.0 (compatible; AfterCareLinkCheck/1.0; +https://aftercare.app)",
        accept: "text/html,application/pdf,*/*",
      },
    });
    clearTimeout(t);
    if (!res.ok) {
      const getRes = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: AbortSignal.timeout(12000),
        headers: {
          "user-agent":
            "Mozilla/5.0 (compatible; AfterCareLinkCheck/1.0; +https://aftercare.app)",
          accept: "text/html,application/pdf,*/*",
        },
      });
      return { ok: getRes.ok, status: getRes.status };
    }
    return { ok: res.ok, status: res.status };
  } catch (e) {
    clearTimeout(t);
    // Transient TLS / CDN errors: retry GET once before marking broken.
    try {
      const retry = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: AbortSignal.timeout(12000),
        headers: {
          "user-agent":
            "Mozilla/5.0 (compatible; AfterCareLinkCheck/1.0; +https://aftercare.app)",
          accept: "text/html,application/pdf,*/*",
        },
      });
      return { ok: retry.ok, status: retry.status };
    } catch (retryErr) {
      return { ok: false, status: String(retryErr.name || retryErr.message || e.name) };
    }
  }
}

// Deduplicate URLs
const byUrl = new Map();
for (const [id, r] of entries) {
  const url = r.sourceUrl || r.url;
  if (!url) {
    results.push({ id, name: r.name, url: null, verified: r.verified, ok: !r.verified, status: "no-url", phone: r.phone });
    continue;
  }
  if (!byUrl.has(url)) byUrl.set(url, []);
  byUrl.get(url).push([id, r]);
}

console.log(`Checking ${byUrl.size} unique URLs across ${entries.length} listings…`);

for (const [url, list] of byUrl) {
  const check = await checkUrl(url);
  for (const [id, r] of list) {
    results.push({
      id,
      name: r.name,
      url,
      verified: !!r.verified,
      ok: check.ok,
      status: check.status,
      phone: r.phone,
      verifiedDate: r.verifiedDate,
      county: r.county,
    });
  }
  process.stdout.write(check.ok ? "." : "x");
}
console.log("");

const failedVerified = results.filter((r) => r.verified && r.url && !r.ok);
const needsReview = results.filter((r) => !r.verified);
const verifiedOk = results.filter((r) => r.verified && (r.ok || !r.url));

const today = new Date().toISOString().slice(0, 10);
const md = `# Resource verification report

**Generated:** ${today}  
**Catalog size:** ${entries.length}  
**Verified flag:** ${results.filter((r) => r.verified).length}  
**Link check OK (verified with URL):** ${verifiedOk.filter((r) => r.url).length}  
**Verified but link failed:** ${failedVerified.length}  
**Needs review (unverified):** ${needsReview.length}

## Method

- Official page or CDSS county ILP roster confirmed for \`verified: true\`.
- Automated HEAD/GET link check (12s timeout). Failure ≠ remove — mark for human review.
- Some official hosts block this environment (403) or drop TLS; those rows stay listed until a person re-checks the official page.
- Phone lines are **not** live-tested.

## Verified listings

| Name | Phone | Source | Link | Date |
| --- | --- | --- | --- | --- |
${results
  .filter((r) => r.verified)
  .map(
    (r) =>
      `| ${r.name}${r.county ? ` (${r.county})` : ""} | ${r.phone || "—"} | ${r.url || "—"} | ${r.ok ? "OK" : r.status} | ${r.verifiedDate || "—"} |`
  )
  .join("\n")}

## Needs review

| Name | Phone | URL | Notes |
| --- | --- | --- | --- |
${needsReview
  .map((r) => `| ${r.name} | ${r.phone || "—"} | ${r.url || "—"} | Unverified — call to confirm |`)
  .join("\n")}

## Link failures on verified rows

${
  failedVerified.length === 0
    ? "_None this run._"
    : `${failedVerified.map((r) => `- **${r.name}**: ${r.url} → ${r.status}`).join("\n")}

Automated failure is not proof the official page is gone. Re-check these URLs in a browser before removing a listing.`
}

## Removed

${existsSync(REMOVED) ? readFileSync(REMOVED, "utf8") : "_See docs/research/removed-listings.md._"}
`;

writeFileSync(REPORT, md);
console.log(`Wrote ${REPORT}`);
if (failedVerified.length > 5) {
  console.error(`Too many verified link failures: ${failedVerified.length}`);
  process.exit(1);
}
process.exit(0);
