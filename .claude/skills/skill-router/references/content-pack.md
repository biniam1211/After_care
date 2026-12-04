# Content-business pack (optional, installed separately)

These come from the Chase AI content/ad-agency bundle. They exist only if the user installed that pack (globally or in a `content-studio` folder). Check that `<skills dir>/<name>/SKILL.md` exists before recommending one. Most need Airtable, Apify, Supabase or Meta Ads credentials; the ones marked **no setup** work immediately.

| Skill | Needs | What it does |
|---|---|---|
| `ad-brief` | accounts/API keys | Generate an Ad Intelligence Brief from scraped competitor ads in Supabase (ad_system schema; Airtable mirror). Produces an executive summary, SEPARATE Video and Image… |
| `ad-order` | accounts/API keys | Create a structured ad order document for a client. Pulls client info from CRM, generates creative briefs, audience targeting, and budget allocation. |
| `analyze-competitors-youtube` | accounts/API keys | Scrape YouTube competitor channels, detect outlier videos, grab first-30s transcripts, and sync to Supabase + Airtable. Use when analyzing competitor YouTube… |
| `analyze-content` | accounts/API keys | On-demand content analyzer. Drop in a short-form URL (Instagram reel, TikTok, YouTube Short), an IG carousel, or a long-form YouTube video — or point it at a specific… |
| `build-page` | no setup | Build conversion-optimized landing pages from Claude Code. Generates complete HTML/CSS/JS landing pages tailored to your offer. |
| `carousel-analysis` | accounts/API keys | Analyze your Instagram carousel performance — cover hooks, idea patterns, and carousel formats ranked by reach (primary) with saves + comments as supporting metrics.… |
| `carousel-creator` | accounts/API keys | Build carousel slides from a scripted pipeline record — generate assets, edit Canva template, export PNGs, upload to Dropbox. Use when you say "make a carousel",… |
| `carousel-ideator` | accounts/API keys | Carousel ideation — 7 carousel topics that mirror the week's short-form reels. Same topics, different format (breakdown vs demo). Quality over quantity. |
| `carousel-scripter` | no setup | Write slide-by-slide carousel copy. Takes ideated carousel topics and produces cover headline, body slide copy, CTA, and caption. Copy only, no visuals. Loads brand… |
| `cleanup` | accounts/API keys | Weekly workspace audit — finds bloat, stale files, broken references, and organizational drift across all projects |
| `competitor-analyst` | accounts/API keys | Analyze competitor content to find their top-performing hooks, structures, and topics. Compares competitor wins against your content to surface gaps. Use when… |
| `competitor-research` | accounts/API keys | Build a complete competitor database from scratch. Researches competitors in any niche via web search, finds their Facebook Pages, scrapes Ad Library page IDs via… |
| `content-analyst` | accounts/API keys | Analyze your short-form content performance — hook effectiveness, visual formats, engagement patterns, and weekly reports. Use when reviewing what's working in your… |
| `content-comparison-report` | accounts/API keys | Compare your short-form content against competitors — find gaps in hooks, topics, and structures. Shows what competitors do better and what to steal. Use after… |
| `content-ideator` | accounts/API keys | Weekly content ideation — a recreation-first HARVESTING engine. Reads the social media strategy, dedups against the live pipeline first (⓪ guard — never re-pitch… |
| `content-scripter` | no setup | Content scripting router — reads the pipeline record, detects Type (Short, Long, Carousel), and routes to the correct format-specific scripter. Handles long-form… |
| `daily-content-researcher` | accounts/API keys | Agentic morning researcher — scrapes X, Reddit, GitHub Trending, and news LIVE via Apify, reads and evaluates every result, then produces two things: a… |
| `figjam` | accounts/API keys | Create visual diagrams, flowcharts, process maps, and system architecture in FigJam. Use when asked to "map this out", "visualize this", "diagram this", "show me the… |
| `hook-generator` | no setup | Generate 9 proven video hooks from your performance data, competitor wins, and Kallaway's database, adapted to any topic. Use when brainstorming hooks, picking… |
| `launch-ads` | accounts/API keys | Launch Meta ad campaigns from Claude Code. Creates the full campaign → ad set → creative → ad stack via the Graph API. |
| `manage-email` | accounts/API keys | Thin parent router for the email triage flow. Runs /read-emails → pauses → /draft-email-responses → pauses → /mark-read to clear the unread count. Drafts land in… |
| `meta-ads-setup` | accounts/API keys | Step-by-step wizard to set up the Meta Ads MCP server for Claude Code. |
| `morning` | accounts/API keys | Daily morning briefing — full email triage with drafts, AI/Claude Code news with actionable context, task priorities, and account stats. Run this first thing or let… |
| `my-business` | accounts/API keys | Build your personalized CLAUDE.md — Claude interviews you about your business and generates a config file that makes every future session smarter. |
| `my-pitch` | no setup | Draft a personalized cold DM to a prospect to pitch your service offering. |
| `n8n` | accounts/API keys | Build, configure, and manage n8n workflows. Use when creating workflows, configuring nodes, writing expressions, fixing validation errors, using n8n MCP tools, or… |
| `nano-banana` | accounts/API keys | Generate and edit images using Nano Banana MCP tools (Gemini image generation) with access to 6000+ pro prompts. Use this skill whenever the user asks to create,… |
| `onboard` | accounts/API keys | Full onboarding flow for new ad agency clients. Gathers business intel, sets up tracking, creates project structure, and prepares for first campaign. |
| `post-content` | accounts/API keys | The single skill for posting Noe's own content. Routes any posting request — full raw-video-to-live pipeline, schedule-only, publish-now, IG Trial Reels, or… |
| `post-record` | accounts/API keys | Post-recording workflow — scan OBS footage, match to pipeline records, upload to Dropbox, link in Airtable, mark as editing. Use after a filming session when raw… |
| `remotion-editor` | no setup | Edit videos programmatically using the Remotion project. Use when creating videos, adding captions, inserting b-roll, rendering video, or importing raw footage.… |
| `repurpose` | no setup | Turn one piece of content into multiple formats — social posts, emails, threads, captions — adapted for each platform. |
| `respond-to-leads` | accounts/API keys | Manage and respond to inbound leads from ad campaigns. Reads lead data from CRM, drafts personalized SMS/email responses, and tracks pipeline stage. |
| `scrape-ads` | accounts/API keys | Scrape all competitor ads from Meta Ad Library via Apify. Reads competitors from Airtable, scrapes their active ads, downloads video ads, transcribes with Whisper,… |
| `script-ads` | no setup | Generate direct-response ad scripts for UGC (user-generated content) video ads. Outputs scripts in the proven Problem → Agitate → Solution → CTA framework optimized… |
| `setup` | do not auto-run: rewrites every installed skill | One-time setup that interviews you about your business, creates your CLAUDE.md, and customizes every skill and reference file for your specific use case. |
| `shortform-analysis` | accounts/API keys | Analyze your short-form content performance — hooks, idea patterns, and formats ranked by reach (primary) with views + replay ratio as supporting metrics. Uses 90-day… |
| `summarize` | no setup | Summarize any content — URLs, articles, videos, documents, or pasted text — into a clean, structured breakdown. |
| `video-analyzer` | accounts/API keys | Analyze videos using Gemini — break down hooks, structure, pacing, CTAs, and content strategy. Accepts a URL or local file path. Use when asked to watch, analyze, or… |
| `video-downloader` | no setup | Download videos from YouTube, Instagram, TikTok, Twitter/X, and other platforms. Use when a video URL is provided and needs to be downloaded locally. |
| `video-transcriber` | no setup | Transcribe video files using Whisper. Use when you need a transcript from a video file — accepts a local file path or pairs with /video-downloader for URLs. |
