# Starplum marketing site

The one-page site for [starplum.app](https://starplum.app). It builds to plain files and runs on Cloudflare Workers static assets. The Starplum app itself is separate.

```bash
npm ci
npm run dev      # local development
npm run preview  # build, then serve it the way Cloudflare does
npm run deploy   # build and publish (needs `npx wrangler login` first)
```

## How starplum.app reaches this site

The `starplum.app` zone is on the same Cloudflare account and its DNS records are proxied. The `routes` in `wrangler.jsonc` send `starplum.app` and `www.starplum.app` to this Worker instead of the old Azure origin the records still name. To undo that, delete the two Worker routes in the Cloudflare dashboard.

Keep the proxied DNS records: without them the routes receive no traffic. To retire the Azure records, replace the routes with Worker custom domains. Leave email records (MX and TXT) and the staging subdomains alone.

If waitlist sign-ups fail, check that the Web3Forms key in `src/components/landing/FinalCTA.tsx` allows the domain.
