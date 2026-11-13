import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

describe("offline service worker behavior (static guarantees)", () => {
  const sw = fs.readFileSync(path.join(process.cwd(), "public", "raksha-offline-sw.js"), "utf8");

  it("uses a deliberate owned cache prefix/version and cleans up only owned obsolete caches", () => {
    expect(sw).toContain("const CACHE_PREFIX = 'raksha-offline-brain-';");
    expect(sw).toContain("const CACHE_VERSION = 'raksha-offline-brain-v1';");
    expect(sw).toContain("key.startsWith(CACHE_PREFIX) && key !== CACHE_VERSION");
  });

  it("excludes sensitive/API/Gemini requests and non-GET submissions from caching", () => {
    expect(sw).toContain("'/api/ai-intelligence'");
    expect(sw).toContain("url.pathname.startsWith('/api/')");
    expect(sw).toContain("request.method !== 'GET'");
    expect(sw).toContain("isSensitiveOrExcluded");
  });

  it("provides a safe offline navigation fallback and precaches offline shell/protocol data", () => {
    expect(sw).toContain("OFFLINE_SHELL_URL");
    expect(sw).toContain("PROTOCOLS_URL");
    expect(sw).toContain("PRECACHE_URLS");
    expect(sw).toContain("Offline content is not yet available");
    expect(sw).toContain("Call 112");
  });
});
