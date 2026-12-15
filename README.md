# Product Listing Page (Next.js + Fake Store API)

A mock e-commerce product listing page (PLP) built with Next.js, React and TypeScript, using data from the [Fake Store API](https://fakestoreapi.com).

**Features**
- Responsive product grid with 2, 3 or 4 columns depending on screen width.
- Reusable product tiles showing image, title, category, price, star rating and an Add to Cart button.
- A category filter (dropdown with "All" and a Clear link) that applies without a page reload.
- Infinite scroll with no duplicate products. It stops once every matching product is shown.
- A promo banner inside the grid. Its row and component type are set in config.
- Loading, empty and error states, each with retry.

## Local setup

### Prerequisites
- **Node.js 20.9 or later** (required by Next.js 16). Check with `node -v`.
- **npm** (comes with Node).
- Internet access: product data and images load from `fakestoreapi.com`.

No API keys or environment variables are needed.

### Install and run

```bash
git clone https://github.com/sudhanshu7277/loblaws-products-next-asslgnment.git
cd loblaws-products-next-asslgnment/products-list
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Other scripts
Run these from `products-list/`:

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Creates a production build |
| `npm start` | Serves the production build (run `npm run build` first) |
| `npm run lint` | Runs ESLint |
| `npx tsc --noEmit` | Type-checks the project |

## Configuring the promo banner

Rich content is set in [`products-list/config/richContent.ts`](products-list/config/richContent.ts):

```ts
{
  id: "holiday-promo",
  afterRow: 2,               // insert after this many product rows (0 = top of grid)
  whenTooFewRows: "append",  // list too short? "append" = after the last row, "hide" = leave out
  content: {
    type: "promoBanner",     // which component to render
    props: { title: "Holiday deals are here", /* … */ },
  },
}
```

- **Rows follow the layout.** `afterRow: 2` means after the 2nd row on every screen size: after 8 products on desktop (4 columns) and after 4 on mobile (2 columns).
- **Moving the banner** only needs a new `afterRow` value. No component code changes.
- **With infinite scroll,** the banner appears once its row has been revealed.
- **With filtering,** a category too short for the row shows the banner after its last row, or omits it if `whenTooFewRows` is `"hide"`.

### Adding a new rich content type
For example, a section header:
1. Add its props to `RichContentPropsMap` in `types/richContent.ts`.
2. Create the component in `components/rich-content/`.
3. Register it in `components/rich-content/registry.tsx`. TypeScript reports an error until every type is registered.
4. Use it in `config/richContent.ts`.

The grid rendering and placement logic don't change.

## Architecture

Data flows through these steps:

```
CategoryFilter → useProducts (fetch, cancel stale requests)
              → useProgressiveList (infinite scroll: reveal whole rows at a time)
              → buildGridItems (pure: insert rich content at row boundaries)
              → ProductGrid (renders products + rich content, knows nothing about placement)
```

```
products-list/
├── app/                    # Route, layout, global styles
├── components/
│   ├── product/            # ProductTile, StarRating, AddToCartButton
│   ├── grid/               # ProductListing (container), ProductGrid, InfiniteScrollFooter
│   ├── filters/            # CategoryFilter
│   ├── rich-content/       # PromoBanner + registry (type → component)
│   └── states/             # Loading skeleton, empty/error message
├── config/
│   ├── grid.ts             # Column breakpoints, page size (one source for both)
│   └── richContent.ts      # Rich content slots
├── hooks/                  # useAsync, useProducts, useCategories, useColumnCount,
│                           # useProgressiveList, useInfiniteScroll
├── lib/
│   ├── api/fakestore.ts    # Typed API client (timeouts, errors, cancellation)
│   └── grid/buildGridItems.ts
└── types/                  # Product and rich content types
```

**Key decisions**
- **One source for column counts.** The grid's columns come from `config/grid.ts` through `useColumnCount`, so the CSS layout and the banner's row position always agree.
- **Pages are whole rows,** so every page ends on a complete row at any breakpoint.
- **Stale responses are discarded.** Changing the filter cancels the request in flight, so a slow earlier response can't overwrite a newer one.

## AI tools used

- **Claude Code** (Claude Opus 5.5), running in VS Code. It was used to break down the requirements, plan the architecture and folder structure, and generate the code.
- **Review and refinement.** I reviewed the generated code at each step and ran type-checks, lint and production builds. Scroll and filter behaviour was tested by driving headless Chrome.
- **Bugs found in review:**
  - Infinite scroll stalled at 16 of 20 products on tall screens.
  - Switching back to "All" restored the old scroll position instead of resetting.

## Known limitations and trade-offs

- **No server pagination.** The Fake Store API has no offset or cursor and only about 20 products. Infinite scroll therefore reveals already-downloaded products a page at a time, so new rows appear instantly with no "loading more" spinner. With a paginated API, `useProgressiveList` would be replaced by page-by-page fetching. The scroll trigger and grid would stay the same.
- **Products are fetched in the browser,** so the first paint shows a skeleton and product content is not server-rendered (not ideal for SEO). With more time I'd fetch on the server with `"use cache"` and filter on the client.
- **The filter isn't saved in the URL.** Refreshing the page resets it to All.
- **Add to Cart only gives visual feedback,** because cart functionality was out of scope.
- **Prices are shown in USD.** The API doesn't specify a currency, so this is an assumption.
- **The loading skeleton uses CSS breakpoints** that mirror `config/grid.ts`. It renders before JavaScript knows the screen width.
- **There's no automated test suite.** Logic was checked with ad-hoc scripts and headless Chrome. Next steps would be unit tests for `buildGridItems` and `useProgressiveList`, and a Playwright end-to-end test for scroll and filter.
- **The design is light-theme only.**
