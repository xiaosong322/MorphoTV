import { describe, it, expect, beforeEach } from "vitest";
import { getSelectedApiSites, setSelectedApiSites } from "../apiSite";

describe("apiSite utils", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe("getSelectedApiSites", () => {
    it("returns first default site key when nothing is saved", () => {
      const result = getSelectedApiSites();
      expect(result).toEqual(["heimuer"]);
    });

    it("returns saved selection from localStorage", () => {
      localStorage.setItem(
        "selectedApiSites",
        JSON.stringify(["wolong", "jisu"])
      );
      const result = getSelectedApiSites();
      expect(result).toEqual(["wolong", "jisu"]);
    });

    it("returns empty array when empty array was saved", () => {
      localStorage.setItem("selectedApiSites", JSON.stringify([]));
      const result = getSelectedApiSites();
      expect(result).toEqual([]);
    });
  });

  describe("setSelectedApiSites", () => {
    it("persists the selection to localStorage", () => {
      setSelectedApiSites(["heimuer", "ffzy5"]);
      const stored = JSON.parse(localStorage.getItem("selectedApiSites")!);
      expect(stored).toEqual(["heimuer", "ffzy5"]);
    });

    it("overwrites a previous selection", () => {
      setSelectedApiSites(["wolong"]);
      setSelectedApiSites(["jisu"]);
      const stored = JSON.parse(localStorage.getItem("selectedApiSites")!);
      expect(stored).toEqual(["jisu"]);
    });
  });
});
