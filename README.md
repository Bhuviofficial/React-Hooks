# React Hooks — Add To Cart

A small React example demonstrating an "Add to Cart" flow using functional components and React Hooks. Designed as a teaching/sample project for state management, context, and common cart operations in a simple e-commerce UI.

## Table of contents
- Project overview
- Features
- Tech stack
- Getting started
- Available scripts
- Project structure
- Key concepts & components
- Usage examples
- Customization
- Testing
- Contributing
- License

## Project overview
This repository contains a minimal React application that implements an Add to Cart flow using modern React patterns:
- Local component state with `useState`
- Shared state with `useContext` + `useReducer` (or `useState`)
- Persistent cart (optional: localStorage)

Intended for learners who want to see how to build cart functionality with hooks and minimal dependencies.

## Features
- Add / remove items
- Increase / decrease quantity
- Cart total calculation
- Persist cart to localStorage (optional)
- Clear cart
- Example product listing and cart drawer/page

## Tech stack
- React (v16.8+)
- JavaScript (ES6+)
- Optional: CSS / SCSS or styled-components
- Optional: React Router (for multi-page demos)

## Getting started

1. Clone the repo (or open the folder)
    ```
    git clone <repo-url>
    cd path/to/add-to-cart
    ```
2. Install dependencies
    ```
    npm install
    ```
    or
    ```
    yarn
    ```
3. Start the dev server
    ```
    npm start
    ```
    The app typically runs at http://localhost:3000

## Available scripts
- `npm start` — Start development server
- `npm run build` — Build production bundle
- `npm test` — Run tests (if present)
- `npm run lint` — Run linters (if configured)

Adjust scripts in package.json as needed.

## Project structure (recommended)
```
/src
  /components
     ProductList.jsx
     ProductCard.jsx
     Cart.jsx
     CartItem.jsx
     Header.jsx
  /context
     CartContext.jsx
  /hooks
     useCart.js
  /utils
     storage.js
  App.jsx
  index.jsx
README.md
package.json
```

## Key concepts & components

- CartContext (or custom hook useCart)
  - Provides cart state and dispatchers (addItem, removeItem, increaseQty, decreaseQty, clearCart).
  - Example interface:
     ```js
     {
        cart: [{ id, title, price, qty }],
        addItem(item),
        removeItem(id),
        updateQty(id, qty),
        clearCart()
     }
     ```

- Reducer pattern (recommended)
  - Actions: ADD_ITEM, REMOVE_ITEM, INCREASE_QTY, DECREASE_QTY, CLEAR_CART
  - Keeps reducer logic testable and predictable.

- Persistence
  - Save cart to localStorage on change and rehydrate on load.

Example reducer snippet:
```js
function cartReducer(state, action) {
  switch (action.type) {
     case 'ADD_ITEM':
        // add or increase quantity
     case 'REMOVE_ITEM':
        // remove from cart
     case 'INCREASE_QTY':
     case 'DECREASE_QTY':
     case 'CLEAR_CART':
     default:
        return state;
  }
}
```

## Usage example (consuming context)
```jsx
import { useContext } from 'react';
import { CartContext } from './context/CartContext';

function ProductCard({ product }) {
  const { addItem } = useContext(CartContext);
  return (
     <div>
        <h4>{product.title}</h4>
        <p>${product.price}</p>
        <button onClick={() => addItem(product)}>Add to cart</button>
     </div>
  );
}
```

## Customization
- Swap localStorage persistence for server-side cart sync.
- Replace reducer with Zustand / Redux for larger apps.
- Add coupon/discount logic to cart reducer.
- Add optimistic UI updates when integrating with an API.

## Testing
- Unit test reducer logic with Jest.
- Component tests with React Testing Library to verify UI and interactions.
- Example test for reducer:
```js
import cartReducer from './cartReducer';
test('adds item to empty cart', () => {
  const state = { items: [] };
  const next = cartReducer(state, { type: 'ADD_ITEM', payload: { id: 1, price: 9.99 }});
  expect(next.items.length).toBe(1);
});
```

## Troubleshooting
- App not starting: ensure Node.js >= 14 and packages installed.
- localStorage errors in strict environments: guard access with try/catch.
- State not updating: ensure provider wraps application root.

## Contributing
- Open an issue or PR for improvements or bugfixes.
- Keep changes focused and add tests for logic (reducer/hooks).
- Follow existing code style.

## License
Include a license file (e.g., MIT) or add a short license note here.

---

If you want, I can generate the CartContext, reducer, and example components for this project. Tell me which pattern you prefer: useReducer + useContext, or a custom useCart hook with useState.