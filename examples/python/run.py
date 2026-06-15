"""
poshmark-listings — Python example.

    pip install apify-client
    export APIFY_TOKEN=...        # https://console.apify.com/account/integrations
    python run.py

Docs: https://apify.com/bovi/poshmark-listings
"""
import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run_input = {'category': 'Women-Jackets_&_Coats', 'searchQuery': 'patagonia jacket', 'maxItems': 96}

run = client.actor("bovi/poshmark-listings").call(run_input=run_input)

for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item)
