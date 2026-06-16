import React, { createContext, useReducer, useCallback, useMemo, useEffect } from 'react';

export const CartContext = createContext();

// Cart reducer
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, count: item.count + 1, total: (item.count + 1) * item.price }
              : item
          )
        };
      }
      
      const newItem = {
        ...action.payload,
        count: 1,
        total: action.payload.price
      };
      
      return {
        ...state,
        items: [...state.items, newItem]
      };
    }

    case 'INCREMENT': {
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload
            ? { ...item, count: item.count + 1, total: (item.count + 1) * item.price }
            : item
        )
      };
    }

    case 'DECREMENT': {
      const item = state.items.find(i => i.id === action.payload);
      
      if (item.count === 1) {
        return {
          ...state,
          items: state.items.filter(i => i.id !== action.payload)
        };
      }
      
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload
            ? { ...item, count: item.count - 1, total: (item.count - 1) * item.price }
            : item
        )
      };
    }

    case 'REMOVE_ITEM': {
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      };
    }

    case 'CLEAR_CART': {
      return {
        ...state,
        items: []
      };
    }

    case 'LOAD_FROM_STORAGE': {
      return action.payload;
    }

    default:
      return state;
  }
};

const initialState = {
  items: []
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        dispatch({ type: 'LOAD_FROM_STORAGE', payload: parsedCart });
      } catch (error) {
        console.error('Failed to load cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state));
  }, [state]);

  // Memoized action creators with useCallback
  const addItem = useCallback(
    (product) => {
      dispatch({ type: 'ADD_ITEM', payload: product });
    },
    []
  );

  const increment = useCallback(
    (id) => {
      dispatch({ type: 'INCREMENT', payload: id });
    },
    []
  );

  const decrement = useCallback(
    (id) => {
      dispatch({ type: 'DECREMENT', payload: id });
    },
    []
  );

  const removeItem = useCallback(
    (id) => {
      dispatch({ type: 'REMOVE_ITEM', payload: id });
    },
    []
  );

  const clearCart = useCallback(
    () => {
      dispatch({ type: 'CLEAR_CART' });
    },
    []
  );

  // Memoized derived state (calculations)
  const cartTotals = useMemo(() => {
    const subtotal = state.items.reduce((sum, item) => sum + item.total, 0);
    const tax = parseFloat((subtotal * 0.1).toFixed(2));
    const total = subtotal + tax;

    return {
      subtotal: parseFloat(subtotal.toFixed(2)),
      tax,
      total: parseFloat(total.toFixed(2))
    };
  }, [state.items]);

  const cartItemCount = useMemo(() => {
    return state.items.reduce((sum, item) => sum + item.count, 0);
  }, [state.items]);

  // Memoize the entire value to prevent unnecessary re-renders
  const value = useMemo(
    () => ({
      items: state.items,
      cartItemCount,
      cartTotals,
      addItem,
      increment,
      decrement,
      removeItem,
      clearCart
    }),
    [state.items, cartItemCount, cartTotals, addItem, increment, decrement, removeItem, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
