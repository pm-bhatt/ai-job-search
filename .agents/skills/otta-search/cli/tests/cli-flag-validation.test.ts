import { describe, test, expect } from "bun:test";
import { runCLI } from "./helpers";

function parsedStderr(stderr: string): { error?: string; code?: string } {
  try {
    return JSON.parse(stderr);
  } catch {
    return {};
  }
}

describe("otta CLI flag validation", () => {
  describe("--jobage NaN validation", () => {
    test("non-numeric string exits 1 with BAD_ARG", async () => {
      const result = await runCLI(["search", "-q", "data", "--jobage", "foo"]);
      expect(result.exitCode).not.toBe(0);
      const err = parsedStderr(result.stderr);
      expect(err.code).toBe("BAD_ARG");
      expect(err.error).toMatch(/jobage/);
    });

    test("valid integer passes validation", async () => {
      const result = await runCLI(["search", "-q", "data", "--jobage", "7", "--limit", "1"]);
      const err = parsedStderr(result.stderr);
      expect(err.code).not.toBe("BAD_ARG");
    });

    test("zero is accepted (falsy int should not be treated as missing)", async () => {
      const result = await runCLI(["search", "-q", "data", "--jobage", "0", "--limit", "1"]);
      const err = parsedStderr(result.stderr);
      expect(err.code).not.toBe("BAD_ARG");
    });
  });

  describe("--page NaN validation", () => {
    test("non-numeric string exits 1 with BAD_ARG", async () => {
      const result = await runCLI(["search", "-q", "data", "--page", "abc"]);
      expect(result.exitCode).not.toBe(0);
      const err = parsedStderr(result.stderr);
      expect(err.code).toBe("BAD_ARG");
      expect(err.error).toMatch(/page/);
    });
  });

  describe("--limit NaN validation", () => {
    test("non-numeric string exits 1 with BAD_ARG", async () => {
      const result = await runCLI(["search", "-q", "data", "--limit", "xyz"]);
      expect(result.exitCode).not.toBe(0);
      const err = parsedStderr(result.stderr);
      expect(err.code).toBe("BAD_ARG");
      expect(err.error).toMatch(/limit/);
    });
  });

  describe("command validation", () => {
    test("unknown command exits 1 with BAD_CMD", async () => {
      const result = await runCLI(["frobnicate"]);
      expect(result.exitCode).not.toBe(0);
      const err = parsedStderr(result.stderr);
      expect(err.code).toBe("BAD_CMD");
    });

    test("detail with no id exits 1 with NO_ID", async () => {
      const result = await runCLI(["detail"]);
      expect(result.exitCode).not.toBe(0);
      const err = parsedStderr(result.stderr);
      expect(err.code).toBe("NO_ID");
    });
  });
});

// Appended by the 2026-09-05 upstream sync. Parses the LAST stderr line so an
// earlier warning line cannot mask the JSON error.
function lastJsonLine(stderr: string): { error?: string; code?: string } {
  const line = stderr.trim().split("\n").pop() ?? "";
  try {
    return JSON.parse(line);
  } catch {
    return {};
  }
}

describe("otta-search unknown-flag guard (ported from upstream #426)", () => {
  test("unknown --long flag exits 1 with UNKNOWN_FLAG before any request", async () => {
    const result = await runCLI(["search", "-q", "data", "--bogus-flag", "x"]);
    expect(result.exitCode).not.toBe(0);
    expect(lastJsonLine(result.stderr).code).toBe("UNKNOWN_FLAG");
  });

  test("unknown -z short flag exits 1 with UNKNOWN_FLAG instead of being discarded", async () => {
    const result = await runCLI(["search", "-q", "data", "-z", "x"]);
    expect(result.exitCode).not.toBe(0);
    expect(lastJsonLine(result.stderr).code).toBe("UNKNOWN_FLAG");
  });

  test("unknown flag on detail exits 1 with UNKNOWN_FLAG", async () => {
    const result = await runCLI(["detail", "123", "--bogus-flag", "x"]);
    expect(result.exitCode).not.toBe(0);
    expect(lastJsonLine(result.stderr).code).toBe("UNKNOWN_FLAG");
  });
});

describe("otta-search numeric flags accept decimal integers only (ported from upstream #371)", () => {
  for (const name of ["jobage", "page", "limit"]) {
    test(`--${name} 1.5 exits 1 with BAD_ARG instead of truncating`, async () => {
      const result = await runCLI(["search", "-q", "data", `--${name}`, "1.5"]);
      expect(result.exitCode).not.toBe(0);
      const err = lastJsonLine(result.stderr);
      expect(err.code).toBe("BAD_ARG");
      expect(err.error).toMatch(new RegExp(name));
    });
  }

  test("a declared short alias passes the guard: the later BAD_ARG proves the request never reached the guard's rejection", async () => {
    const result = await runCLI(["search", "-q", "data", "--jobage", "1.5"]);
    expect(lastJsonLine(result.stderr).code).toBe("BAD_ARG");
  });
});
