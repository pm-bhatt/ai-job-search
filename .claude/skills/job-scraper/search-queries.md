# Search Queries for Job Scraper

<!-- Populated by /setup on 2026-09-02 for Pratik Bhatt: identity engineering and architecture,
     based in Gandhinagar, India, fully remote, targeting India + remote UK/EU/US.
     Re-run /setup --section search to reconfigure. -->

## Installed portal CLIs (primary for `/scrape`)

`/scrape` discovers every portal skill under `.agents/skills/*/SKILL.md` and runs its CLI first. This fork already has India, remote and global CLIs installed, including `linkedin-search` and `freehire-search`. Upstream no longer ships those CLIs: new boards are copied from [community-portals](https://github.com/ai-job-search-dev/community-portals) or built with `/add-portal`. You do **not** need a matching `site:` line below for those CLIs to run.

The `site:` query templates in this file are the **WebSearch fallback**, for portals without a CLI, company career pages, or when a CLI fails.

**Enabled for this profile (India + remote + UK/EU/US):**
- `linkedin-search` (location strings: `Remote`, `India`, `United Kingdom`, `Ahmedabad`)
- `freehire-search` (tech-first aggregator across ~50 ATS platforms; best for UK/EU/US remote roles)
- `company-pages-search` (registry in `company_pages.json` at the repo root, seeded 2026-09-05 with fintech/banking, manufacturing and IT-product companies and tracked in git at Pratik's request; one request per company per run, so prune entries you stop caring about)
- India tech boards: `hirist-search`, `instahyre-search`, `cutshort-search`, `iimjobs-search`, `protocoljobs-search` (listing-only since 2026-09-05: results carry `url: null` because the API dropped apply links; find the posting on the company's careers page), `randstad-india-search`
- Remote boards: `remoteok-search`, `weworkremotely-search`, `himalayas-search`, `otta-search`
- Startup board: `ycombinator-search`

**Disabled:** `apna-search` and `foundit-search` (marked broken 2026-08-17; blue-collar and detail-only boards respectively), `aijobs-search` (marked broken 2026-09-05: aijobs.net redirects to foorilla.com and the parser returns nothing), The four Danish demo portals are not installed: upstream moved them to community-portals, and this profile does not target Denmark.

**Language scope:** queries are English-only by design. Identity-engineering postings in India, the UK, the EU and the US are written in English; Hindi and Gujarati stay declared in the CLAUDE.md Languages table for the Language Gate but generate no query variants. A posting requiring a language you have *not* declared, as a job condition, is excluded before scoring; a posting requiring a *higher level* than you declared in a language you *do* work in is flagged for your own judgment, not excluded. See `04-job-evaluation.md`'s Language Gate, the single source of truth for this rule.

**Seniority scope:** senior, principal, lead, staff, architect and consultant levels. Skip junior, associate, internship and generic IT support postings (helpdesk, L1/L2 operations). "Director"-titled roles are not a target (and the title is never used on Pratik's own documents).

**Engagement types:** full-time, contract and fractional all count; keep contract and B2B postings in the results.

## Search Sites

Primary (CLI-backed):
- **linkedin.com/jobs** - filter: Remote / India / United Kingdom; also covered by `linkedin-search` CLI
- **hirist.tech**, **instahyre.com**, **cutshort.io**, **iimjobs.com**, **protocoljobs.ai**, **randstad.in** - India tech boards with CLIs
- **remoteok.com**, **weworkremotely.com**, **himalayas.app**, **welcometothejungle.com** (Otta) - remote boards with CLIs
- **freehire.me** - multi-ATS aggregator for UK/EU/US tech roles
- **workatastartup.com** - startup board with a CLI (aijobs.net moved to foorilla.com; its CLI is disabled until re-targeted)

Secondary (WebSearch fallback, no CLI):
- **naukri.com** - India's largest general job board; `site:` queries only
- **Identity vendor and partner career pages** (Okta, Microsoft, Google Cloud, IGA vendors, Okta partners) - register the ones you want in `company_pages.json` for `company-pages-search`; otherwise `site:` queries
- Direct Google searches with `site:` filters for known target companies

## Query Categories

Queries are grouped by priority. Combine each query with location terms (`Remote`, `India`, `United Kingdom`, `Europe`, `Ahmedabad`) where the site supports it; for CLIs, translate the quoted terms into the portal's own flags.

Each priority has two kinds of block. **Plain terms** blocks are what the portal CLIs consume: one term per line, one CLI call per term, no `OR`, no `site:` prefix, and no location (the CLI's location flag, or the city in `--query` where that portal's SKILL.md says so, carries it). Quote a multi-word phrase only if the portal's `Query syntax:` line says quoting is honoured. **WebSearch-only** blocks are Google syntax (`site:`, quotes, `OR`) for the fallback path and are never passed to a CLI.

**Organize by function, not job title.** The same underlying work carries different titles across companies and markets (a "Data Scientist" role at one employer may be posted as "Insights Analyst" or "Data Consultant" at another). Name each priority category after the function it covers, and list several plausible job titles as query variants within that category rather than betting an entire priority tier on one exact title string.

### Priority 1: Identity engineering and architecture (workforce identity platforms: Okta, Entra ID)

Function: designing, building and operating enterprise workforce identity; greenfield deployments, IdP migrations, AD decommissioning, identity as code.

Titles: Senior Identity Engineer, Principal Identity Engineer, Staff Identity Engineer, IAM Engineer, Senior IAM Engineer, IAM Architect, Identity Architect, Identity and Access Management Architect, Okta Engineer, Okta Architect, Workforce Identity Engineer, Identity Platform Engineer.

Keywords: Okta, Entra ID, Azure AD, SCIM, OIDC, SAML, Terraform, Okta Workflows, Active Directory decommissioning.

#### Plain terms (portal CLIs)

```
[YOUR_PRIMARY_JOB_TITLE_1]
[YOUR_PRIMARY_JOB_TITLE_2]
[YOUR_KEY_SKILL]
```

#### WebSearch-only (`site:` fallback)

```
"Senior Identity Engineer" Okta Remote
"Identity Engineer" Okta OR "Entra ID" India
"IAM Architect" Okta OR "Entra ID" Remote
"IAM Engineer" Okta SCIM Remote United Kingdom
"Okta Engineer" OR "Okta Architect" Remote
"Identity Platform Engineer" Terraform Okta Remote
site:linkedin.com/jobs "Identity Engineer" Okta Remote
site:linkedin.com/jobs "IAM Architect" Okta India
site:linkedin.com/jobs "Senior IAM Engineer" "Entra ID" Remote
site:naukri.com "IAM Architect" Okta
site:naukri.com "Okta" "identity engineer"
```

Target-domain variants (stated 2026-09-05: fintech, finance and banking; manufacturing; IT product companies):

#### Plain terms (portal CLIs)

```
[YOUR_DOMAIN_KEYWORD_1]
[YOUR_DOMAIN_KEYWORD_2]
```

#### WebSearch-only (`site:` fallback)

```
"IAM Architect" fintech OR bank OR banking Remote
"Identity Engineer" Okta fintech United Kingdom
"IAM Engineer" manufacturing Okta OR "Entra ID"
"Identity Architect" "product company" OR SaaS India
site:linkedin.com/jobs "IAM" fintech Okta Remote
site:linkedin.com/jobs "Identity" "Access Management" manufacturing
```

### Priority 2: Okta SME, IAM consulting and IGA (identity governance, lifecycle, licence optimisation)

Function: consulting delivery and governance on identity platforms; JML automation, SCIM provisioning, access reviews, licence reclamation.

Titles: Okta Consultant, Senior Okta Consultant, IAM Consultant, Identity Consultant, IGA Engineer, Identity Governance Engineer, Identity Lifecycle Engineer, IAM Specialist, Senior Okta Administrator, Okta Subject Matter Expert.

Keywords: Okta, IGA, identity governance, joiner mover leaver, SCIM, access reviews, licence optimisation, Okta Workflows.

#### Plain terms (portal CLIs)

```
[YOUR_ADJACENT_TITLE_1]
[YOUR_ADJACENT_TITLE_2]
```

#### WebSearch-only (`site:` fallback)

```
"Okta Consultant" Remote
"IAM Consultant" Okta OR "Entra ID" Remote
"IGA Engineer" OR "Identity Governance" Okta Remote
"Identity Governance and Administration" engineer India
"Okta" "subject matter expert" identity
"Senior Okta Administrator" Remote
site:linkedin.com/jobs "Okta Consultant" Remote
site:linkedin.com/jobs "IGA" Okta India
site:linkedin.com/jobs "IAM Consultant" Okta United Kingdom
site:naukri.com "IAM Consultant" Okta
```

### Priority 3: AI-identity, non-human identity and forward-deployed identity engineering

Function: building agentic AI and workload-identity systems for security and identity operations; MCP tooling, keyless workload identity, LLM assistants for IT operations.

Titles: Non-Human Identity Engineer, Machine Identity Engineer, Workload Identity Engineer, Identity Security Engineer, AI Security Engineer, Forward Deployed Engineer (identity or security), Agentic AI Engineer (security), Solutions Architect (identity and AI), AI Engineer (IT operations).

Keywords: non-human identity, workload identity, machine identity, agentic AI, MCP, Vertex AI, Gemini, LLM, identity security, zero trust.

#### Plain terms (portal CLIs)

```
[YOUR_KEY_SKILL] developer
technical consultant
```

#### WebSearch-only (`site:` fallback)

```
"non-human identity" engineer Remote
"workload identity" OR "machine identity" engineer Remote
"Forward Deployed Engineer" identity OR security Remote
"agentic AI" identity OR IAM engineer
"AI security engineer" identity Remote
"MCP" identity OR IAM engineer Remote
"identity security" engineer agentic Remote
site:linkedin.com/jobs "non-human identity" Remote
site:linkedin.com/jobs "Forward Deployed Engineer" identity
site:linkedin.com/jobs "AI engineer" "identity" Okta Remote
```

### Priority 4: Broader security, platform and consulting (wider net)

Function: security and platform engineering where identity is the core, plus customer-facing identity engineering.

Titles: Security Engineer (IAM), Senior Security Engineer (identity), Zero Trust Engineer, Cloud Security Engineer (identity), Platform Engineer (identity, SSO), Developer Platform Engineer, Solutions Engineer (identity vendor), Technical Consultant (identity and access), Fractional IAM Architect, IAM Contractor.

```
"Security Engineer" IAM Okta Remote
"Zero Trust" engineer identity Remote
"Solutions Engineer" Okta OR "identity" Remote
"Technical Consultant" identity "access management" Remote
"Platform Engineer" SSO OIDC identity Remote
"IAM" contract OR fractional architect Remote
site:linkedin.com/jobs "Security Engineer" "IAM" Remote
site:linkedin.com/jobs "Solutions Engineer" identity Okta
site:naukri.com "Security Engineer" IAM Okta
```

## Location Filter

Pratik is fully remote from Gandhinagar, Gujarat, India, already serving UK/EU clients on their hours, with work authorisation in India only. Classify each result:

- **Ideal:** Remote (worldwide, or open to India-based engineers), remote for a UK, EU or Middle East employer or intermediary on their hours, Sweden-remote
- **Acceptable:** Remote-in-India; hybrid or onsite in Ahmedabad or Gandhinagar; remote for a US employer on a US-morning overlap schedule; remote for a Japan or Australia employer with an early start
- **Borderline (flag):** onsite or hybrid roles anywhere, in India or abroad with sponsorship stated: acceptable only as an initial 2-3 months onsite followed by full remote (stated 2026-09-05), so flag them and check whether the employer allows that; roles needing up to 10% travel per month are fine
- **Too far:** onsite or hybrid abroad with sponsorship silent or excluded; any posting requiring citizenship, permanent residency or a security clearance (Eligibility Gate fail)

Postings that state "must be located in <country>" without a sponsorship note go to Too far unless the country is India.

## Hours and Compensation Filter

Pratik's working window is 09:00-24:00 IST (03:30-18:30 UTC), recorded 2026-09-02.
- UK, Europe and Middle East hours: keep
- Japan or Australia hours: keep, note the early start
- Pure US shifts (US Pacific, or a full US Eastern day): flag; keep only when the posting's pay is very high
- Generic IT support roles (helpdesk, L1/L2 operations without engineering or architecture scope): drop, whatever the title says

Compensation floor: INR 65 lakh (6.5 million INR) fixed CTC, no variable, equal to current pay; down to INR 55 lakh only for an exciting remote role on non-US hours. When a posting states a range, convert it at the current exchange rate, compare fixed pay only, and flag anything below the floor rather than silently dropping it. Postings without a range pass.

## Language Filter

Your working languages and levels are in CLAUDE.md's Languages table (English, Hindi, Gujarati). When filtering scraped results, apply `04-job-evaluation.md`'s Language Gate: a posting requiring a language you haven't declared at all (German, French, Swedish, Dutch and so on as a job condition) is excluded; a posting requiring a higher level than you declared in a language you do work in (for example "native English") is not excluded, flag it clearly instead (see `job-scraper/SKILL.md`'s Step 3 "Quick Fit Assessment" for how the flag surfaces in `/scrape` output). Postings simply *written* in a language you don't work in, that don't require it on the job, are fine.

## Date Filter

Only include jobs posted within the last 14 days, matching `/scrape` Step 1b.3: use a supported recency filter or filter the returned publication dates client-side. A future application deadline does not bypass this discovery window; `/rank` handles deadline expiry and urgency separately after discovery. If a posting date cannot be determined, include it but flag as "date unknown".

## Adapting Queries

If the user specifies a focus area, select queries from the matching category and also generate 2-3 custom queries for that focus. For example:
- "/scrape okta" -> Priority 1 and 2 queries plus custom Okta-specific queries
- "/scrape ai identity" -> Priority 3 queries plus custom agentic-AI and non-human-identity queries
- "/scrape contract" -> all categories with contract, B2B and fractional terms added
