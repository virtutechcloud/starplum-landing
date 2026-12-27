# Starplum marketing site

The one-page site for [starplum.app](https://starplum.app). It builds to plain files and runs on Cloudflare Workers static assets. The Starplum app itself is separate.

```bash
npm ci
npm run dev      # local development
npm run preview  # build, then serve it the way Cloudflare does
npm run deploy   # build and publish (needs `npx wrangler login` first)
```

## Moving starplum.app from Azure to Cloudflare

1. **Publish to a test address.** Run `npm run deploy`, or in the Cloudflare dashboard connect this repository under Workers & Pages with build command `npm run build` and deploy command `npx wrangler deploy`. The site appears on a `workers.dev` address.
2. **Check it there**, including a real waitlist sign-up. If sign-ups fail, check that the Web3Forms key in `src/components/landing/FinalCTA.tsx` allows the new address.
3. **Add starplum.app to Cloudflare** as a site. Before changing nameservers, compare the DNS records Cloudflare imported with the current ones. Keep every email record (MX and TXT) and any subdomain still in use.
4. **Change the nameservers** at the domain's registrar to the two Cloudflare gives you.
5. **Remove the old Azure records** for `starplum.app` and `www`. A custom domain can't be added while a CNAME for the same name exists.
6. **Turn on the domain.** Uncomment `routes` in `wrangler.jsonc` and deploy again.
