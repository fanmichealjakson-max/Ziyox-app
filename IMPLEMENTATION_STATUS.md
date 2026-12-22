# ZIYOX Implementation Status

## Completed in the repository
- Arabic RTL storefront pages: home, book listing/search, book details, policies, contact, login, library, orders, and cart.
- Customer registration and login through Supabase Auth.
- Persistent browser cart with item removal and subtotal display.
- Supabase SSR integration uses the project publishable key and cookie-based sessions.
- Public book covers and samples resolve from their public Storage buckets.
- Private book downloads require an authenticated user and a matching library entitlement; signed links expire after five minutes.
- Download attempts are recorded in `download_logs` under an owner-only RLS insert policy.
- Role-protected, read-only admin overview at `/admin`.
- Supabase generated database types included.
- Next.js upgraded to patched 16.5.3 and React 19.3.1.
- GitHub Actions build workflow added.

## Database / Storage
- Core tables and RLS are present.
- `book-files` is private; `book-covers` and `book-samples` are public.
- Buyer-specific book metadata and Storage read policies are in place for paid-library entitlements.
- Multiple-permissive-policy performance warnings remain; security checks should be re-run before production.

## Not production-ready yet
- Checkout and server-side order creation.
- Paymob payment initiation and verified/idempotent webhook handling.
- Admin CRUD for books, categories, coupons, and orders.
- AI assistant and email notifications.
- Catalog content and licensed book files; current database has no books or categories.
- Deployment to a hosting provider and production domain.
- Legal review of privacy, refund, and terms pages.

## Required before launch
- Successful CI build and typecheck.
- Adult account owner to manage merchant registration/payment provider onboarding where required.
- Add provider credentials only in server-side hosting secrets, never in Git or browser variables.
- Run end-to-end tests for authentication, purchase, webhook verification, entitlement grants, and signed downloads.
