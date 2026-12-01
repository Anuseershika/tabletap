import { useReducer, useEffect, useCallback } from "react";

const STORAGE_KEY = "tabletap_cart";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // quota exceeded or private-browsing restriction — silently ignore
  }
}

// ---------------------------------------------------------------------------
// Reducer
// ---------------------------------------------------------------------------
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.find((i) => i.id === action.payload.id);
      if (existing) {
        return state.map((i) =>
          i.id === action.payload.id
            ? { ...i, quantity: i.quantity + (action.payload.quantity ?? 1) }
            : i
        );
      }
      return [
        ...state,
        { ...action.payload, quantity: action.payload.quantity ?? 1 },
      ];
    }
    case "REMOVE_ITEM":
      return state.filter((i) => i.id !== action.payload);

    case "UPDATE_QTY": {
      const { id, quantity } = action.payload;
      if (quantity < 1) return state.filter((i) => i.id !== id);
      return state.map((i) => (i.id === id ? { ...i, quantity } : i));
    }

    case "CLEAR":
      return [];

    default:
      return state;
  }
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------
export function useCart() {
  const [items, dispatch] = useReducer(cartReducer, [], loadCart);

  // Persist on every change
  useEffect(() => {
    saveCart(items);
  }, [items]);

  // Stable dispatch wrappers — these never need to close over `items`
  // so they're safe to memoize with an empty dep array.
  const addItem = useCallback((item) => {
    dispatch({ type: "ADD_ITEM", payload: item });
  }, []);

  const removeItem = useCallback((id) => {
    dispatch({ type: "REMOVE_ITEM", payload: id });
  }, []);

  const updateQty = useCallback((id, quantity) => {
    dispatch({ type: "UPDATE_QTY", payload: { id, quantity } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR" });
  }, []);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return { items, dispatch, addItem, removeItem, updateQty, clearCart, totalItems, totalPrice };
}
