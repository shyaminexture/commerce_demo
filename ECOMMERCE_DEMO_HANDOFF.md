# E-commerce Demo on Liferay: Handoff

Status as of 2026-12-18. This file is for an agent picking up the work.

## 1. What this project is

A practice/demo version of a client e-commerce site that sells **caffeine pouches**. The client's reference site is getgrinds.com, with seshproducts.com as a second reference. A junior developer is building it to show their senior. It's based on two documents in the folder above the workspace: "E-commerce Scope of Work v1.0.4" and "Liferay Commerce Websites - Time Estimation v1.0 4".

The user is new to Liferay. Explain things simply and step by step, and give a check after each step.

## 2. Fixed decisions

- **Platform:** Liferay DXP 2026.Q1.0 LTS, run locally from this workspace (`bundles/`). The URL is http://localhost:8080.
- **Out-of-the-box Liferay only.** No custom modules. Flag anything that would need custom code as outside the demo.
- **Phase 1 is a retail (B2C) site only.** Wholesale (B2B) comes later as a child site with its own B2B channel.
- **Placeholder data only.** Use our own brand name ("Demo Brand"), and don't copy text or images from the reference sites.
- **The product line is caffeine, not nicotine.** It was decided on 2026-12-18 (an early idea was nicotine). Categories and option values are caffeine-based.

## 3. How to work with this user (important)

- Explore first. Reading is always allowed.
- **Never change anything without the user's explicit OK.** Approval for one task doesn't carry over to the next.
- For "how do I…" questions, answer with the **manual UI click path** (Global Menu → Commerce → …), not API or code. Use the REST API only when the user asks you to do something for them.
- Never commit or push to git, and never add AI attribution anywhere.
- Normally the user's rules allow backend Java only. Frontend and site-building help **is allowed in this workspace**.
- After every change, read the data back to verify it, and report honestly. If something only partly worked, say so.

## 4. Admin access for automation

- Admin user `test@liferay.com`. **Ask the user for the password.** It is deliberately not stored here.
- Basic auth against the headless APIs at `http://localhost:8080/o/...`.

## 5. Current setup (IDs)

| Item | Name | ID |
|---|---|---|
| Site | Ecommerce_demo (`/group/ecommerce_demo`) | groupId 34711 |
| Channel | B2C (type site, USD) | 34869 |
| Catalog | Ecommerce Demo Catalog | 34538 |
| Base price list | Ecommerce Demo Catalog Base Price List | 34540 |
| Base promotion list | Ecommerce Demo Catalog Base Promotion | 34541 |
| Warehouse | Ecommerce Demo Warehouse (Los Angeles, active, linked to B2C) | 34593 |
| Category vocabulary | product-categories | 34901 |
| Categories | Energy 34902, Focus 34905, Coffee 34908, Nicotine Pouches 34975 (unused) | |
| Option | Strength: 25 mg, 50 mg, 100 mg (Required, SKU Contributor, facetable) | 34916 |
| Option | Flavor: Cool Mint, Spearmint, Peppermint | |

**Specifications** (all facetable):

| Label | Key | ID |
|---|---|---|
| Caffeine Strength (mg) | `nicotine-strength-mg` (old key, left as is) | 34958 |
| Pouch Count | `pouch-count-per-can` | 34959 |
| Format | `format-slim-mini-or-regular` | 34960 |
| Flavor Type | `flavor-type-mint-fruit` | 34961 |
| Brand | `brand` | 34962 |

## 6. First product: Mint Energy Pouches (product ID 34965)

**Done:**
- Name, short description and full description are all caffeine versions, including a caffeine warning.
- Category is **Energy**.
- Options Flavor and Strength generate **9 SKUs**. The codes look like `COOL MINT25 MG`. The unused "default" SKU was deleted.
- Prices are set on both the base price list and the promotion list:

  | Strength | Price (every flavor) |
  |---|---|
  | 25 mg | 4.99 |
  | 50 mg | 5.49 |
  | 100 mg | 5.99 |

- Specification values on the product:

  | Specification | Value |
  |---|---|
  | Caffeine Strength | 25 / 50 / 100 mg |
  | Pouch Count | 20 |
  | Format | Slim |
  | Flavor Type | Mint |
  | Brand | Demo Brand |

- Stock is **100 per SKU** in warehouse 34593.

**Still to do on this product:**
1. **Media:** upload a placeholder image. The user has to supply the file.
2. **Configuration:** set min quantity 1 and max quantity 10, with back-order off.
3. **Visibility:** leave it unrestricted, but check it.
4. **Publish.** Then make sure the product is in the B2C channel, put it on a page, and test it on the storefront (options, price and add to cart).

## 7. The overall plan

1. **Foundation** (site, catalog, channel, warehouse): done.
2. **Catalog** (categories, options, specifications, products): in progress. Product 1 is almost done. Next, add more placeholder products such as Coffee or Focus variants.
3. **Pages:** home, product listing, product detail, cart, search, navigation menu and footer.
4. **Checkout:** cart and checkout widgets, shipping method, test payment method, and one test order end to end.
5. **Promotions:** discounts and coupon codes.
6. **Content:** About, FAQ and blog, using Web Content.
7. **Store finder:** check what Liferay offers out of the box, and flag anything that needs custom code.
8. **Compliance:** age or consent notice and legal pages.
9. **Test:** browse, search, cart, checkout and account.

Later: the wholesale B2B child site.

## 8. Lessons learned (API pitfalls)

- **Setting a SKU's price with `PATCH /headless-commerce-admin-catalog/v1.0/skus/{id}` doesn't change what the UI shows.** The UI's "Base Price" column reads the **price list entries**. Update those with `PATCH /headless-commerce-admin-pricing/v2.0/price-entries/{priceEntryId}`, on both list 34540 and list 34541.
- **Warehouse PATCH needs `name` in the body.** Without it you get "Invalid name".
- **A warehouse can't be activated while latitude and longitude are 0.** Liferay throws `CommerceInventoryWarehouseActiveException`. Set the coordinates in the same request.
- **The warehouse-to-channel link path is `/warehouses/{id}/warehouse-channels`, with hyphens.** `warehouseChannels` gives a 404.
- **Stock path:** `POST /headless-commerce-admin-inventory/v1.0/warehouses/{id}/warehouseItems` with `{"sku": "<code>", "quantity": 100}`.
- **Server log:** `bundles/logs/liferay.<date>.log`. Log times are UTC, which is 5:30 behind the user's local time.
