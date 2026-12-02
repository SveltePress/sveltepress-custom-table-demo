# SveltePress Custom Table Demo (`mdsvex-table` via `rehypePlugins`)

Minimal runnable example for [SveltePress/sveltepress#491](https://github.com/SveltePress/sveltepress/issues/491) showing how to remap standard Markdown table elements (`table`, `thead`, `tbody`, `tr`, `th`, `td`) to custom Svelte components — here [`mdsvex-table`](https://github.com/WJSoftware/mdsvex-table) — in an individual SveltePress project without writing a custom theme.

## How it works

See the second commit diff (`feat: remap Markdown tables to mdsvex-table via rehypePlugins`) for the exact minimal changes on top of `npm create @sveltepress@latest`:

1. **`vite.config.ts`**: A ~30-line generic `remapElements(source, map)` rehype plugin rewrites matching HAST elements to PascalCase Svelte component tags and merges the `import` statement into the page's `<script>` block (preserving `<script module>` and existing imports injected by SveltePress). You can swap `'mdsvex-table'` for any package or alias exporting your own Svelte components.
2. **`src/routes/+layout.svelte`**: Calls `setTableContext(new TableContext({ breakpoint: 768, emptyCellContent: '—' }))` and styles `mdsvex-table`'s list mode using `@sveltepress/theme-default` CSS variables (`--svp-divider`, `--svp-expansion-bg`, `--svp-c-heading`) for light and dark mode compatibility. You can also place `setTableContext(...)` in any nested `+layout.svelte` for per-section configuration.
3. **`src/routes/tables/+page.md`**: Standard Markdown table whose column headers contain a custom Svelte SVG icon component (`<HeaderIcon />`), inline code, and links — all preserved when `mdsvex-table` switches to list mode below `768px`.

## Notes

- **Static prerender vs. SSR**: This GitHub Pages demo uses `@sveltejs/adapter-static` and `prerender = true`, so initial HTML renders in table mode and switches to list mode on hydration below `768px`. Because SveltePress runs on SvelteKit, cookie-based SSR selection works by switching to a server adapter (e.g., `@sveltejs/adapter-cloudflare`, `@sveltejs/adapter-node`) and disabling `prerender` on those routes.
- **Upcoming `@sveltepress/theme-default` scroll wrapper**: Once `@sveltepress/theme-default` releases the built-in `.svp-table-scroll` container, passing `rehypePlugins: [remapElements(...)]` (array form) runs after the theme's plugin and keeps the outer scroll container (you may want to remove the outer border on `[data-mdsvex-table='table']` to avoid a double border). Passing the orderer function `rehypePlugins: (themePlugins) => [remapElements(...), ...themePlugins]` runs before `tableScroll` and skips the wrapper altogether.
- **Note on `@sveltepress/theme-default@8.12.3`**: The demo table is kept compact so it fits comfortably in the 950–1240px desktop viewport range prior to the `.svp-table-scroll` release.

## Run locally

```bash
npm install
npm run dev
```

Then open `/tables/` and resize below `768px` (or toggle DevTools device emulation).
