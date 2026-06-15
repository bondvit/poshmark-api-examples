# Poshmark API — examples

Runnable examples for the **[Poshmark Scraper — Resale Listings by Category | $1.50/1K](https://apify.com/bovi/poshmark-listings)** on Apify.

Scrape Poshmark fashion resale listings by category or search query. Returns name, brand, price, availability, condition, color, size, image and listing URL via JSON-LD extraction. No proxy needed. Pay per result.

## What you get per record
`availability` · `brand` · `category` · `color` · `condition` · `currency` · `description` · `image` · `listingUrl` · `name` · `page` · `parse_confidence` · `price` · `sku` · `warnings`

## Quickstart
1. Get your Apify token: <https://console.apify.com/account/integrations>
2. Run a language example below. Both call the actor and print the results.

| Example | File |
|---|---|
| Python (`apify-client`) | [`examples/python/run.py`](examples/python/run.py) |
| JavaScript (`apify-client`) | [`examples/javascript/run.js`](examples/javascript/run.js) |
| Sample output (real records) | [`examples/sample_output.json`](examples/sample_output.json) |

## Example input
```json
{
  "category": "Women-Jackets_&_Coats",
  "searchQuery": "patagonia jacket",
  "maxItems": 96
}
```

## Links
- **Actor on Apify Store:** <https://apify.com/bovi/poshmark-listings>
- **Apify client docs:** [Python](https://docs.apify.com/api/client/python/) · [JavaScript](https://docs.apify.com/api/client/js/)

---
_MIT-licensed examples. The actor runs on the caller's Apify account (you pay platform compute + per-result)._
