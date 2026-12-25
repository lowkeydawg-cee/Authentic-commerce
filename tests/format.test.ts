import { describe, expect, it } from "vitest";
import { formatMoney, orderReference, slugify, uid } from "@/lib/format";

describe("formatMoney", () => {
  it("shows RWF with no decimals", () => {
    expect(formatMoney(15000, "RWF")).toMatch(/^RWF\s?15,000$/);
  });

  it("shows other currencies with two decimals", () => {
    expect(formatMoney(12.5, "USD")).toMatch(/12\.50$/);
  });

  it("does not throw on an unknown currency code", () => {
    expect(() => formatMoney(1000, "not-a-currency")).not.toThrow();
  });
});

describe("slugify", () => {
  it("lowercases and joins words with dashes", () => {
    expect(slugify("Leather Weekender Bag")).toBe("leather-weekender-bag");
  });

  it("strips punctuation and edge dashes", () => {
    expect(slugify("  --Café & Co.!  ")).toBe("caf-co");
  });
});

describe("ids", () => {
  it("prefixes unique ids", () => {
    const a = uid("prod");
    expect(a.startsWith("prod-")).toBe(true);
    expect(a).not.toBe(uid("prod"));
  });

  it("builds order references in the AC- format", () => {
    expect(orderReference()).toMatch(/^AC-[0-9A-Z]{5}[0-9A-Z]{3}$/);
  });
});
