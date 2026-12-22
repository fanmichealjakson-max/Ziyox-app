# ZIYOX Implementation Status

## Completed in the repository
- Arabic RTL storefront pages: home, book listing/search, book details, policies, contact, login, library, orders, and cart.
- Customer registration and login through Supabase Auth.
- Persistent browser cart with item removal and subtotal display.
- Supabase SSR integration uses the project publishable key and cookie-based sessions.
- Public book covers and samples resolve from their public Storage buckets.
- Private book downloads require an authenticated user and a matching library entitlement; signed links expire after five minutes.
- Download attempts are recorded in `download_logs` under an owner-only RLS insert policy.
- Role-protected admin overview at `/admin` with store statistics.
- Admin payment settings at `/admin/settings` for manual Vodafone Cash wallet number, customer instructions, and enable/disable state.
- `store_settings` table uses RLS: enabled payment details are publicly readable for checkout display; only active staff/admin accounts can manage settings.
- Supabase generated database types included.
- Next.js upgraded to patched 16.5.3 and React 19.3.1.
- GitHub Actions build workflow added.

## Database / Storage
- Core tables and RLS are present.
- `book-files` is private; `book-covers` and `book-samples` are public.
- Buyer-specific book metadata and Storage read policies are in place for paid-library entitlements.
- `store_settings` seeded with payment disabled and no wallet number configured.
- Multiple-permissive-policy performance warnings may remain; security checks should be re-run before production.

## Not production-ready yet
- Checkout and server-side order creation are still disabled.
- Manual payment confirmation flow (customer transaction reference / receipt review) is not implemented end-to-end.
- Admin CRUD for books, categories, coupons, and orders is not yet complete.
- AI assistant and email notifications.
- Catalog content and licensed book files need to be uploaded.
- Production domain and Auth redirect URLs need final configuration.
- Legal review of privacy, refund, and terms pages.
- End-to-end tests for manual payment, order review, entitlement grants, and signed downloads.

## Required before launch
- Successful CI and production deployment build.
- Adult account owner to manage the wallet and merchant/payment setup where required.
- Add the adult account owner's wallet number in `/admin/settings`; do not use a minor's personal wallet for store collections.
- Keep any credentials and private keys server-side only.
- Verify each received transfer independently before marking an order paid or granting book access.
