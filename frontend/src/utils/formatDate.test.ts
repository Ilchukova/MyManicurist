import { describe, expect, it } from "vitest";
import { formatDate } from "./formatDate";

describe("formatDate", () => {
  it("возвращает исходную дату", () => {
    expect(formatDate("2026-11-30")).toBe("2026-11-30");
  });

  it("возвращает дату с временем", () => {
    expect(formatDate("2026-11-30T15:30:00")).toBe(
      "2026-11-30T15:30:00"
    );
  });

  it("возвращает пустую строку", () => {
    expect(formatDate("")).toBe("");
  });
});