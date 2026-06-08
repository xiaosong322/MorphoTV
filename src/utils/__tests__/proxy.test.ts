import { describe, it, expect, beforeEach, vi } from "vitest";
import { createProxyUrl, fetchWithProxy } from "../proxy";

describe("proxy utils", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe("createProxyUrl", () => {
    it("builds a proxy URL by encoding the target URL", () => {
      localStorage.setItem("PROXY_BASE_URL", "https://proxy.example.com/proxy/");
      const result = createProxyUrl("https://api.example.com/data?q=test");
      expect(result).toBe(
        "https://proxy.example.com/proxy/" +
          encodeURIComponent("https://api.example.com/data?q=test")
      );
    });

    it("throws when PROXY_BASE_URL is not set", () => {
      expect(() => createProxyUrl("https://target.com")).toThrow(
        "代理地址未初始化"
      );
    });

    it("handles empty target URL", () => {
      localStorage.setItem("PROXY_BASE_URL", "https://proxy.example.com/proxy/");
      const result = createProxyUrl("");
      expect(result).toBe("https://proxy.example.com/proxy/");
    });

    it("preserves the base URL trailing slash", () => {
      localStorage.setItem("PROXY_BASE_URL", "http://localhost:8080/proxy/");
      const result = createProxyUrl("https://httpbin.org/get");
      expect(result.startsWith("http://localhost:8080/proxy/")).toBe(true);
    });
  });

  describe("fetchWithProxy", () => {
    it("calls fetch with the proxied URL", async () => {
      localStorage.setItem("PROXY_BASE_URL", "https://proxy.example.com/proxy/");
      const mockFetch = vi.fn().mockResolvedValue(new Response("ok"));
      vi.stubGlobal("fetch", mockFetch);

      await fetchWithProxy("https://api.example.com/search");

      expect(mockFetch).toHaveBeenCalledWith(
        "https://proxy.example.com/proxy/" +
          encodeURIComponent("https://api.example.com/search"),
        undefined
      );

      vi.unstubAllGlobals();
    });

    it("forwards request options to fetch", async () => {
      localStorage.setItem("PROXY_BASE_URL", "https://proxy.example.com/proxy/");
      const mockFetch = vi.fn().mockResolvedValue(new Response("ok"));
      vi.stubGlobal("fetch", mockFetch);

      const options: RequestInit = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      };

      await fetchWithProxy("https://api.example.com/search", options);

      expect(mockFetch).toHaveBeenCalledWith(
        expect.any(String),
        options
      );

      vi.unstubAllGlobals();
    });
  });
});
