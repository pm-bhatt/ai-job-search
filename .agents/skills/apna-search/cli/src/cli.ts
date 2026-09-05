#!/usr/bin/env bun
// Self-contained CLI for searching jobs on apna.co (India's blue-collar / entry-level
// job board). Reads apna's public server-rendered listing pages and schema.org job
// detail pages — no authentication, no API key, zero runtime dependencies.

import { runSearch, type SearchOpts } from "./commands/search.js"
import { runDetail, type DetailOpts } from "./commands/detail.js"

interface Flags {
  _: string[]
  [k: string]: string | boolean | string[]
}

function parseFlags(argv: string[]): Flags {
  const flags: Flags = { _: [] }
  const alias: Record<string, string> = { q: "query", l: "location", n: "limit" }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a.startsWith("--") || a.startsWith("-")) {
      const key = alias[a.replace(/^-+/, "")] ?? a.replace(/^-+/, "")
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

const HELP = `apna-cli — search jobs on apna.co (India)

USAGE
  bun run src/cli.ts search -q "<role>" [-l "<city>"] [flags]
  bun run src/cli.ts detail <id|url> [--format json|plain]

SEARCH FLAGS
  --query, -q <text>      Role/keyword, e.g. "delivery executive", "telecaller". Recommended.
  --location, -l <text>   City, e.g. "Delhi", "Mumbai", "Bengaluru". Optional (defaults all-India).
  --jobage <days>         Posted within N days (client-side filter on posting date). Default: all.
  --page <n>              1-indexed page (25 results/page). Default 1.
  --limit, -n <n>         Cap results emitted (client-side).
  --format <fmt>          json (default) | table | plain.

EXAMPLES
  bun run src/cli.ts search -q "delivery executive" -l "Delhi" --format table
  bun run src/cli.ts search -q "telecaller" -l "Mumbai" --limit 10 --format table
  bun run src/cli.ts search -q "driver" -l "Bengaluru" --jobage 7 --format table
  bun run src/cli.ts search -q "data entry" --format table
  bun run src/cli.ts detail 276594032 --format plain

Data comes from apna.co's public web pages. apna has no public free-text search, so
--query is resolved to apna's nearest job category/department and then narrowed by
keyword. Keep volume low.
`

// Long-form flag names each command accepts (parseFlags resolves the short
// aliases to these before validation). "help"/"h" pass so `<cmd> --help`
// still prints usage. Derived from the keys each branch reads; extend it when
// adding a flag, or the guard below rejects the new flag as unknown.
const KNOWN_FLAGS: Record<string, Set<string>> = {
  search: new Set(["format", "h", "help", "jobage", "limit", "location", "page", "query"]),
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
    const parseIntFlag = (name: string, raw: string | boolean | string[]): number | null => {
      const text = typeof raw === "string" ? raw.trim() : ""
      // Decimal integers only: parseInt truncated "1.5" to 1 and "0.5" to 0, so a
      // fractional value silently changed the filter instead of failing (upstream #371).
      const val = /^-?\d+$/.test(text) ? Number(text) : NaN
      if (!Number.isInteger(val)) {
        process.stderr.write(
          JSON.stringify({ error: `--${name} must be a whole number, got "${raw}"`, code: "BAD_ARG" }) + "\n",
        )
        return null
      }
      return val
    }

    if (flags.jobage !== undefined) {
      const v = parseIntFlag("jobage", flags.jobage)
      if (v === null) return 1
      flags.jobage = String(v)
    }
    if (flags.page !== undefined) {
      const v = parseIntFlag("page", flags.page)
      if (v === null) return 1
      flags.page = String(v)
    }
    if (flags.limit !== undefined) {
      const v = parseIntFlag("limit", flags.limit)
      if (v === null) return 1
      flags.limit = String(v)
    }

    const query = typeof flags.query === "string" ? flags.query : undefined
    const location = typeof flags.location === "string" ? flags.location : undefined
    if (!query && !location) {
      process.stderr.write(
        JSON.stringify({
          error: 'provide at least --query/-q (e.g. -q "delivery executive") or --location/-l (e.g. -l "Delhi")',
          code: "NO_CRITERIA",
        }) + "\n",
      )
      return 1
    }

    const fmt = (flags.format as string) || "json"
    const opts: SearchOpts = {
      query,
      location,
      jobage: flags.jobage ? parseInt(flags.jobage as string, 10) : 9999,
      page: flags.page ? Math.max(1, parseInt(flags.page as string, 10)) : 1,
      limit: flags.limit ? parseInt(flags.limit as string, 10) : undefined,
      format: (["json", "table", "plain"].includes(fmt) ? fmt : "json") as SearchOpts["format"],
    }
    return runSearch(opts)
  }

  if (cmd === "detail") {
    const id = (flags._ as string[])[1]
    if (!id) {
      process.stderr.write(JSON.stringify({ error: "detail requires an <id|url>", code: "NO_ID" }) + "\n")
      return 1
    }
    const fmt = (flags.format as string) || "json"
    const opts: DetailOpts = {
      id,
      format: (fmt === "plain" ? "plain" : "json") as DetailOpts["format"],
    }
    return runDetail(opts)
  }

  process.stderr.write(JSON.stringify({ error: `Unknown command "${cmd}"`, code: "BAD_CMD" }) + "\n")
  return 1
}

main().then((code) => process.exit(code))
