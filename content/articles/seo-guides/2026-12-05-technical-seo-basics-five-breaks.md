---
title: "Technical SEO Basics: The Five Things That Actually Break"
slug: "technical-seo-basics-five-breaks"
excerpt: "Technical SEO intimidates because it's sold as a 200-point audit. In reality five failure modes cause most crawlability and indexing problems — here they are and how to check each."
category: "seo-guides"
author: "Alex Heeder"
date: "2026-12-05"
tags: ["technical seo", "crawling", "indexing"]
featuredImage: "https://images.unsplash.com/photo-1787839227786-17f3149942a5?ixid=M3w5MTI3MjB8MHwxfHNlYXJjaHwzfHxzZWFyY2glMjBlbmdpbmUlMjBvcHRpbWl6YXRpb258ZW58MHwwfHx8MTc5NjkxODk2OHww&ixlib=rb-4.1.0&w=1600&q=80&auto=format&fit=crop"
---

# Technical SEO Basics: The Five Things That Actually Break

Technical SEO's reputation as a dark art comes from 200-point audit checklists. In practice, five failure modes cause the overwhelming majority of crawlability and indexing problems. Check these five; ignore the other 195 until something's actually wrong.

## 1. Indexability (The Meta Layer)

**The break:** pages blocked by robots.txt, or tagged noindex, or canonicalised away to nothing.

**The check:** Search Console → Pages → "Not indexed" reasons. Google literally tells you what it refuses to index and why — the most underused diagnostic in SEO.

**The common culprits:** noindex left on after a staging migration, `Disallow: /` surviving from the dev site, canonical tags pointing at URLs that redirect (a loop that quietly deindexes everything downstream).

## 2. Redirects (The Plumbing)

**The break:** chains, loops, 302s standing in for 301s.

**The check:** crawl with the free Screaming Frog tier; the Redirects report flags chains in one pass.

**The rule:** one hop, 301 for permanent. Chains dilute what they pass; loops strand it entirely.

## 3. Internal Links (The Architecture)

**The break:** orphan pages (zero internal links — undiscoverable), or entire sections reachable only through JavaScript that renders lazily.

**The check:** the crawl again — the Orphans report; and "site:yoursite.com" searches for important URLs to confirm indexation.

**The fix:** 3-5 internal links into every page you care about, from pages that themselves get crawled. Sitemaps are a suggestion; internal links are the actual roads.

## 4. Duplicate Content (The Mirror Problem)

**The break:** the same content at multiple URLs — parameter versions, www/apex duplicates, print views.

**The check:** the crawl's duplicate-title/content report, plus Search Console's "Duplicate, Google chose different canonical" line.

**The fix:** canonical tags on the variants, 301s where the duplication is structural. One URL per idea, enforced.

## 5. Rendering (The JavaScript Tax)

**The break:** content that only exists after JS execution — invisible to the first crawl pass, sometimes permanently.

**The check:** Search Console's URL Inspection → "View crawled page": see what Google actually saw. If your content's missing from the rendered HTML, the JS is doing SEO's job and failing at it.

**The fix:** critical content in the served HTML; frameworks with SSG/SSR (like this site's stack) solve it by construction.

## The Monthly Ritual

Fifteen minutes: Search Console coverage + the mobile errors report + a quarterly crawl. That's the entire maintenance schedule for the five breaks. The other 195 checklist points are for the day one of these five is genuinely healthy AND rankings still sag — a day that rarely arrives.

---

*Cover photo: Photo by Jakub Żerdzicki on Unsplash*
