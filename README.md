# Timeline and Moments

Two Next.js App Router examples for next-native. Each app uses the same routes, components, styles and local data on the web and on iPhone. The recordings show Chromium and native builds running in an iPhone 17 Pro simulator.

| Example | Try this | Recordings |
| --- | --- | --- |
| [Timeline](timeline/) | Like and bookmark a post, then switch between feeds. | [Web](recordings/timeline-web.mp4) · [iPhone](recordings/timeline-iphone.mp4) |
| [Moments](moments/) | Browse photos, like a post and open its comments. | [Web](recordings/moments-web.mp4) · [iPhone](recordings/moments-iphone.mp4) |

These are independent demonstrations with fictional accounts. Actions stay local. Both apps use a responsive layout, so try changing the window width.

## Run the web apps

Use Node.js 24 and npm. From this directory, install once and start either app.

```sh
npm ci
npm run timeline
```

Open [Timeline](http://localhost:3430). For [Moments](http://localhost:3431), run `npm run moments` in another terminal. Use `npm run build` to generate both static sites in their respective `out/` directories.

## What runs on a phone?

The iPhone recordings use the next-native SDK. This repository includes the complete app source and both native configuration files. The SDK itself is private and is required to build the native versions. The web examples run independently with a small [tab bar adapter](web/) that uses Next.js links.

If you have the SDK, install your copy of `@next-native/core` locally. In the example you want to run, remove the `@next-native/core/tab-bar` path alias from `tsconfig.json`. In `next.config.ts`, import `withNextNative` from `@next-native/core/next` and change the default export to `withNextNative(config)`. Run `npx next-native check` from that example's directory before building with the SDK.

## How much code is shared?

Run `npm run shared` to reproduce these counts. Each percentage counts nonblank TypeScript, TSX and CSS lines in the shared `app/` directory, divided by those lines plus the 28 lines in the standalone web adapter.

| App | Shared app files | Total including adapter | Shared source |
| --- | ---: | ---: | ---: |
| Timeline | 819 | 847 | 96.7% |
| Moments | 2,633 | 2,661 | 98.9% |

This measures source files. A shared file can contain responsive styles or components only shown at certain screen sizes. The count excludes build configuration, dependencies, the SDK, generated code and assets.

## Media

See [Moments credits](moments/CREDITS.md) and [Timeline photo sources](timeline/photo-sources.md) for image, video and font credits. The example apps have no affiliation with the social networks that inspired their interfaces.
