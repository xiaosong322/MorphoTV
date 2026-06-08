import { describe, it, expect, vi, afterEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useToast } from "../use-toast";

describe("useToast", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("starts with an empty toasts array", () => {
    const { result } = renderHook(() => useToast());
    expect(result.current.toasts).toEqual([]);
  });

  it("adds a toast when toast() is called", () => {
    const { result } = renderHook(() => useToast());
    act(() => {
      result.current.toast({ title: "Hello" });
    });
    expect(result.current.toasts).toHaveLength(1);
    expect(result.current.toasts[0].title).toBe("Hello");
  });

  it("adds a toast with description and variant", () => {
    const { result } = renderHook(() => useToast());
    act(() => {
      result.current.toast({
        title: "Error",
        description: "Something went wrong",
        variant: "destructive",
      });
    });
    expect(result.current.toasts[0].description).toBe("Something went wrong");
    expect(result.current.toasts[0].variant).toBe("destructive");
  });

  it("removes toast after the specified duration", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useToast());

    act(() => {
      result.current.toast({ title: "Quick", duration: 1000 });
    });
    expect(result.current.toasts).toHaveLength(1);

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(result.current.toasts).toHaveLength(0);
  });

  it("uses default duration of 3000ms", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useToast());

    act(() => {
      result.current.toast({ title: "Default" });
    });
    expect(result.current.toasts).toHaveLength(1);

    act(() => {
      vi.advanceTimersByTime(2999);
    });
    expect(result.current.toasts).toHaveLength(1);

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(result.current.toasts).toHaveLength(0);
  });

  it("supports multiple toasts at once", () => {
    const { result } = renderHook(() => useToast());
    act(() => {
      result.current.toast({ title: "Toast 1" });
      result.current.toast({ title: "Toast 2" });
    });
    expect(result.current.toasts).toHaveLength(2);
  });
});
