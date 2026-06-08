import { describe, it, expect, vi, afterEach } from "vitest";
import { formatRelativeTime, getPlatformByUrl, extractJson } from "../search-helpers";

describe("search-helpers", () => {
  describe("formatRelativeTime", () => {
    afterEach(() => {
      vi.useRealTimers();
    });

    it('returns "刚刚" for timestamps less than 60 seconds ago', () => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date("2025-06-01T12:01:00Z"));
      expect(formatRelativeTime("2025-06-01T12:00:30Z")).toBe("刚刚");
    });

    it("returns minutes for timestamps 1-59 minutes ago", () => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date("2025-06-01T12:30:00Z"));
      expect(formatRelativeTime("2025-06-01T12:00:00Z")).toBe("30分钟前");
    });

    it("returns hours for timestamps 1-23 hours ago", () => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date("2025-06-01T17:00:00Z"));
      expect(formatRelativeTime("2025-06-01T12:00:00Z")).toBe("5小时前");
    });

    it("returns days for timestamps 1-29 days ago", () => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date("2025-06-10T12:00:00Z"));
      expect(formatRelativeTime("2025-06-01T12:00:00Z")).toBe("9天前");
    });

    it("returns months for timestamps 1-11 months ago", () => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date("2025-09-01T12:00:00Z"));
      expect(formatRelativeTime("2025-06-01T12:00:00Z")).toBe("3个月前");
    });

    it("returns years for timestamps >= 12 months ago", () => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date("2027-06-01T12:00:00Z"));
      expect(formatRelativeTime("2025-06-01T12:00:00Z")).toBe("2年前");
    });
  });

  describe("getPlatformByUrl", () => {
    it.each([
      ["https://www.alipan.com/s/abc123", "阿里云网盘"],
      ["https://www.aliyundrive.com/s/abc", "阿里云网盘"],
      ["https://pan.quark.cn/s/abc123", "夸克网盘"],
      ["https://pan.baidu.com/s/abc123", "百度网盘"],
      ["https://cloud.189.cn/t/abc123", "天翼云网盘"],
      ["https://pan.xunlei.com/s/abc123", "迅雷云盘"],
      ["https://www.123865.com/s/abc123", "123云盘"],
      ["https://www.123684.com/s/abc123", "123云盘"],
      ["https://www.123912.com/s/abc123", "123云盘"],
      ["https://caiyun.139.com/m/abc123", "移动云盘"],
      ["https://drive.uc.cn/s/abc123", "UC网盘"],
    ])("detects %s as %s", (url, expected) => {
      expect(getPlatformByUrl(url)).toBe(expected);
    });

    it("returns hostname for unknown platforms", () => {
      expect(getPlatformByUrl("https://drive.google.com/file/abc")).toBe(
        "drive.google.com"
      );
    });

    it('returns "未知平台" for invalid URLs', () => {
      expect(getPlatformByUrl("not-a-url")).toBe("未知平台");
    });
  });

  describe("extractJson", () => {
    it("extracts JSON from markdown code block with json tag", () => {
      const input = '```json\n{"key": "value"}\n```';
      expect(extractJson(input)).toEqual({ key: "value" });
    });

    it("extracts JSON from markdown code block without json tag", () => {
      const input = '```\n{"key": "value"}\n```';
      expect(extractJson(input)).toEqual({ key: "value" });
    });

    it("parses raw JSON string directly", () => {
      const input = '{"key": "value"}';
      expect(extractJson(input)).toEqual({ key: "value" });
    });

    it("returns null for invalid JSON in code block", () => {
      const input = "```json\nnot valid json\n```";
      expect(extractJson(input)).toBeNull();
    });

    it("returns null for non-JSON plain text", () => {
      expect(extractJson("just some text")).toBeNull();
    });

    it("handles complex nested JSON in code blocks", () => {
      const input =
        '```json\n{"channel_name": "test", "resources": [{"title": "Movie A"}]}\n```';
      const result = extractJson(input);
      expect(result).toEqual({
        channel_name: "test",
        resources: [{ title: "Movie A" }],
      });
    });
  });
});
