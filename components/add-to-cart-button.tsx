"use client";

import { Check, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useCart, type CartItem } from "@/components/cart-provider";

export function AddToCartButton({ item }: { item: CartItem }) {
  const { addItem, items } = useCart();
  const [added, setAdded] = useState(false);
  const exists = items.some(current => current.id === item.id);

  function handleAdd() {
    addItem(item);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <button type="button" className="btn-primary" onClick={handleAdd} aria-label={`أضف ${item.title} إلى السلة`}>
      {exists || added ? <Check size={16} /> : <ShoppingBag size={16} />}
      {exists || added ? "موجود في السلة" : "أضف إلى السلة"}
    </button>
  );
}
