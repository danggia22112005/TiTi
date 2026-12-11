import { describe, expect, it } from "vitest";
import { parseMetricsArray, parseStringArray, serializeJson } from "@/lib/json";
import { signAdminToken, verifyAdminToken } from "@/lib/jwt";
import { checkRateLimit, clearRateLimitStore } from "@/lib/rate-limit";
import { formatDateTime, slugify } from "@/lib/cn";
import { isTransientDbError, withDbRetry } from "@/lib/prisma";

describe("Core Utility Modules", () => {
  describe("JSON helpers (SQLite/PostgreSQL portability)", () => {
    it("parses valid string arrays and handles malformed JSON gracefully", () => {
      expect(parseStringArray('["A","B"]')).toEqual(["A", "B"]);
      expect(parseStringArray("not-json")).toEqual([]);
      expect(parseStringArray(null)).toEqual([]);
      expect(parseStringArray('{"not":"array"}')).toEqual([]);
    });

    it("parses valid metrics arrays and filters malformed entries", () => {
      const raw = serializeJson([
        { label: "CTR", value: "9.4%", delta: "+3.8%" },
        { invalid: true },
      ]);
      expect(parseMetricsArray(raw)).toEqual([
        { label: "CTR", value: "9.4%", delta: "+3.8%" },
      ]);
      expect(parseMetricsArray("{bad")).toEqual([]);
    });
  });

  describe("JWT signing & verification", () => {
    it("signs and verifies a valid admin token", async () => {
      const token = await signAdminToken({
        sub: "admin-1",
        email: "admin@titistudio.com",
        name: "Studio Admin",
        role: "SUPER_ADMIN",
      });

      const verified = await verifyAdminToken(token);
      expect(verified).toEqual({
        sub: "admin-1",
        email: "admin@titistudio.com",
        name: "Studio Admin",
        role: "SUPER_ADMIN",
      });
    });

    it("returns null for invalid or tampered token", async () => {
      expect(await verifyAdminToken("invalid.jwt.token")).toBeNull();
    });
  });

  describe("Rate Limiter", () => {
    it("enforces sliding window limits and resets cleanly", () => {
      clearRateLimitStore();
      const key = "test-ip";
      expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
      expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
      const blocked = checkRateLimit(key, 2, 60_000);
      expect(blocked.allowed).toBe(false);
      expect(blocked.retryAfterSeconds).toBeGreaterThanOrEqual(1);
      clearRateLimitStore();
    });
  });

  describe("Formatting helpers", () => {
    it("slugifies Vietnamese and accented strings cleanly", () => {
      expect(slugify("Tăng trưởng Doanh thu 2026!")).toBe(
        "tang-truong-doanh-thu-2026"
      );
      expect(slugify("Đặt lịch Discovery Call")).toBe(
        "dat-lich-discovery-call"
      );
    });

    it("formats ISO dates safely and returns dash for invalid inputs", () => {
      expect(formatDateTime(null)).toBe("—");
      expect(formatDateTime("invalid-date")).toBe("—");
      expect(formatDateTime("2026-12-20T09:00:00.000Z")).not.toBe("—");
    });
  });

  describe("Neon DB Cold-Start Retry helper", () => {
    it("retries once on transient connection error and succeeds on 2nd attempt", async () => {
      let calls = 0;
      const result = await withDbRetry(
        async () => {
          calls++;
          if (calls === 1) {
            throw new Error("Can't reach database server (connection timeout)");
          }
          return "ok";
        },
        { retries: 1, delayMs: 20 }
      );
      expect(result).toBe("ok");
      expect(calls).toBe(2);
    });

    it("does not retry on non-transient errors", async () => {
      let calls = 0;
      expect(isTransientDbError(new Error("Invalid email or password"))).toBe(
        false
      );
      await expect(
        withDbRetry(
          async () => {
            calls++;
            throw new Error("Invalid email or password");
          },
          { retries: 1, delayMs: 20 }
        )
      ).rejects.toThrow("Invalid email or password");
      expect(calls).toBe(1);
    });
  });
});
