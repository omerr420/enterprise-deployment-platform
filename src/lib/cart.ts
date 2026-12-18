import type { CartItem, Product } from "@/types/product";

export function addToCart(
  cart: CartItem[],
  product: Product,
): CartItem[] {
  const existingItem = cart.find(
    (item) => item.product.id === product.id,
  );

  if (existingItem) {
    return cart.map((item) =>
      item.product.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item,
    );
  }

  return [...cart, { product, quantity: 1 }];
}

export function removeFromCart(
  cart: CartItem[],
  productId: number,
): CartItem[] {
  return cart.filter((item) => item.product.id !== productId);
}

export function getCartTotal(cart: CartItem[]): number {
  return cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );
}

export function getCartCount(cart: CartItem[]): number {
  return cart.reduce((count, item) => count + item.quantity, 0);
}