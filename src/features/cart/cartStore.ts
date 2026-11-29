import type { CartLine } from "@/entities/CartLine";
import { readStorage, subscribe, writeStorage } from "@/lib/storage";
import { useSyncExternalStore } from "@koniwa/core";

export const MAX_QTY = 10;

const clampQty = (qty: number) =>
  Math.min(Math.max(Math.floor(qty), 0), MAX_QTY);

export const getCart = () => readStorage<CartLine[]>("cart", []);

// update tại chỗ để list khỏi nhảy vị trí
export const setQty = (productId: string, qty: number) => {
  const nextQty = clampQty(qty);
  const cart = getCart();

  if (nextQty <= 0) {
    writeStorage(
      "cart",
      cart.filter((line) => line.productId !== productId),
    );
    return;
  }

  const exists = cart.some((line) => line.productId === productId);
  const nextCart = exists
    ? cart.map((line) =>
        line.productId === productId ? { ...line, qty: nextQty } : line,
      )
    : [...cart, { productId, qty: nextQty }];
  writeStorage("cart", nextCart);
};

export const addToCart = (productId: string, qty = 1) => {
  const currentQty =
    getCart().find((line) => line.productId === productId)?.qty ?? 0;
  setQty(productId, currentQty + qty);
};

export const clearCart = () => writeStorage("cart", []);

export const useCart = () => useSyncExternalStore(subscribe, getCart);
