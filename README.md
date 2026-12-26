# PixelMart

**PixelMart** is a multi-vendor marketplace for digital products. Independent creators publish UI kits, templates, source code, graphics, e-books and more; buyers discover them, pay securely, leave verified reviews and download the files from their dashboard.


## Live URL

- **Client:** https://pixelmart-client-jubumax.vercel.app
- **Server:** https://pixelmart-server-jubumax.vercel.app

## Key Features

### Everyone
- **Home** with hero, featured, trending and recently added products, top creators, verified reviews, how-it-works and a seller call to action.
- **Explore** with search, category, price range, minimum rating, multi file-type filters, sorting and 9-per-page pagination. All filters live in the URL, so a page can be shared and reloaded.
- **Product details** with a gallery, tags, seller info, reviews and a buy / add-to-cart flow.
- **Creator profiles**, **product comparison** (up to 3 products) and an **AI product finder** powered by Gemini through the backend.

### Buyers
- Cart and checkout with a live **Subtotal / Discount / Final** breakdown and coupon codes.
- **Stripe Checkout** payment, with success, failed and cancelled result pages.
- Dashboard with stats and charts, purchase history with secure, short-lived downloads, verified-purchase reviews and a wishlist.
- **Become a seller** application.

### Sellers
- Dashboard with charts, product management (create, edit, archive) with private file upload, sales history and earnings (10% platform commission, 90% net).
- See reviews on their products and any moderation reason when a product is rejected.

### Admins
- Dashboard with charts such as registrations and category distribution.
- Manage users (role and status, with last-admin protection), seller applications, product moderation (a reason is required to reject), orders, payments, reviews and coupons.

### Experience details
- **Studio Paper** design system: cream and ink base, vermilion and forest accents, Fraunces and Geist type, file-type "stamp" motif.
- Real-progress intro on the homepage, branded loading states, error boundaries, and custom 404 / unauthorized / error pages with an animated rocket backdrop.
- Toasts, confirmation dialogs, scroll reset on navigation, reduced-motion support and a responsive layout.

## Authentication & Route Protection

- **Better Auth** (MongoDB adapter) handles email + password with a password-strength rule, and Google sign-in when configured. `role` and `status` are server-controlled fields that users cannot set themselves, and blocked users cannot create a session.
- The Better Auth **JWT plugin** issues a short-lived (15 minute) token. `authFetch` sends it as `Authorization: Bearer <token>` and retries once with a fresh token on a `401`.
- `src/proxy.js` redirects visitors without a session cookie from private routes to `/login?redirect=...`, and the `AuthGuard` waits for the session to load, so a logged-in user who reloads a private page is not sent to the login page.
- The client only uses roles to shape the UI. The Express server verifies every token against Better Auth's JWKS endpoint and reads the role from the database. See the [server README](https://github.com/jubumax/pixelmart-server#how-better-auth-jwt-verification-works).

## Tech Stack

| Area             | Tools                                                                             |
| ---------------- | --------------------------------------------------------------------------------- |
| Framework        | Next.js 16 (App Router), React 19                                                 |
| Styling & UI     | Tailwind CSS v4, shadcn/ui, Base UI, `class-variance-authority`, `tw-animate-css` |
| Animation        | `motion`                                                                          |
| Auth             | Better Auth (JWT plugin, MongoDB adapter)                                         |
| Charts           | Recharts                                                                          |
| Icons & feedback | `lucide-react`, `react-icons`, `sonner`                                           |
| Images           | ImgBB for profile and product images                                              |
| Server           | Express 5, MongoDB, Stripe, Supabase Storage, Gemini (separate repo)              |

## NPM Packages Used

- `next`, `react`, `react-dom` — framework and UI runtime
- `better-auth` — authentication, sessions and JWT issuing
- `mongodb` — database driver for the Better Auth adapter
- `tailwindcss`, `@tailwindcss/turbopack`, `tw-animate-css` — styling
- `shadcn`, `@base-ui/react`, `class-variance-authority`, `cn` — component primitives and class utilities
- `motion` — animations
- `recharts` — dashboard charts
- `lucide-react`, `react-icons` — icons
- `sonner` — toast notifications
- `eslint`, `eslint-config-next`, `babel-plugin-react-compiler` *(dev)* — linting and React Compiler

## Project Structure

```text
src/
├── app/                    # routes: (site) public + private pages, (auth), dashboard
├── components/             # ui, layout, home, explore, products, dashboard, common
├── hooks/                  # useAuth, useConfirm, useAsyncData, useIntroProgress
├── lib/                    # auth, authFetch, api client, validators, helpers
├── services/               # API calls grouped by feature
├── constants/
└── proxy.js                # private route guard
```

## Run Locally

```bash
npm install
npm run dev                 # http://localhost:3000
npm run build               # production build
npm start                   # run the production build
npm run lint
```

Create a `.env.local` file (it is git-ignored) with these variables, then start the [server](https://github.com/jubumax/pixelmart-server) on port 5000:

```text
NEXT_PUBLIC_API_URL
MONGODB_URI
MONGODB_DB
BETTER_AUTH_SECRET
BETTER_AUTH_URL
NEXT_PUBLIC_IMGBB_KEY
GOOGLE_CLIENT_ID            # optional, enables Google sign-in
GOOGLE_CLIENT_SECRET        # optional
```

---

© 2026 PixelMart — [@jubumax](https://www.linkedin.com/in/jubumax) • All rights reserved