import { describe, expect, it } from "vitest";
import { stockLabel, stockStatus } from "@/lib/stock";

describe("stockStatus", () => {
  it("is out at zero or below", () => {
    expect(stockStatus(0, 5)).toBe("out");
    expect(stockStatus(-2, 5)).toBe("out");
  });

  it("is low up to and including the threshold", () => {
    expect(stockStatus(1, 5)).toBe("low");
    expect(stockStatus(5, 5)).toBe("low");
  });

  it("is healthy above the threshold", () => {
    expect(stockStatus(6, 5)).toBe("healthy");
  });
});

describe("stockLabel", () => {
  it("writes the label shoppers see", () => {
    expect(stockLabel(0, 5)).toBe("Out of Stock");
    expect(stockLabel(3, 5)).toBe("Only 3 left");
    expect(stockLabel(40, 5)).toBe("In Stock");
  });
});
