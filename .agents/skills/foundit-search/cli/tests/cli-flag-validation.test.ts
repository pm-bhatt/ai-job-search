import { describe, test, expect } from "bun:test";
import { runCLI } from "./helpers";

// Network-free: every assertion here fires before any request is made. The
// unknown-flag guard runs before the command branch, and numeric validation
// returns before the search runs, so a failing case proves the guard, not
// the portal.

function lastJson(stderr: string): { error?: string; code?: string } {
  const line = stderr.trim().split("\n").pop() ?? "";
  try {
    return JSON.parse(line);
  } catch {
    return {};
  }
}

describe("foundit-search unknown-flag guard (ported from upstream #426)", () => {
  test("search stays SEARCH_UNSUPPORTED whatever flags it is given: the guard is detail-only here", async () => {
    const result = await runCLI(["search", "--bogus-flag", "x"]);
    expect(result.exitCode).not.toBe(0);
    expect(lastJson(result.stderr).code).toBe("SEARCH_UNSUPPORTED");
  });

  test("unknown flag on detail exits 1 with UNKNOWN_FLAG", async () => {
    const result = await runCLI(["detail", "123", "--bogus-flag", "x"]);
    expect(result.exitCode).not.toBe(0);
    expect(lastJson(result.stderr).code).toBe("UNKNOWN_FLAG");
  });
});
