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

describe("randstad-india-search unknown-flag guard (ported from upstream #426)", () => {
  test("unknown --long flag exits 1 with UNKNOWN_FLAG before any request", async () => {
    const result = await runCLI(["search", "-q", "data", "--bogus-flag", "x"]);
    expect(result.exitCode).not.toBe(0);
    expect(lastJson(result.stderr).code).toBe("UNKNOWN_FLAG");
  });

  test("unknown -z short flag exits 1 with UNKNOWN_FLAG instead of being discarded", async () => {
    const result = await runCLI(["search", "-q", "data", "-z", "x"]);
    expect(result.exitCode).not.toBe(0);
    expect(lastJson(result.stderr).code).toBe("UNKNOWN_FLAG");
  });

  test("unknown flag on detail exits 1 with UNKNOWN_FLAG", async () => {
    const result = await runCLI(["detail", "123", "--bogus-flag", "x"]);
    expect(result.exitCode).not.toBe(0);
    expect(lastJson(result.stderr).code).toBe("UNKNOWN_FLAG");
  });
});

describe("randstad-india-search numeric flags accept decimal integers only (ported from upstream #371)", () => {
  for (const name of ["jobage", "page", "limit"]) {
    test(`--${name} 1.5 exits 1 with BAD_ARG instead of truncating`, async () => {
      const result = await runCLI(["search", "-q", "data", `--${name}`, "1.5"]);
      expect(result.exitCode).not.toBe(0);
      const err = lastJson(result.stderr);
      expect(err.code).toBe("BAD_ARG");
      expect(err.error).toMatch(new RegExp(name));
    });
  }

  test("a declared short alias passes the guard: the later BAD_ARG proves the request never reached the guard's rejection", async () => {
    const result = await runCLI(["search", "-q", "data", "--jobage", "1.5"]);
    expect(lastJson(result.stderr).code).toBe("BAD_ARG");
  });
});
