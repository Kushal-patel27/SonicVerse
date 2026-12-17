# SonicVerse

React storefront with Vite and React Router. Frontend only.

Run `npm install` and `npm run dev` with Node.js 22.12 or newer. Open the URL printed by Vite. Use `npm test` for logic tests and `npm run build` followed by `npm run preview` for the production build.

## Structure

- `src/models` contains the sample catalog and INR prices.
- `src/controllers` manages cart updates, filters, demo orders and local storage.
- `src/views` contains the React screens and reusable cards.
- `src/main.jsx` defines the shared layout and routes.
- `public/images` holds the product and hero assets.

Deploy the contents of dist with a fallback to index.html for client-side routes. VS Code Live Server cannot compile JSX.

Checkout is simulated. Use sample details. No personal checkout fields are saved. Cart, wishlist and order history are local to each browser origin. There is no backend, authentication, payment processor or fulfillment service.
