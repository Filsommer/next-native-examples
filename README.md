# X-Clone and Instagram-Clone

Two Next.js App Router examples for next-native. Each app uses the same routes, components, styles and local data on the web and on iPhone. The recordings show Chromium and native builds running in an iPhone 17 Pro simulator.

| Example | Try this | Recordings |
| --- | --- | --- |
| [X-Clone](timeline/) | Switch feeds instantly on the web or swipe between them on iPhone. | [Web](recordings/timeline-web.mp4) · [iPhone](recordings/timeline-iphone.mp4) |
| [Instagram-Clone](moments/) | Browse photos, like a post and open its comments. | [Web](recordings/moments-web.mp4) · [iPhone](recordings/moments-iphone.mp4) |

These are independent demonstrations with fictional accounts. Actions stay local. Both apps use a responsive layout, so try changing the window width.

## Clone one app

Each app has its own lockfile, components, web adapters and assets. These shallow clones download only the selected app. Use Node.js 24 and npm.

### X-Clone

```sh
git clone --depth 1 --branch codex/x-clone https://github.com/Filsommer/next-native-examples.git x-clone
cd x-clone
npm ci
npm run dev
```

### Instagram-Clone

```sh
git clone --depth 1 --branch codex/instagram-clone https://github.com/Filsommer/next-native-examples.git instagram-clone
cd instagram-clone
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). If you already have the main branch, run `npm ci` and `npm run dev` inside either `timeline/` or `moments/`. Each folder builds independently with `npm run build`.

## What runs on a phone?

The iPhone recordings show the same app source running with the private next-native SDK. The web builds run on their own. Each app’s README covers native setup for developers with SDK access.

## How much code is shared?

On the main branch, run `node shared.mjs` to reproduce these counts. Each percentage counts nonblank TypeScript, TSX and CSS lines in the shared `app/` directory, divided by those lines plus the lines in its standalone web adapters. Both apps use a 28-line tab bar adapter. X-Clone also uses a one-line platform check.

| App | Shared app files | Total including adapter | Shared source |
| --- | ---: | ---: | ---: |
| X-Clone | 820 | 849 | 96.6% |
| Instagram-Clone | 2,634 | 2,662 | 98.9% |

This measures source files. A shared file can contain responsive styles or components only shown at certain screen sizes. The count excludes build configuration, dependencies, the SDK, generated code and assets.

## Media

See [Instagram-Clone credits](moments/CREDITS.md) and [X-Clone photo sources](timeline/photo-sources.md) for image, video and font credits. The example apps have no affiliation with the social networks that inspired their interfaces.
