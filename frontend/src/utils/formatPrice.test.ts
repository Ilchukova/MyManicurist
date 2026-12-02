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

  it("форматирует большую сумму с разделением разрядов", () => {
    expect(formatPrice(1250000)).toBe("1 250 000 ₽");
  });

  it("сохраняет три знака после запятой", () => {
    expect(formatPrice(1500.123)).toBe("1 500,123 ₽");
  });
});