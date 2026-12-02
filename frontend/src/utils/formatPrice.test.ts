import { describe, expect, it } from "vitest";
import { formatPrice } from "./formatPrice";

describe("formatPrice", () => {
  it("форматирует целое число в российском формате", () => {
    expect(formatPrice(1500)).toBe("1 500 ₽");
  });

  it("форматирует число с дробной частью", () => {
    expect(formatPrice(1500.5)).toBe("1 500,5 ₽");
  });

  it("возвращает нулевую стоимость", () => {
    expect(formatPrice(0)).toBe("0 ₽");
  });

  it("форматирует отрицательное число", () => {
    expect(formatPrice(-500)).toBe("-500 ₽");
  });
});