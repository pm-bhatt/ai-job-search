#!/usr/bin/env bun
// Self-contained CLI for reading job postings from Foundit (formerly Monster
// India). DETAIL-ONLY: it fetches a single posting from the robots-allowed
// /job/<slug>-<id> page and parses its schema.org JobPosting JSON-LD.
//
// Search is intentionally unsupported — Foundit's search API is disallowed by
// robots.txt and its search pages are bot-blocked. See SKILL.md / search.ts.

import { runDetail, type DetailOpts } from "./commands/detail.js"
import { runSearch } from "./commands/search.js"

interface Flags {
  _: string[]
  [k: string]: string | boolean | string[]
}

function parseFlags(argv: string[]): Flags {
  const flags: Flags = { _: [] }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a.startsWith("--") || a.startsWith("-")) {
      const key = a.replace(/^-+/, "")
      const next = argv[i + 1]
      if (next === undefined || next.startsWith("-")) {
        flags[key] = true
      } else {
        flags[key] = next
        i++
      }
    } else {
      ;(flags._ as string[]).push(a)
    }
  }
  return flags
}

const HELP = `foundit-cli — read job postings from Foundit / Monster India (detail-only)

USAGE
  bun run src/cli.ts detail <id|url> [--format json|plain]

DETAIL
  <id|url>              A numeric Foundit job id (e.g. 57203413) or a full
                        https://www.foundit.in/job/<slug>-<id> URL. REQUIRED.
  --format <fmt>        json (default) | plain.

SEARCH
  Not supported. Foundit's search API is disallowed by robots.txt (/middleware/)
  and its /search/ pages return HTTP 403 to non-browser clients. Find postings
  via LinkedIn or Google (site:foundit.in) and pass the URL/id to detail.

EXAMPLES
  bun run src/cli.ts detail 57203413 --format plain
  bun run src/cli.ts detail "https://www.foundit.in/job/software-development-specialist-ntt-data-pune-57203413"
`

// Long-form flag names each command accepts (parseFlags resolves the short
// aliases to these before validation). "help"/"h" pass so `<cmd> --help`
// still prints usage. Derived from the keys each branch reads; extend it when
// adding a flag, or the guard below rejects the new flag as unknown.
// `search` is deliberately absent: Foundit's search is bot-blocked and the
// command exists only to answer SEARCH_UNSUPPORTED, whatever flags it is given.
const KNOWN_FLAGS: Record<string, Set<string>> = {
  detail: new Set(["format", "h", "help"]),
}

async function main(): Promise<number> {
  const argv = process.argv.slice(2)
  const flags = parseFlags(argv)
  const cmd = (flags._ as string[])[0]

  if (!cmd || flags.help || flags.h) {
    process.stdout.write(HELP)
    return cmd ? 0 : 1
  }

  // Reject unknown flags instead of silently discarding them: a discarded
  // filter changes what the search returns with no error (a wrong flag name
  // once returned an entire portal's database as if it matched the query).
  // add-portal.md's contract requires a bogus flag to exit 1 with a JSON
  // error on stderr. parseFlags maps `-x` and `--x` to the same key, so this
  // one check covers both dash forms (ported from linkedin-search; upstream #426).
  const knownFlags = KNOWN_FLAGS[cmd]
  if (knownFlags) {
    for (const key of Object.keys(flags)) {
      if (key === "_" || knownFlags.has(key)) continue
      process.stderr.write(
        JSON.stringify({
          error: `unknown flag --${key} for '${cmd}' - flags are never silently ignored, because a discarded filter changes what the search returns; see --help for the supported flags`,
          code: "UNKNOWN_FLAG",
        }) + "\n",
      )
      return 1
    }
  }

  if (cmd === "search") {
    return runSearch()
  }

  if (cmd === "detail") {
    const id = (flags._ as string[])[1]
    if (!id) {
      process.stderr.write(
        JSON.stringify({ error: "detail requires an <id|url>", code: "NO_ID" }) +
          "\n",
      )
      return 1
    }
    const fmt = (flags.format as string) || "json"
    const opts: DetailOpts = {
      id,
      format: (fmt === "plain" ? "plain" : "json") as DetailOpts["format"],
    }
    return runDetail(opts)
  }

  process.stderr.write(
    JSON.stringify({ error: `Unknown command "${cmd}"`, code: "BAD_CMD" }) + "\n",
  )
  return 1
}

main().then((code) => process.exit(code))
