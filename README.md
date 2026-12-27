# Starplum marketing site

The one-page site for [starplum.app](https://starplum.app). It builds to plain files and runs on Cloudflare Workers static assets. The Starplum app itself is separate.

```bash
npm ci
npm run dev      # local development
npm run preview  # build, then serve it the way Cloudflare does
npm run deploy   # build and publish (needs `npx wrangler login` first)
```

## How starplum.app reaches this site

The `starplum.app` zone is on the same Cloudflare account. `wrangler.jsonc` connects two addresses to this Worker:

- `starplum.app` is a Worker route. Its proxied DNS record still names the old Azure origin, but the route answers first. Keep that record: without it the route receives no traffic. To undo the move, delete the route in the Cloudflare dashboard.
- `www.starplum.app` is a Worker custom domain, which creates its own DNS record.

To retire the Azure record, delete it and make `starplum.app` a custom domain too. Leave email records (MX and TXT) and the staging subdomains alone.

If waitlist sign-ups fail, check that the Web3Forms key in `src/components/landing/FinalCTA.tsx` allows the domain.
