THE SPEAKING BOOKS — PAYU-READY WEBSITE PACKAGE
================================================

WHAT IS INCLUDED
----------------
- Existing website design and pages retained.
- Book catalogue and product details pages retained.
- Existing cart remains in browser localStorage.
- Cashfree browser SDK and Cashfree checkout calls removed.
- Book checkout now requests a server-generated PayU Hosted Checkout form.
- Donation page updated with the requested sponsorship choices:
  * Sponsor Śrīmad-Bhāgavatam — ₹9,000
  * Sponsor Śrī Caitanya-caritāmṛta — ₹3,000
  * Sponsor Bhagavad-gītā — ₹300
  * Custom contribution
- Cloudflare Worker source added in worker/index.js.
- Supabase stores customers, orders, order items and payments.
- Worker verifies PayU response hashes and calls PayU Verify Payment API
  when the browser checks a still-pending order.
- PayU merchant credentials are NOT included in this ZIP.

IMPORTANT: THIS IS NOT LIVE UNTIL CONFIGURED
--------------------------------------------
You have not registered with PayU yet. This package is prepared for integration,
but checkout will remain disabled until you receive PayU test credentials and
add them securely to Cloudflare. It must be tested with PayU test credentials
before any live payment is accepted.

Also, PayU must explicitly approve the website's book-sales and sponsorship /
contribution payment categories. Do not enable the sponsorship buttons for
real payments until PayU confirms that this use is permitted for your account.

STEP 1 — KEEP A BACKUP
----------------------
Keep your current website ZIP and current Netlify deployment unchanged as a
backup. Do not overwrite your live site until the test checklist is complete.

STEP 2 — UPDATE THE WORKER CODE
-------------------------------
1. Open your Cloudflare Dashboard.
2. Go to Workers & Pages.
3. Open the Worker named: the-speaking-books-api
4. Open Edit Code.
5. Replace the starter Hello World code with the complete contents of:
   worker/index.js
6. Save/Deploy only after adding the environment settings below.

STEP 3 — CLOUDFLARE VARIABLES AND SECRETS
----------------------------------------
In the Worker > Settings > Variables and Secrets, configure:

Plain-text variables:
- SUPABASE_URL
  Value: https://othabjjmaxzipwudclaw.supabase.co
- SITE_URL
  Value: your exact current Netlify website origin, e.g. https://your-site.netlify.app
  Do not include a page path or trailing slash.
- ALLOWED_ORIGIN
  Value: the same exact Netlify website origin.
- PAYU_ENV
  Value: test
- WORKER_URL (optional but recommended)
  Value: the exact Worker origin, e.g. https://the-speaking-books-api.<your-subdomain>.workers.dev

Encrypted secrets:
- SUPABASE_SERVICE_ROLE_KEY
  Keep the existing secret already configured in your Worker. Never put it in
  website JavaScript or send it to anyone.
- PAYU_KEY
  Add the PayU TEST merchant key after you register and receive it.
- PAYU_SALT
  Add the PayU TEST salt after you register and receive it.

Never place PayU salt or the Supabase secret key in index.html, donation.html,
GitHub, or any publicly accessible file.

STEP 4 — UPDATE THE WEBSITE WORKER URL
--------------------------------------
In index.html, find:
  apiBase: "https://the-speaking-books-api.thespeakingbooks108.workers.dev"

Replace it with your real Cloudflare Worker URL.

In donation.html, find:
  const API_BASE = "https://the-speaking-books-api.thespeakingbooks108.workers.dev";

Replace it with the same Worker URL.

Do not use the placeholder text in a live deployment.

STEP 5 — SUPABASE
-----------------
The Worker is written for the four tables created in your existing project:
customers, orders, order_items and payments.

Expected columns:
customers:
  id, full_name, email, phone, created_at

orders:
  id, order_number, customer_id, customer_name, customer_email,
  customer_phone, address_line1, address_line2, city, state, postal_code,
  country, subtotal, shipping_fee, total_amount, currency, order_status,
  payment_status, created_at, updated_at

order_items:
  id, order_id, product_id, product_name, quantity, unit_price,
  line_total, created_at

payments:
  id, order_id, provider, provider_transaction_id, payu_mihpayid,
  amount, currency, payment_status, created_at, updated_at

Keep Row Level Security enabled. The Worker uses the server-side Supabase
secret key; it does not expose database access to the browser.

If your actual table columns differ from this list, adjust the Worker before
deploying. Do not disable RLS to make checkout work.

STEP 6 — PAYU TESTING
---------------------
After PayU registration:
1. Add the TEST key and TEST salt as Cloudflare encrypted secrets.
2. Keep PAYU_ENV = test.
3. Deploy the Worker.
4. Test /health in a browser. It should return {"ok":true,...}.
5. Place a low-value test order using PayU's test payment method.
6. Confirm that the order, order items and payment appear in Supabase.
7. Confirm that a successful test payment changes:
   orders.payment_status -> paid
   orders.order_status -> confirmed
   payments.payment_status -> success
8. Test a failed/cancelled payment too.
9. Check PayU's test dashboard and Worker logs.
10. Only after PayU approval and successful tests should production credentials
    be added and PAYU_ENV changed to production.

PayU callback URL generated by the Worker:
  https://YOUR-WORKER-URL/api/payu/return

The same endpoint is used for PayU success and failure returns. It validates
PayU's reverse hash and amount before updating the database. The order-status
endpoint also calls PayU's Verify Payment API for orders still marked pending.

STEP 7 — NETLIFY
----------------
Keep hosting on Netlify. Upload/deploy the website files from this package
after the Worker URL is configured and tested. No domain migration is required
for this integration.

BEFORE GOING LIVE — VERIFY YOUR CATALOGUE
-----------------------------------------
The current products.js prices are inherited from the uploaded website and
must be checked against your actual selling prices before publishing.
The Worker also contains a matching server-side price list in worker/index.js.
If you change a product price or product ID, update BOTH files.

The website currently has a sample catalogue. Verify all titles, prices,
discounts, shipping rules, book editions, images and descriptions.

LIMITATIONS / REQUIRED MANUAL APPROVALS
---------------------------------------
- PayU account registration, KYC and category approval cannot be completed
  from this ZIP.
- Real PayU credentials must be added by you in Cloudflare.
- Test transactions must be completed before live use.
- PayU may require a separately configured webhook in its dashboard. Confirm
  the exact webhook payload and configuration with PayU for your merchant
  account before relying on it as an additional server-to-server notification.
- No customer/order admin dashboard is included in this package.
- Product photographs and sample catalogue details still need your review.

DO NOT SHARE
------------
Never share your PayU salt, Supabase secret key, or Cloudflare secret values
in chat, screenshots, GitHub, or website source code.
