# React State Management Refactoring - Complete Guide

## Overview
Your e-commerce application has been refactored from class components with render props to modern functional components with hooks. The state management is now split into separate contexts with useReducer for complex state logic, localStorage persistence, and performance optimizations.

---

## 📁 New File Structure

```
src/
├── contexts/
│   ├── CartContext.js       (Cart state with useReducer)
│   ├── ThemeContext.js      (Theme state with useState)
│   └── ProductContext.js    (Product listing & details)
├── hooks/
│   ├── useCart.js           (Cart state custom hook)
│   ├── useTheme.js          (Theme state custom hook)
│   └── useProducts.js       (Product state custom hook)
├── components/
│   ├── App.js               (Updated with new providers)
│   ├── Navbar.js            (Updated to use hooks)
│   ├── Product.js           (Updated to use hooks)
│   ├── ProductList.js       (Updated to use hooks)
│   ├── Details.js           (Updated to use hooks)
│   ├── Modal.js             (Updated to use hooks)
│   └── Cart/
│       ├── Cart.js          (Updated to use hooks)
│       ├── CartItem.js      (Updated to use hooks)
│       ├── CartList.js      (Updated to use hooks)
│       ├── CartColumns.js   (Updated to use hooks)
│       └── CartTotals.js    (Updated to use hooks)
└── (other existing files)
```

---

## 🎯 Key Features Implemented

### 1. **CartContext with useReducer**
**File:** `src/contexts/CartContext.js`

**Actions:**
- `ADD_ITEM` - Add product to cart or increment if exists
- `INCREMENT` - Increase item quantity
- `DECREMENT` - Decrease item quantity (auto-remove if count = 0)
- `REMOVE_ITEM` - Remove item from cart
- `CLEAR_CART` - Empty entire cart
- `LOAD_FROM_STORAGE` - Hydrate cart from localStorage

**Features:**
- Automatic calculation of totals (subtotal, tax, total)
- Memoized derived state for performance
- useCallback for action creators
- Full localStorage persistence

**Example Usage:**
```jsx
import { useCart } from '../hooks/useCart';

function MyComponent() {
  const { items, cartTotals, addItem, increment, decrement, removeItem, clearCart, cartItemCount } = useCart();
  
  // Use the state and actions
}
```

---

### 2. **ThemeContext with Hooks**
**File:** `src/contexts/ThemeContext.js`

**State:**
- `isDark` - Boolean for dark/light mode

**Actions:**
- `toggleTheme()` - Toggle between dark and light modes

**Features:**
- localStorage persistence for theme preference
- Memoized context value
- Simple and lightweight

**Example Usage:**
```jsx
import { useTheme } from '../hooks/useTheme';

function MyComponent() {
  const { isDark, toggleTheme } = useTheme();
}
```

---

### 3. **ProductContext for Product Management**
**File:** `src/contexts/ProductContext.js`

**State:**
- `products` - Array of available products
- `selectedProduct` - Product being viewed in details
- `isModalOpen` - Modal visibility state
- `modalProduct` - Product shown in modal

**Actions:**
- `handleDetail(id)` - Set selected product by ID
- `openModal(id)` - Show modal with product
- `closeModal()` - Hide modal
- `filterProducts(searchTerm)` - Filter products by search

**Features:**
- Product filtering/search capability
- Modal state management
- Memoized callbacks and value

**Example Usage:**
```jsx
import { useProducts } from '../hooks/useProducts';

function MyComponent() {
  const { products, selectedProduct, handleDetail, openModal, closeModal, filterProducts } = useProducts();
}
```

---

### 4. **Custom Hooks**

#### `useCart()` - `src/hooks/useCart.js`
Access cart state and actions anywhere in your app:
```jsx
const {
  items,                  // Array of cart items
  cartItemCount,          // Total quantity of items
  cartTotals,             // { subtotal, tax, total }
  addItem,                // Function to add product
  increment,              // Function to increase quantity
  decrement,              // Function to decrease quantity
  removeItem,             // Function to remove item
  clearCart               // Function to clear all items
} = useCart();
```

#### `useTheme()` - `src/hooks/useTheme.js`
Access theme state and toggle:
```jsx
const {
  isDark,                 // Boolean - true for dark mode
  toggleTheme             // Function to toggle theme
} = useTheme();
```

#### `useProducts()` - `src/hooks/useProducts.js`
Access product state and actions:
```jsx
const {
  products,               // Array of products
  selectedProduct,        // Currently selected product
  isModalOpen,            // Modal visibility
  modalProduct,           // Product in modal
  handleDetail,           // Function to select product
  openModal,              // Function to open modal
  closeModal,             // Function to close modal
  filterProducts          // Function to search/filter
} = useProducts();
```

---

## 💾 LocalStorage Persistence

### Cart Data
- **Key:** `'cart'`
- **Data:** Full cart state including items with counts and totals
- **Persistence:** Auto-saves on every cart change
- **Hydration:** Automatically restores on app load

### Theme Preference
- **Key:** `'theme'`
- **Data:** Boolean (isDark value)
- **Persistence:** Auto-saves on every toggle
- **Hydration:** Automatically restores on app load

---

## ⚡ Performance Optimizations

### 1. **useMemo for Derived State**
```jsx
// Cart totals are recalculated only when items change
const cartTotals = useMemo(() => {
  const subtotal = state.items.reduce((sum, item) => sum + item.total, 0);
  const tax = parseFloat((subtotal * 0.1).toFixed(2));
  const total = subtotal + tax;
  return { subtotal, tax, total };
}, [state.items]);
```

### 2. **useCallback for Actions**
```jsx
// Actions are memoized to prevent unnecessary recreations
const addItem = useCallback((product) => {
  dispatch({ type: 'ADD_ITEM', payload: product });
}, []);
```

### 3. **Memoized Context Value**
```jsx
// Entire context value is memoized to prevent consumer re-renders
const value = useMemo(
  () => ({
    items: state.items,
    cartItemCount,
    cartTotals,
    // ... actions
  }),
  [state.items, cartItemCount, cartTotals, ...]
);
```

### 4. **useMemo for Derived Props**
```jsx
// Components check if item is in cart efficiently
const isInCart = useMemo(() => {
  return cartItems.some(item => item.id === id);
}, [cartItems, id]);
```

---

## 🔄 Migration Guide - Component Changes

### Before (Render Props Pattern)
```jsx
<ProductConsumer>
  {value => (
    <button onClick={() => value.addToCart(id)}>
      Add to Cart
    </button>
  )}
</ProductConsumer>
```

### After (Custom Hooks)
```jsx
const { addItem } = useCart();

<button onClick={() => addItem(product)}>
  Add to Cart
</button>
```

---

## 📊 Cart Reducer Logic

### State Shape
```jsx
{
  items: [
    {
      id: 1,
      title: "Product Name",
      img: "url",
      price: 10,
      count: 2,
      total: 20,
      // ... other product data
    }
  ]
}
```

### Example Actions

**Add Item:**
```jsx
dispatch({ 
  type: 'ADD_ITEM', 
  payload: { id: 1, title: 'Phone', price: 100, img: '...' } 
});
```

**Increment Item:**
```jsx
dispatch({ type: 'INCREMENT', payload: 1 }); // ID of item
```

**Decrement Item:**
```jsx
dispatch({ type: 'DECREMENT', payload: 1 }); // Auto-removes if count = 0
```

**Remove Item:**
```jsx
dispatch({ type: 'REMOVE_ITEM', payload: 1 });
```

**Clear Cart:**
```jsx
dispatch({ type: 'CLEAR_CART' });
```

---

## 🎯 Best Practices Implemented

✅ **Separation of Concerns**
- Separate contexts for cart, theme, and products
- Each context has single responsibility

✅ **No Prop Drilling**
- All components use custom hooks directly
- No need to pass context through multiple levels

✅ **Performance Optimized**
- useMemo for derived state
- useCallback for action creators
- Memoized context values prevent unnecessary re-renders

✅ **Production Ready**
- Error handling in custom hooks
- localStorage persistence with error handling
- Clean, maintainable code structure

✅ **Business Logic Centralized**
- All calculations in reducer or selectors
- Cart totals computed efficiently
- Clean separation from UI logic

---

## 🚀 Usage Examples

### Example 1: Add Product to Cart
```jsx
function Product({ product }) {
  const { addItem } = useCart();
  const { openModal } = useProducts();

  const handleAddToCart = () => {
    addItem(product);
    openModal(product.id);
  };

  return <button onClick={handleAddToCart}>Add to Cart</button>;
}
```

### Example 2: Display Cart Totals
```jsx
function CartTotals() {
  const { cartTotals, clearCart } = useCart();
  
  return (
    <div>
      <p>Subtotal: ${cartTotals.subtotal}</p>
      <p>Tax: ${cartTotals.tax}</p>
      <p>Total: ${cartTotals.total}</p>
      <button onClick={clearCart}>Clear Cart</button>
    </div>
  );
}
```

### Example 3: Theme Toggle
```jsx
function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  
  return (
    <button onClick={toggleTheme}>
      {isDark ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
}
```

### Example 4: Search Products
```jsx
function SearchBar() {
  const { filterProducts } = useProducts();
  
  return (
    <input 
      placeholder="Search products"
      onChange={(e) => filterProducts(e.target.value)}
    />
  );
}
```

---

## 📝 App.js Structure

```jsx
function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <ProductProvider>
          <AppContent />
        </ProductProvider>
      </CartProvider>
    </ThemeProvider>
  );
}
```

**Provider Order:** Theme → Cart → Product (can be reordered as needed)

---

## 🔧 Extending the State

### Adding a New Cart Action

1. Add reducer case in `CartContext.js`:
```jsx
case 'NEW_ACTION':
  return { ...state, /* new state */ };
```

2. Add dispatch wrapper in `CartContext.js`:
```jsx
const newAction = useCallback((payload) => {
  dispatch({ type: 'NEW_ACTION', payload });
}, []);
```

3. Add to context value:
```jsx
const value = useMemo(() => ({
  // ... existing values
  newAction
}), [/* dependencies */]);
```

4. Use in component:
```jsx
const { newAction } = useCart();
newAction(data);
```

---

## ✅ Testing Considerations

- Each custom hook can be tested independently
- useReducer logic can be tested separately from components
- Memoization prevents unnecessary re-render side effects
- localStorage can be mocked in tests

---

## 🎓 Summary of Improvements

| Aspect | Before | After |
|--------|--------|-------|
| State Pattern | Class components | Functional + hooks |
| State Management | State prop spreading | useReducer + dispatch |
| Context Usage | Render props | Custom hooks |
| Performance | Basic | useMemo, useCallback optimized |
| Persistence | Manual | Auto localStorage |
| Code Readability | Complex nested rendering | Clean, linear flow |
| Component Size | Larger | Smaller, focused |
| Prop Drilling | Yes | No - hooks eliminate it |
| Testability | Harder | Easier, isolated logic |

---

## 📞 Quick Reference

```jsx
// Import and use in any component
import { useCart } from '../hooks/useCart';
import { useTheme } from '../hooks/useTheme';
import { useProducts } from '../hooks/useProducts';

function MyComponent() {
  const { items, addItem, cartTotals } = useCart();
  const { isDark, toggleTheme } = useTheme();
  const { products, filterProducts } = useProducts();
  
  // Your component logic here
}
```

---

**Congratulations!** Your e-commerce app now has a clean, scalable, and optimized state management system! 🎉
