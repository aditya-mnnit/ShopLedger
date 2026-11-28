# ShopLedger

## Stack

Node.js, Express, browser JavaScript, and a JSON data store.

## Module map

- `server.js` serves the UI, mounts the API routers, and serves printable invoices.
- `config.js` defines store details, coupons, GST slabs, and other defaults.
- `routes/products.js` serves the catalog and coupons.
- `routes/orders.js` lists, creates, and cancels orders.
- `routes/customers.js` exposes Khata accounts and settlements.
- `routes/reports.js` serves reports, cart previews, and data export.
- `lib/coupons.js` validates coupons and calculates discounts.
- `lib/dates.js` formats and normalizes dates.
- `lib/inventory.js` checks stock and handles inventory adjustments.
- `lib/invoice.js` computes and renders printable invoices.
- `lib/ledger.js` manages Khata charges, reversals, and settlements.
- `lib/orders.js` manages order records and filters.
- `lib/pricing.js` computes checkout totals.
- `lib/reports.js` summarizes sales and reconciles invoices.
- `lib/store.js` reads and writes the JSON file and records audit events.
- `lib/tax.js` resolves GST rates and splits CGST and SGST.
- `public/` contains the browser interface.

## Commands

- Install existing dependencies with `npm install --no-package-lock`.
- Start the app with `npm start`. Use a disposable copy for write operations.
- Run tests with `node --test`.

## Rules

Characterize current behavior before changing it. Keep changes scoped to
the ticket and use the smallest fix that works. Use in-memory test fixtures.
Tests must never read or write `data/db.json`. Add no dependencies.

Current ticket: issue #1, invoice and checkout GST mismatch.
Production changes are scoped to `lib/invoice.js`.
