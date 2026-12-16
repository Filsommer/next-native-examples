# X-Clone

Start with the [feed](app/timeline.tsx), the [desktop sidebars](app/desktop.tsx) and the [shared state](app/store.ts). The [layout](app/layout.tsx) owns navigation. Feed tabs switch instantly in the browser. The native app also supports swiping between feeds.

See the [profile photo credits](photo-sources.md).

## Run locally

Use Node.js 24 and npm. This folder contains everything you need to run the web app.

```sh
git clone --depth 1 --branch codex/x-clone https://github.com/Filsommer/next-native-examples.git x-clone
cd x-clone
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). If you already have this folder, start with `npm ci`. Run `npm run build` for a static export in `out/`.

## Native build

For a native build, install your copy of the private `@next-native/core` SDK. Remove the `@next-native/core/` aliases in `tsconfig.json` so they resolve to the SDK. In `next.config.ts`, import `withNextNative` from `@next-native/core/next` and export `withNextNative(config)` as the default. Run `npx next-native check` before building.
