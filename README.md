# 8i 3D Market

A responsive front-end starter for a 3D-printable design marketplace.

## Included
- Responsive landing page for desktop and mobile
- Product cards with sample STL / 3MF listings
- Search, category filtering and price sorting
- Product detail modal
- Favorites and demo shopping bag
- Creator upload form preview
- Sign-in and newsletter UI previews

## Run locally
Open `index.html` in a modern browser. No build step is required.

## Publish with GitHub Pages
1. Create a GitHub repository, for example `8i-3d-market`.
2. Upload `index.html`, `styles.css`, `app.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site. Your URL will look like:
   `https://YOUR-USERNAME.github.io/8i-3d-market/`

## Important: demo vs. production
This project is a front-end demo. Product examples are sample content; favorites and cart exist only in browser memory. The upload form does not upload files, sign-in does not authenticate users, and checkout does not process payments.

To become a real marketplace, add:
- Backend/database for products, users, orders and creator profiles (e.g. Supabase)
- Secure file storage for STL/3MF, with file type/size validation and malware scanning
- Authentication and authorization (creator/admin roles)
- Payment provider and verified purchase flow
- Server-side checks for prices, ownership, downloads and refunds
- Terms, privacy policy, copyright reporting and seller licensing rules

Never put secret API keys or service-role keys in front-end JavaScript. Use server-side functions for privileged operations.
