import { beforeEach, describe, expect, it } from "vitest";
import { useCart } from "@/store/cart";

beforeEach(() => {
  localStorage.clear();
  useCart.setState({ lines: [], open: false, checkoutOpen: false });
});

describe("cart", () => {
  it("adds items and merges repeat adds into one line", () => {
    const cart = useCart.getState();
    expect(cart.add("p1", 10, 2)).toBe(2);
    expect(useCart.getState().add("p1", 10, 3)).toBe(3);
    expect(useCart.getState().lines).toEqual([{ productId: "p1", quantity: 5 }]);
  });

  it("never adds more than the stock available", () => {
    useCart.getState().add("p1", 3, 2);
    const added = useCart.getState().add("p1", 3, 5);
    expect(added).toBe(1);
    expect(useCart.getState().lines[0].quantity).toBe(3);
  });

  it("adds nothing when the line is already at the limit", () => {
    useCart.getState().add("p1", 2, 2);
    expect(useCart.getState().add("p1", 2, 1)).toBe(0);
  });

  it("clamps a manual quantity change and removes the line at zero", () => {
    useCart.getState().add("p1", 10, 1);
    useCart.getState().setQuantity("p1", 99, 4);
    expect(useCart.getState().lines[0].quantity).toBe(4);
    useCart.getState().setQuantity("p1", 0, 4);
    expect(useCart.getState().lines).toEqual([]);
  });

  it("reduces lines to live stock and reports which changed", () => {
    useCart.getState().add("p1", 10, 5);
    useCart.getState().add("p2", 10, 2);
    const reduced = useCart.getState().reconcile(new Map([["p1", 2], ["p2", 0]]));
    expect(reduced.sort()).toEqual(["p1", "p2"]);
    expect(useCart.getState().lines).toEqual([{ productId: "p1", quantity: 2 }]);
  });

  it("leaves the cart alone when stock covers every line", () => {
    useCart.getState().add("p1", 10, 2);
    expect(useCart.getState().reconcile(new Map([["p1", 10]]))).toEqual([]);
    expect(useCart.getState().lines).toEqual([{ productId: "p1", quantity: 2 }]);
  });

  it("closes the drawer when checkout opens", () => {
    useCart.getState().setOpen(true);
    useCart.getState().setCheckoutOpen(true);
    expect(useCart.getState().open).toBe(false);
    expect(useCart.getState().checkoutOpen).toBe(true);
  });

  it("remembers only the lines in storage", () => {
    useCart.getState().add("p1", 10, 1);
    useCart.getState().setOpen(true);
    const saved = JSON.parse(localStorage.getItem("authentic-commerce:cart:v1") as string);
    expect(saved.state).toEqual({ lines: [{ productId: "p1", quantity: 1 }] });
  });
});
