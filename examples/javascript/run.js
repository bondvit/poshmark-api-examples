/**
 * poshmark-listings — JavaScript example.
 *
 *   npm install apify-client
 *   export APIFY_TOKEN=...        # https://console.apify.com/account/integrations
 *   node run.js
 *
 * Docs: https://apify.com/bovi/poshmark-listings
 */
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
    "category": "Women-Jackets_&_Coats",
    "searchQuery": "patagonia jacket",
    "maxItems": 96
};

const run = await client.actor('bovi/poshmark-listings').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) console.log(item);
