import { describe, test, expect } from "bun:test"
import { runCLI, parseJSON } from "./helpers.js"

// Live (network) tests are gated behind LIVE_PORTAL_TESTS; CI runs the fixture/
// error-path tests only. Job boards block datacenter IPs, so a red build on a
// live test usually means "the runner was blocked today", not "the CLI is broken".
// Run live tests locally on demand:
//   LIVE_PORTAL_TESTS=1 bun test
const LIVE_PORTAL_TESTS = process.env.LIVE_PORTAL_TESTS === "1"

interface SearchResult {
  meta: { count: number; page: number }
  results: Array<{
    id: string
    title: string
    company: string | null
    location: string | null
    date: string | null
    url: string
    keywords: string[]
  }>
}

test("search with a bogus missing-criteria call exits 1 with JSON error on stderr", async () => {
  const res = await runCLI(["search"])
  expect(res.exitCode).toBe(1)
  expect(res.stdout).toBe("")
  const err = JSON.parse(res.stderr)
  expect(err.code).toBe("NO_CRITERIA")
})

test("bad flag value exits 1 with a JSON error", async () => {
  const res = await runCLI(["search", "-q", "backend", "--page", "abc"])
  expect(res.exitCode).toBe(1)
  const err = JSON.parse(res.stderr)
  expect(err.code).toBe("BAD_ARG")
})

describe.skipIf(!LIVE_PORTAL_TESTS)("instahyre CLI live search (network)", () => {
  test("search returns real results with populated id/title/url", async () => {
    const res = await runCLI(["search", "-q", "backend developer", "--limit", "5"])
    expect(res.exitCode).toBe(0)
    const data = parseJSON<SearchResult>(res)
    expect(data.results.length).toBeGreaterThan(0)
    for (const job of data.results) {
      expect(job.id).toBeTruthy()
      expect(job.title).toBeTruthy()
      expect(job.url).toContain("instahyre.com")
    }
  }, 30000)

  test("detail returns a readable description for a search result", async () => {
    const search = await runCLI(["search", "-q", "backend developer", "--limit", "3"])
    const data = parseJSON<SearchResult>(search)
    const id = data.results[0]?.id
    expect(id).toBeTruthy()
    const res = await runCLI(["detail", id!, "--format", "plain"])
    expect(res.exitCode).toBe(0)
    expect(res.stdout.length).toBeGreaterThan(40)
    expect(res.stdout).not.toContain("<html>")
    expect(res.stdout).not.toContain("</p>")
  }, 30000)
})
