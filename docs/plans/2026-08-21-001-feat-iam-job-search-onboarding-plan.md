---
title: IAM Job Search Onboarding - Plan
type: feat
date: 2026-08-21
topic: iam-job-search-onboarding
artifact_contract: ce-unified-plan/v1
artifact_readiness: implementation-ready
product_contract_source: ce-brainstorm
execution: code
product_contract_preservation: "Product Contract meaning and R/A/F/AE/KD IDs preserved; Outstanding Q1–Q3 resolved into KTDs; former assumption A2 (soft-location override) superseded by KTD1; SC2 clarified for honest shortfall"
---

# IAM Job Search Onboarding - Plan

## Goal Capsule

- **Objective:** Configure this repo’s existing onboarding/scrape/rank surfaces so Pratik gets a gold-standard job-ready profile and a first shortlist of 10 ranked IAM roles (Okta-first / IAM×AI) under Approach B.
- **Product authority:** Product Contract below is the WHAT authority. Planning Contract and U-IDs own HOW. Surrounding apply/interview loops are not active scope.
- **Open blockers:** CV/LinkedIn source materials are still missing (`documents/` empty of candidate files). U3 cannot complete until the candidate supplies extractable materials.
- **Execution profile:** Prefer smoke/runtime verification of `/setup` → scrape → `/rank --top 10` over inventing new automated product tests, except where this plan changes rank persistence or placeholder integrity contracts.
- **Stop conditions:** Stop if soft-location FLAG rewrite would silently reintroduce relocation FAIL, or if scrape/rank proceeds while `[YOUR_*]` placeholders remain in the live profile.

---

## Product Contract

### Summary

Operate this job-search workspace for an IAM / Okta-first (plus IAM×AI) hunt: collect profile inputs via combo extract + gap interview, encode the settled preference ladder into existing preference surfaces, then deliver a gold-standard job-ready profile and 10 ranked matching roles without waiting for full behavioral polish before the shortlist.

Plan HOW (confirmed): full brainstorm coverage; soft location via FLAG rewrite on existing eval/scrape/filter surfaces; first shortlist from India + remote-friendly portals already in-repo (LinkedIn deferred); include fixing rank `location_verdict` persistence with soft-location work.

### Problem Frame

The workspace is template-empty and the candidate is already mid-search (LinkedIn updated, applications out, recruiter contact). Without a filled profile and explicit preference contract, scrape/rank/apply invent fit and location behavior. Default evaluation treats relocation as FAIL, which would wrongly hard-filter non-Gujarat India roles the candidate wants to see with commentary.

### Key Decisions

- KD1. **Approach B sequencing** — hunt-ready core + preference pack before full polish; shortlist may precede STAR/behavioral completeness. (session-settled: user-directed — chosen over A/C: both gold profile and 10 ranked roles without serial wait) Governs R1, R2, R8
- KD2. **Soft location preference** — remote and Ahmedabad/Gandhinagar preferred; other India cities stay in the ranked set with fit commentary; candidate decides. (session-settled: user-directed — chosen over hard remote/Gujarat-only: strong non-Gujarat matches should not auto-drop) Governs R4, R9
- KD3. **Okta-first + IAM×AI coverage** — Okta primary; Entra/other IAM allowed when strong; IAM×AI roles explicitly in scope. (session-settled: user-directed — chosen over Entra-first or vendor-agnostic) Governs R3, R7
- KD4. **Compensation ladder** — match ₹65 LPA floor; flex ₹55 if excellent/remote; contractor ~₹51–52; stretch ₹80 from prior £350/day signal. (session-settled: user-directed — chosen over a single target CTC) Governs R5
- KD5. **Work authorization** — India-based only, including global employers who hire India remote; no foreign authorization axis. (session-settled: user-directed — chosen over India-only or multi-country auth) Governs R6
- KD6. **Timezone handling** — EU hours acceptable; flag US-hour-heavy roles; case-by-case. (session-settled: user-directed) Governs R4
- KD7. **No extra hard deal-breakers** beyond the encoded preference set. (session-settled: user-directed) Governs R4

### How This Work Fits Together

<!-- ce-section: work-relationships -->

This plan owns **candidate onboarding inputs + preference contract + first 10 ranked IAM roles**.
The broader job-hunt loop is the current understanding, not a committed roadmap:

- **Execute onboarding & first shortlist** (this plan)
  - **Enables:** Tailored applications for selected roles from the shortlist
  - **Enables:** Ongoing scrape / rank cadence with the same preference pack
- **Apply packets (CV + cover letter per chosen role)**
  - **Depends on:** Hunt-ready (ideally gold) profile from this plan
  - **Can proceed independently of:** Full behavioral/STAR polish only when the candidate accepts ranking-only confidence for a given role
- **Interview prep / outcome tracking**
  - **Depends on:** Applications in flight
  - **Still to decide:** Cadence and portals for continuous hunting after the first 10

### Actors

- A1. **Candidate (Pratik)** — supplies materials, confirms gaps, decides on flagged location/timezone/comp edge cases.
- A2. **Job-search assistant (agent in this repo)** — extracts profile, encodes preferences, scrapes/ranks, presents shortlist with commentary.

### Requirements

**Profile inputs & onboarding**

- R1. The system obtains a hunt-ready core profile via combo path: extract from CV and/or LinkedIn first, then interview only for gaps (identity, experience spine including 6y IAM / 15y IT / Sweden support chapter, Okta/IAM skills, English+Hindi languages, employment status with 30–45 day notice).
- R2. Profile polish to gold-standard (behavioral notes, STAR stubs, writing-style calibration) continues after or alongside the first shortlist and must complete before claiming application-ready packets for chosen roles.

**Preference & search contract**

- R3. Target role space includes IAM Architect, Senior IAM Engineer, Senior Okta/Entra Architect, Okta/Entra SME, IAM-AI Engineer, and other roles intersecting IAM and AI; both senior IC and architect/SME titles remain searchable despite 6y core IAM (year-gate risk is annotated, not used as sole auto-exclude).
- R4. Preference pack encodes: Okta-first; soft location (prefer remote or Ahmedabad/Gandhinagar; other India cities normal with commentary if strong); EU hours OK / flag US-heavy; no additional hard deal-breakers; sector-agnostic v1.
- R5. Compensation expectations are recorded as the ladder in KD4 for ranking commentary and negotiation context, not as a silent auto-reject below ₹65 when KD4 flex conditions apply.
- R6. Search and ranking assume India-based employment including global remote employers who hire from India; foreign work-auth / visa sponsorship is out of preference scope.
- R7. Search queries and ranking emphasize Okta and IAM×AI keywords while still admitting strong Entra/other IAM matches.

**Deliverables**

- R8. Success for this work unit is both: (a) a gold-standard job-ready profile the candidate trusts for hunting today, and (b) a first set of 10 ranked IAM roles matching the preference pack, with flags/commentary for location, US hours, year-gate, and comp stretch cases.
- R9. Default template behavior that auto-FAILs relocation must not silently drop strong non-Gujarat India roles the candidate wants to see; those roles appear with commentary so the candidate decides.

### Key Flows

- F1. Combo onboarding to hunt-ready core
  - **Trigger:** Candidate confirms materials path and supplies CV/LinkedIn (paste, @-mention, or `documents/`).
  - **Actors:** A1, A2
  - **Steps:** Extract → resolve conflicts with candidate → interview gaps only → write hunt-ready core + preference pack into profile/eval/search surfaces.
  - **Outcome:** Profile sufficient for scrape/rank; placeholders for this candidate are gone.
  - **Covered by:** R1, R4, R5, R6

- F2. Parallel shortlist + gold polish
  - **Trigger:** Hunt-ready core and preference pack exist.
  - **Actors:** A2 (A1 reviews)
  - **Steps:** Run search/rank for IAM targets → produce 10 ranked roles with flags → continue gold polish from same materials.
  - **Outcome:** Shortlist delivered; gold profile completes without blocking the shortlist.
  - **Covered by:** R2, R3, R7, R8, R9

### Acceptance Examples

- AE1. Non-Gujarat strong match stays visible
  - **Covers:** R4, R9
  - **Given:** A Bangalore hybrid Senior Okta Architect posting scores as an excellent skills match
  - **When:** Ranking runs under the preference pack
  - **Then:** The role appears in or as a candidate for the top 10 with explicit location commentary; it is not silently dropped as relocation FAIL

- AE2. US-hour-heavy remote is flagged
  - **Covers:** R4, R8
  - **Given:** An India-hired remote IAM role requires routine US-night overlap
  - **When:** The role is ranked
  - **Then:** It may appear if otherwise strong, with a US-hours flag; EU-overlap roles are not flagged for hours alone

- AE3. Architect title with year-gate risk
  - **Covers:** R3, R8
  - **Given:** An IAM Architect posting asks for 12+ years IAM and otherwise matches Okta depth
  - **When:** Ranking runs
  - **Then:** The role is not auto-excluded solely on years; commentary notes the year-gap risk against 6y core IAM / 15y IT

- AE4. Comp flex does not hide excellent remote
  - **Covers:** R5
  - **Given:** An excellent remote Okta role posts ~₹55 LPA fixed
  - **When:** Ranking commentary is produced
  - **Then:** The role can remain in the shortlist with note that it uses the agreed flex band; stretch ₹80 is aspirational commentary, not a hard filter

### Success Criteria

- SC1. Candidate affirms the profile as gold-standard / job-ready for hunting as of the delivery date.
- SC2. Deliver a ranked shortlist targeting 10 roles with preference-aligned flags (location, US hours, year-gate, comp); if fewer eligible PASS/FLAG jobs exist, deliver all eligible with an explicit shortfall note.
- SC3. Preference pack is durable enough that a later scrape/rank pass does not need to re-interview settled location/comp/platform/timezone decisions.

### Scope Boundaries

**In scope**

- Required candidate inputs for onboarding
- Preference / deal-breaker / search-query encoding on existing surfaces
- Soft-location FLAG rewrite across eval + scrape geo rule + location filter
- Rank `location_verdict` persistence alignment
- Hunt-ready then gold profile
- First 10 ranked IAM roles under Approach B from India + remote-friendly in-repo portals

**Deferred for later**

- LinkedIn portal in the first shortlist scrape (add after India + remote boards prove coverage)
- Ongoing weekly scrape automation and further portal expansion
- Full apply packets (tailored CV/cover letter) for shortlist picks
- Interview prep and outcome tracking loops
- New structured product fields for location

**Outside this product's identity**

- Foreign work authorization / visa strategy as a search axis
- Guaranteeing ₹80 LPA market availability
- Replacing the existing `/setup` → scrape → rank → apply workflow with a new product

### Dependencies / Assumptions

- D1. Candidate will provide CV and/or LinkedIn export (or paste) before extract can run; `documents/` is currently empty of source materials.
- D2. Existing onboarding and preference surfaces (`/setup`, profile skills, search-queries, job-evaluation) remain the authority; this work configures them rather than inventing a parallel profile store.
- A1. “Gold-standard job-ready” means trusted for hunting and applications, not perpetual LinkedIn perfection.
- AS3. Contractor (sole proprietorship) is an acceptable compensation/engagement flex, not a preferred employment mode.
- AS4. On scoping confirmation without redirect: include fixing rank Step 4 `location` → `location_verdict` in this plan; defer LinkedIn from the first scrape by setting `linkedin-search` `enabled: false` for that window.

### Outstanding Questions

**Deferred to Implementation**

- Q4. Exact Priority 1–4 query strings and title variants after profile extract (Okta vs IAM Architect vs IAM×AI wording) — finalize during U2/U3 once CV keywords are known.
- Q5. Whether any broken portals (`enabled: false`) become viable before the first scrape — re-check at execution time; do not block planning.

**Resolve Before Planning**

- None.

### Sources / Research

- Grounding dossier (scratch): Phase 1.1 quotes confirming placeholder profiles, `/setup` as onboarding SSOT, free-text deal-breakers + location-filter tiers, empty `documents/` sources, and relocation FAIL / remote-occasional PASS in `04-job-evaluation.md`.
- Claim verification (2026-08-21): all five checkable repo claims confirmed.
- Repo research (2026-08-21): soft location requires coordinated rewrite of `04` Location bullets, scrape Important Rule 3, and Location Filter tiers; `/rank --top 10`; Path A/B = combo onboarding; rank Step 4 still persists bare `location` while tests require `location_verdict`.
- `docs/solutions/`: none present.

---

## Planning Contract

### Key Technical Decisions

- KTD1. **Soft location = FLAG pattern on three surfaces** — Rewrite `04-job-evaluation.md` Location & Logistics so non-preferred India onsite/hybrid (outside Ahmedabad/Gandhinagar) and soft relocation map to FLAG (stay ranked with commentary), not FAIL; align scrape Important Rule 3 and `search-queries.md` Location Filter tiers to the same rule; keep hard FAIL only for true out-of-scope cases (e.g. mandatory foreign relocation requiring non-India work auth). Resolves origin Q1. (session-settled: user-approved — chosen over deal-breaker-only or rank-time-only override: matches Language Gate FLAG shape and AE1) Governs R4, R9
- KTD2. **First-scrape portal set** — Use in-repo India + remote-friendly CLIs that are enabled or enabled-by-default (e.g. hirist, instahyre, freehire, remoteok, himalayas, company-pages as applicable); keep Danish demos and known-broken portals off; **defer LinkedIn** by setting `.agents/skills/linkedin-search/SKILL.md` `enabled: false` for the first scrape window (runbook alone is insufficient because scrape discovers all enabled portals). Resolves origin Q2 for v1 coverage. (session-settled: user-approved — chosen over LinkedIn-in-first-scrape: ToS/volume risk; India+remote boards first) Governs R7, R8
- KTD3. **Comp stretch is commentary-only** — Encode 65/55/51–52 ladder in Constraints/Deal-breakers free-text; surface ₹80 as aspirational note in rank writeups only; never auto-exclude on posted comp. Resolves origin Q3. Governs R5
- KTD4. **Align rank persistence to `location_verdict`** — Fix `.claude/commands/rank.md` Step 4 to persist `location_verdict` (not bare `location`), add a legacy-migration note for old bare-`location` verdict values, update `/rank` examples so FAIL means foreign-auth relocation (not “any relocation”), and enumerate `location_verdict` / `language_gate` / `language_note` in the scrape `SKILL.md` schema do-not-drop note so `tests/test_rank_command.py` can go green. Governs R9
- KTD5. **Combo onboarding = Path A and/or B + gap interview** — Do not invent a fourth `/setup` path; follow `.claude/commands/setup.md` extract-then-gaps; defer full STAR/behavioral gold to U5. Governs R1, R2

### High-Level Technical Design

Approach B sequence across existing agent workflows (not a new service):

```mermaid
flowchart TD
  materials[A1 supplies CV or LinkedIn]
  prefs[U1 soft-location preference and rank verdict fix]
  queries[U2 Okta-first IAM query pack]
  core[U3 hunt-ready profile via setup Path A/B]
  scrape[U4 scrape India and remote portals]
  rank[U4 rank top 10 with FLAG commentary]
  gold[U5 gold polish parallel]
  materials --> core
  prefs --> queries
  prefs --> scrape
  prefs --> rank
  queries --> scrape
  core --> scrape
  scrape --> rank
  core --> gold
  rank --> done[SC1 plus SC2 delivered]
  gold --> done
```

### Assumptions

- Preference text for location/comp/timezone can be drafted into profile surfaces before CV arrives; scrape/rank still waits on hunt-ready core (U3).
- EU vs US hours FLAG uses free-text preference + rank rubric notes (no new eval subsection required beyond Location & Logistics notes and Constraints).
- External research was not load-bearing; local `/setup` → scrape → `/rank` patterns suffice.

### Implementation Constraints

- Thin-pointer SSOT per `AGENTS.md`: edit canonical profile/workflow files; do not duplicate rules into ad-hoc docs.
- Do not invent a parallel structured location schema (Product Scope).
- Personalized profiles must clear `[YOUR_*]` / placeholder integrity sentinels before claiming hunt-ready.
- Public-fork privacy warning in `/setup` still applies before writing personal data to tracked files — including U1 preference-pack writes to `CLAUDE.md` / `01-candidate-profile.md` before U3.

### Sequencing

1. U1 first (owns Location Filter tiers + soft-location surfaces + rank verdict fix).
2. U2 after U1 (Priority queries only; do not race Location Filter edits).
3. U3 blocked on candidate materials; when running setup Step 3.8, merge/preserve U1 Location Filter and U2 priorities rather than blind overwrite.
4. U4 after U1–U3.
5. U5 after U3 core exists; may run parallel with U4.

---

## Implementation Units

### U1. Soft-location preference pack and rank verdict fix

- **Goal:** Encode settled preferences and make soft location FLAG-capable end-to-end (eval + scrape geo + location filter + rank persistence).
- **Requirements:** R4, R5, R6, R9; KD2, KD4, KD5, KD6, KD7; KTD1, KTD3, KTD4
- **Dependencies:** None
- **Files:**
  - `.claude/skills/job-application-assistant/04-job-evaluation.md` (modify)
  - `.claude/skills/job-scraper/SKILL.md` (modify Important Rule 3 + schema do-not-drop note)
  - `.claude/skills/job-scraper/search-queries.md` (modify Location Filter tiers only)
  - `CLAUDE.md` (modify Constraints / Deal-breakers / location lines with preference pack)
  - `.claude/skills/job-application-assistant/01-candidate-profile.md` (modify Constraints)
  - `.claude/commands/rank.md` (modify Step 4 persistence, legacy note, FAIL examples)
  - `tests/test_rank_command.py` (verify / extend if needed)
- **Approach:**
  1. Before writing salary/location prefs into tracked files, run the same public-fork visibility check as `/setup` Step 0 (or get explicit continue / private / local-only confirmation).
  2. Replace relocation FAIL with FLAG for non-preferred India onsite/hybrid; document preferred remote + Ahmedabad/Gandhinagar as PASS; reserve FAIL for true foreign-relocation / non-India-auth cases per R6.
  3. Rewrite scrape Rule 3 to skip only hard-FAIL geography, not FLAG-able India cities.
  4. Fill Location Filter tiers: ideal = remote / Ahmedabad / Gandhinagar; acceptable = other India with FLAG; too far = mandatory foreign relocation requiring local auth.
  5. Write free-text preference pack (comp ladder, EU OK / flag US, Okta-first note, no extra hard deal-breakers).
  6. Fix rank Step 4 to `"location_verdict": "PASS"/"FAIL"/"FLAG"`; add legacy migration note for old bare-`location` verdicts; retarget FAIL examples to foreign-auth relocation; enumerate `location_verdict`, `language_gate`, `language_note` in scrape SKILL schema note.
- **Execution note:** Prefer `python3 -m unittest tests.test_rank_command` as the first proof for the persistence fix; treat preference markdown as smoke-reviewed against AE1.
- **Patterns to follow:** Language Gate FLAG-not-exclude in `04-job-evaluation.md`; travel FLAG already in Location section; `/rank` location veto rules; `/setup` Step 0 privacy preflight.
- **Test scenarios:**
  - Covers AE1. Spec text: non-Gujarat excellent match yields `location_verdict: FLAG` with commentary, not FAIL exclusion, in `04` / scrape Rule 3 / Location Filter.
  - Rank Step 4 persists `"location_verdict"` (exact PASS/FAIL/FLAG form), includes a legacy migration note, and scrape SKILL schema enumerates the veto fields (`tests/test_rank_command.py` green).
  - Hard FAIL remains for mandatory foreign relocation requiring non-India work authorization.
- **Verification:** Rank command unit tests pass; AE1 cannot be violated by reading the three soft-location surfaces alone.

### U2. Okta-first / IAM×AI search queries and portal set

- **Goal:** Make `/scrape` discover IAM/Okta/IAM×AI roles for India-based + global-remote-from-India without LinkedIn in v1.
- **Requirements:** R3, R7; KD3; KTD2
- **Dependencies:** U1
- **Files:**
  - `.claude/skills/job-scraper/search-queries.md` (modify Priority 1–4 + Search Sites; preserve U1 Location Filter)
  - `.agents/skills/linkedin-search/SKILL.md` (set `enabled: false` for first-scrape window)
  - `.agents/skills/*/SKILL.md` (verify `enabled` for India/remote portals; do not flip known-broken portals on)
- **Approach:**
  1. Priority 1 = Okta / Senior IAM Engineer / IAM Architect title variants.
  2. Priority 2 = IAM×AI / identity + AI intersection.
  3. Priority 3 = Entra / broader IAM when strong.
  4. Priority 4 = adjacent identity security titles.
  5. Confirm portal enablement for India + remote boards; set LinkedIn `enabled: false` for the first scrape window.
- **Execution note:** Mostly configuration; smoke by dry-reading query categories and portal `enabled` flags before live scrape.
- **Patterns to follow:** Existing `search-queries.md` Priority blocks and “function not title” guidance; setup Step 3.8 token replacement.
- **Test scenarios:**
  - Priority 1–2 contain Okta and IAM×AI signal terms; Entra is not the only Priority 1 bet.
  - Known-broken portals (`apna`, `foundit`) remain `enabled: false`; LinkedIn is `enabled: false` for this window.
  - First-scrape runbook does not require LinkedIn CLI.
- **Verification:** A cold agent can run `/scrape` using only this file + enabled portal skills for the target market.

### U3. Combo hunt-ready profile onboarding

- **Goal:** Replace placeholders with a hunt-ready core via Path A and/or B + gap interview.
- **Requirements:** R1, R6; KD1; KTD5; F1
- **Dependencies:** Candidate materials (D1); U1 preference pack text available to merge
- **Files:**
  - `documents/cv/`, `documents/linkedin/` (user-supplied sources)
  - `CLAUDE.md`, `.claude/skills/job-application-assistant/01-candidate-profile.md` (modify)
  - `.claude/skills/job-application-assistant/04-job-evaluation.md` (personalize strong/moderate/weak + goals; do not undo KTD1 location bullets)
  - `.claude/skills/job-scraper/search-queries.md` (merge via setup Step 3.8 — preserve U1 Location Filter and U2 priorities)
  - `cv/main_example.tex` (modify via setup)
  - `tests/test_placeholder_integrity.py` (run as gate)
- **Approach:**
  1. Candidate drops or pastes CV/LinkedIn.
  2. Follow `/setup` Path A and/or B extract → conflict resolve → gap interview only.
  3. Merge settled preference pack from U1; capture 6y IAM / 15y IT / Sweden / notice period / languages English+Hindi.
  4. When setup would regenerate `search-queries.md`, merge/preserve U1 Location Filter and U2 Priority packs rather than blind overwrite.
  5. Stop at hunt-ready; leave STAR/behavioral gold for U5.
- **Execution note:** Smoke-first — run placeholder integrity tests after write; do not claim gold until U5.
- **Patterns to follow:** `.claude/commands/setup.md` Path A/B; `SETUP.md` §4.
- **Test scenarios:**
  - After write, live profile files no longer contain `[YOUR_*]` tokens expected by integrity tests.
  - Languages table declares English and Hindi only (Swedish absent → Language Gate hard-no if required).
  - Location Constraints still reflect soft-location preference (not hard remote-only).
- **Verification:** Candidate confirms hunt-ready core; integrity tests green; U4 unblocked.

### U4. First scrape and top-10 ranked shortlist

- **Goal:** Deliver 10 ranked IAM roles with preference flags/commentary.
- **Requirements:** R3, R7, R8, R9; AE1–AE4; F2; KTD2, KTD3
- **Dependencies:** U1, U2, U3
- **Files:**
  - `job_scraper/seen_jobs.json` (runtime output; do not hand-edit as source of truth)
  - Rank output / shortlist presentation (per `.claude/commands/rank.md`)
- **Approach:**
  1. Run `/scrape` against U2 portal set and queries (no LinkedIn).
  2. Run `/rank --top 10` with inlined rubric including soft location, timezone, year-gap, and comp commentary rules.
  3. Present shortlist with ⚠ for FLAG cases; list hard FAIL exclusions separately.
  4. Annotate architect year-gap and ₹80 stretch without auto-dropping.
- **Execution note:** Runtime smoke is the proof; do not invent a new scraper test harness unless contracts break.
- **Patterns to follow:** `.claude/skills/job-scraper/SKILL.md`; `.claude/commands/rank.md` veto and presentation rules.
- **Test scenarios:**
  - Covers AE1–AE4. Shortlist behavior matches acceptance examples for any included edge-case postings.
  - Shortlist length target is 10 (`--top 10`); if fewer than 10 PASS/FLAG jobs exist, deliver all eligible with explicit shortfall note.
  - LinkedIn is not required to complete this unit.
- **Verification:** Candidate receives actionable top-10 (or honest shortfall) with flags; SC2 satisfied.

### U5. Gold-standard profile polish

- **Goal:** Complete behavioral and writing-style polish so the candidate affirms a gold-standard hunt-ready profile (SC1).
- **Requirements:** R2, SC1; KD1
- **Dependencies:** U3
- **Files:**
  - `.claude/skills/job-application-assistant/02-behavioral-profile.md`
  - `.claude/skills/job-application-assistant/03-writing-style.md`
- **Approach:** Finish Path A stubs / Path B remaining behavioral and writing sections without blocking U4; candidate affirms gold-standard. Interview prep and CV/cover template work stay deferred to follow-up plans.
- **Execution note:** Parallel with U4 once U3 is done.
- **Patterns to follow:** setup Path A STAR stub section; Path B/C remaining non-apply sections.
- **Test scenarios:**
  - Test expectation: none — content quality gate is candidate affirmation (SC1), not a unit test.
- **Verification:** Candidate affirms SC1; apply packets remain a separate follow-up after U4 picks.

---

## Verification Contract

| Gate | Command / proof | Applies to |
|------|-----------------|------------|
| Rank persistence | `python3 -m unittest tests.test_rank_command` | U1 |
| Placeholder integrity | `python3 -m unittest tests.test_placeholder_integrity` | U3 |
| Optional CI slice | `python3 -m unittest tests.test_onboarding_privacy tests.test_scrape_contract` if those files were touched | U1–U2 as needed |
| Soft-location acceptance | Manual/agent walkthrough of AE1 against `04`, scrape Rule 3, Location Filter, and a sample rank FLAG | U1, U4 |
| Shortlist delivery | `/scrape` then `/rank --top 10`; candidate review of flags (AE2–AE4) | U4 |
| Gold affirmation | Candidate sign-off on profile readiness | U5 |

`release:validate` / behavioral skill eval: not applicable — this plan configures agent workflow markdown and runs existing scrape/rank flows.

---

## Definition of Done

**Global**

- [ ] Product Contract R1–R9 satisfied or explicitly deferred with candidate agreement
- [ ] Soft location cannot silently FAIL AE1-class roles
- [ ] Hunt-ready then gold profile delivered; placeholders cleared
- [ ] Top-10 target shortlist (or honest shortfall) delivered with flags
- [ ] Rank `location_verdict` tests pass
- [ ] Abandoned experimental profile drafts removed from the diff; no duplicate preference SSOT invented
- [ ] LinkedIn still deferred unless a follow-up explicitly pulls it in

**Per unit**

- U1: Soft-location surfaces + rank persistence verified
- U2: Query/portal pack ready for first scrape without LinkedIn
- U3: Hunt-ready core + integrity tests green
- U4: Shortlist delivered to candidate
- U5: Candidate affirms gold-standard profile
