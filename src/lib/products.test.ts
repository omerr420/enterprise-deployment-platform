import { describe, it, expect } from "vitest";
import { products, getProductById } from "./products";

describe("Products", () => {
  it("should return all products", () => {
    expect(products.length).toBeGreaterThan(0);
  });

  it("should find a product by ID", () => {
    const product = getProductById(1);
    expect(product?.id).toBe(1);
  });

  it("should return undefined for an unknown ID", () => {
    expect(getProductById(999)).toBeUndefined();
  });
});