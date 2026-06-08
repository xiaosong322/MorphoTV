import { describe, it, expect, beforeEach, vi } from "vitest";
import { RouterUtils } from "../router";
import type { NavigateFunction } from "react-router-dom";

describe("RouterUtils", () => {
  let mockNavigate: NavigateFunction;

  beforeEach(() => {
    mockNavigate = vi.fn() as unknown as NavigateFunction;
    RouterUtils.init(mockNavigate);
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  });

  describe("init", () => {
    it("stores the navigate function for later use", () => {
      RouterUtils.navigateTo("/test");
      expect(mockNavigate).toHaveBeenCalledWith("/test");
    });
  });

  describe("navigateTo", () => {
    it("navigates to the given path", () => {
      RouterUtils.navigateTo("/search");
      expect(mockNavigate).toHaveBeenCalledWith("/search");
    });

    it("appends query params when provided", () => {
      RouterUtils.navigateTo("/search", { q: "hello", page: "2" });
      expect(mockNavigate).toHaveBeenCalledWith("/search?q=hello&page=2");
    });

    it("scrolls to top after navigation", () => {
      RouterUtils.navigateTo("/");
      expect(window.scrollTo).toHaveBeenCalledWith({ top: 0 });
    });

    it("logs error when not initialized", () => {
      // Force un-init by setting navigate to null via a fresh class trick
      // We access the private static through re-init with null-like value
      const spy = vi.spyOn(console, "error").mockImplementation(() => {});
      RouterUtils.init(null as unknown as NavigateFunction);
      RouterUtils.navigateTo("/test");
      expect(spy).toHaveBeenCalledWith(
        "RouterUtils not initialized. Please call RouterUtils.init() first."
      );
      spy.mockRestore();
    });
  });

  describe("goBack", () => {
    it("navigates with -1 to go back", () => {
      RouterUtils.goBack();
      expect(mockNavigate).toHaveBeenCalledWith(-1);
    });

    it("scrolls to top after going back", () => {
      RouterUtils.goBack();
      expect(window.scrollTo).toHaveBeenCalledWith({ top: 0 });
    });
  });

  describe("refresh", () => {
    it("navigates with 0 to refresh", () => {
      RouterUtils.refresh();
      expect(mockNavigate).toHaveBeenCalledWith(0);
    });

    it("scrolls to top after refresh", () => {
      RouterUtils.refresh();
      expect(window.scrollTo).toHaveBeenCalledWith({ top: 0 });
    });
  });
});
