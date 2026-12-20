# E-commerce

Storefront: catalogue, product pages, cart and checkout in HTML/CSS/JS, with
the catalogue data kept separate from the markup.

## Copy it

```bash
cp -R templates/ecommerce "/Users/manavtyagi/Documents/Manav Folder/Projects/<ProjectName>"
```

## Folder format

```
ecommerce/
├── index.html            # Home: hero, featured products, categories
├── pages/                # shop.html, product.html, cart.html, checkout.html, account.html, …
├── partials/             # Header (with cart count), footer, product-card fragment
├── data/
│   └── products.js       # Catalogue source of truth: id, name, price, images, stock
├── css/
│   ├── common.css        # Design tokens and shared styles
│   └── components/       # Product card, cart drawer, buttons, forms, …
├── js/
│   ├── main.js           # Entry point: routing helpers, shared behaviour
│   └── components/       # Catalogue render, cart store, checkout form, …
└── assets/
    ├── images/           # Product photos (WebP, consistent crop)
    ├── fonts/            # Self-hosted font files
    └── icons/            # Cart, search, payment and social icons (SVG)
```

## Rules

- `data/products.js` is the only place catalogue facts live; pages render from
  it so price/stock changes happen once.
- Cart state lives in one store module (`js/components/`), never scattered
  across pages.
- Product images share one crop ratio and naming pattern (`<slug>-01.webp`).
