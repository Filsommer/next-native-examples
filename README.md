# Instagram-Clone

Start with the [feed and sheets](app/social.tsx) and [tab layout](app/%28tabs%29/layout.tsx). Open a photo, move through its carousel and try the comments drawer. Creating a post uses a sample photo. Messages and posts stay local.

See the [media and font credits](CREDITS.md).

## Run locally

Use Node.js 24 and npm. This folder contains everything you need to run the web app.

```sh
git clone --depth 1 --branch codex/instagram-clone https://github.com/Filsommer/next-native-examples.git instagram-clone
cd instagram-clone
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). If you already have this folder, start with `npm ci`. Run `npm run build` for a static export in `out/`.

## Native build

For a native build, install your copy of the private `@next-native/core` SDK. Remove the `@next-native/core/` aliases in `tsconfig.json` so they resolve to the SDK. In `next.config.ts`, import `withNextNative` from `@next-native/core/next` and export `withNextNative(config)` as the default. Run `npx next-native check` before building.
