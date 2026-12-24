# Demo Brand Store: Site Initializer

Creates the site "Demo Brand Store" on a Liferay DXP 2026.Q1 LTS server. No Java.

## What it creates
- Fragment collection "Demo Brand" (20 fragments)
- Master page `demo-brand-master` (top bar, header, mini cart, newsletter, footer)
- Pages: Home, Shop, About Us, Contact Us
- Display page template "Product Page" (Product Details widget plus `sx-pdp-v3`)
- Main Navigation menu

## What it does NOT create
- **Commerce catalog, channel and products.** Create them by hand, or export and import them from Commerce. Product pages (`/p/<slug>`) and the Best Sellers / Shop grids stay empty until products exist.
- The global CSS, global JS and product-grid client extensions. They are separate folders in `client-extensions/` and deploy with the same build.
- Users, passwords and the DXP license. Your friend needs their own license in `bundles/license`.

## How to use
1. `git clone` the repo. The folder path must not contain spaces.
2. Start the server: `./gradlew initBundle`, then `bundles/tomcat/bin/catalina.sh run`.
3. Deploy: `./gradlew deploy` (deploys all client extensions).
4. The site "Demo Brand Store" appears by itself when the extension starts (about a minute).
5. Edit the site files in `site-initializer/`, run `./gradlew deploy` again. The site is created only once. To re-test, delete the site first, then redeploy.
