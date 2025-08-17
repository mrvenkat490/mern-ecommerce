import React, { createContext, useContext, useReducer, useMemo } from "react";

const CartContext = createContext();

const initialState = {
  items: [], // { _id, name, price, qty }
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existing = state.items.find(i => i._id === action.item._id);
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i._id === action.item._id ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }
      return { ...state, items: [...state.items, { ...action.item, qty: 1 }] };
    }
    case "UPDATE_QTY": {
      const { _id, qty } = action;
      return {
        ...state,
        items: state.items
          .map(i => (i._id === _id ? { ...i, qty: Math.max(1, qty) } : i))
          .filter(i => i.qty > 0),
      };
    }
    case "REMOVE_ITEM":
      return { ...state, items: state.items.filter(i => i._id !== action._id) };
    case "CLEAR_CART":
      return initialState;
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const total = useMemo(
    () => state.items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [state.items]
  );
  const count = useMemo(
    () => state.items.reduce((sum, item) => sum + item.qty, 0),
    [state.items]
  );

  const value = {
    items: state.items,
    count,
    total,
    addToCart: (item) => dispatch({ type: "ADD_TO_CART", item }),
    updateQty: (_id, qty) => dispatch({ type: "UPDATE_QTY", _id, qty }),
    removeItem: (_id) => dispatch({ type: "REMOVE_ITEM", _id }),
    clearCart: () => dispatch({ type: "CLEAR_CART" }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
