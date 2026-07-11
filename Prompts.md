# AI Usage Log — ShopZone Sprint

Used AI (Claude) as a pair-programmer to understand concepts and debug errors.
Logic was written and understood by me, not copy-pasted blindly.

## Session 1 — Routing
Prompt: "Explain how BrowserRouter and dynamic routes like /product/:id work,
and how useParams reads the id from the URL."
Used this to understand client-side routing before writing my own Routes setup.

## Session 2 — Context API for cart
Prompt: "Why do we need Context API instead of passing props through every
component (prop drilling)? How does a Provider wrap the app?"
Used this to design my own CartContext with addToCart/removeFromCart logic.

## Session 3 — localStorage persistence
Prompt: "How to sync a state array with localStorage so it survives a
page refresh, using useEffect?"
Applied this pattern to save cart state on every change.

## Session 4 — Vercel 404 on refresh
Prompt: "My deployed SPA gives 404 on route refresh, how to fix on Vercel?"
Learned about vercel.json rewrites and added it to root directory.

## Session 5 — Protected routes
Prompt: "How does a ProtectedRoute component work with react-router-dom,
redirecting unauthenticated users to /login?"
Used this to write my own ProtectedRoute wrapper for the /checkout route.
