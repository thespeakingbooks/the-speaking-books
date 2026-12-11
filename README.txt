THE SPEAKING BOOKS — UPDATED WEBSITE
=====================================

FILES
-----
index.html     Your original homepage, updated so product cards open details pages
products.js    One shared product catalogue used by both pages
product.html   Reusable product details page
product.css    Matching cream / beige / brown styling
product.js     Product details, photo gallery, add-to-bag and WhatsApp enquiry

HOW TO USE
----------
1. Keep all five files in the same project folder.
2. Keep your existing logo.webp in that same folder.
3. Create an assets folder beside these files.
4. Add your actual book photos inside assets/.
5. Open products.js and add image paths and verified details to each product.
6. Open index.html using Live Server in VS Code (recommended).

ADDING PHOTOS AND DETAILS
-------------------------
In products.js, find a product and add fields like this:

{
  id: 1,
  ...existing fields...,
  images: [
    "assets/bhagavatam-front.jpg",
    "assets/bhagavatam-back.jpg",
    "assets/bhagavatam-spine.jpg",
    "assets/bhagavatam-inside.jpg"
  ],
  publisher: "Your verified publisher name",
  language: "English",
  format: "18-volume set",
  longDescription: "Your complete verified description of this edition.",
  highlights: [
    "Verified feature one",
    "Verified feature two"
  ]
}

Do not use the example details unless they accurately describe the edition you sell.
Image paths are relative to the project folder. Filenames and letter case must match.

CART AND CHECKOUT
-----------------
The cart is shared between index.html and product.html using localStorage.
The existing Cashfree checkout code remains on index.html and continues to send
the cart item IDs and quantities to your existing backend.

IMPORTANT
---------
- Keep your existing Cloudflare Worker URL in STORE_CONFIG.apiBase.
- Keep your WhatsApp number updated in index.html and product.js.
- Product prices and catalogue content are the sample values from your uploaded
  homepage; verify them before publishing.
- No actual product photos were included in the uploaded source, so the details
  page shows a styled placeholder until you add your own photographs.
- Test add-to-bag, cart quantities, checkout and payment verification before launch.
