import { describe, it, expect } from "vitest";
import { API_SITES } from "../apiSites";

describe("API_SITES config", () => {
  it("exports a non-empty array", () => {
    expect(Array.isArray(API_SITES)).toBe(true);
    expect(API_SITES.length).toBeGreaterThan(0);
  });

  it("each site has required key, api, and name fields", () => {
    for (const site of API_SITES) {
      expect(site).toHaveProperty("key");
      expect(site).toHaveProperty("api");
      expect(site).toHaveProperty("name");
      expect(typeof site.key).toBe("string");
      expect(typeof site.api).toBe("string");
      expect(typeof site.name).toBe("string");
    }
  });

  it("all keys are unique", () => {
    const keys = API_SITES.map((s) => s.key);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("all API URLs are valid URLs", () => {
    for (const site of API_SITES) {
      expect(() => new URL(site.api)).not.toThrow();
    }
  });

  it("contains the expected default sites", () => {
    const keys = API_SITES.map((s) => s.key);
    expect(keys).toContain("heimuer");
    expect(keys).toContain("wolong");
    expect(keys).toContain("jisu");
    expect(keys).toContain("ffzy5");
  });
});
