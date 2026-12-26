import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { runSync } from "../../src/cli/sync.js";

describe("runSync --source validation", () => {
  let errorSpy: ReturnType<typeof vi.spyOn>;
  let originalExitCode: number | undefined;

  beforeEach(() => {
    errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    originalExitCode = process.exitCode as number | undefined;
    process.exitCode = undefined;
  });

  afterEach(() => {
    errorSpy.mockRestore();
    process.exitCode = originalExitCode;
  });

  it("exits non-zero and names supported values for an unknown --source", async () => {
    await runSync({ source: "api" });
    expect(process.exitCode).toBe(1);
    const msg: string = errorSpy.mock.calls[0][0] as string;
    expect(msg).toMatch(/cache/);
  });

  it("exits non-zero for --source all (previously silently ignored)", async () => {
    await runSync({ source: "all" });
    expect(process.exitCode).toBe(1);
    const msg: string = errorSpy.mock.calls[0][0] as string;
    expect(msg).toMatch(/cache/);
  });
});
