---
title: Responsive Markdown Tables
description: Remapping Markdown tables to mdsvex-table via a rehype plugin in SveltePress
---

<script lang="ts">
  import HeaderIcon from '../../lib/HeaderIcon.svelte'
</script>

This page is written in plain Markdown. A small `rehypePlugins` transform in `vite.config.ts` remaps `table`, `thead`, `tbody`, `tr`, `th`, and `td` to the Svelte components exported by [`mdsvex-table`](https://github.com/WJSoftware/mdsvex-table), and `src/routes/+layout.svelte` configures `TableContext` with `breakpoint: 768`.

Resize the viewport below **768px** (or open DevTools device mode) to see the table switch to list mode while preserving the **custom Svelte icon components**, **inline code**, and **links** inside the column headers:

| <HeaderIcon name="feature" /> Aspect | <HeaderIcon name="code" /> `Config` | <HeaderIcon name="link" /> [Reference](https://sveltepress.site/) |
| --- | --- | --- |
| Element remapping | `rehypePlugins` | [Vite plugin options](https://sveltepress.site/reference/vite-plugin/) |
| Per-layout context | `+layout.svelte` | [Layout hierarchy](https://sveltepress.site/guide/introduction/#Layout-hierarchy) |
| Svelte in Markdown | `<HeaderIcon />` | [Svelte in markdown](https://sveltepress.site/guide/markdown/svelte-in-markdown/) |
| Empty cell fallback | | Uses `emptyCellContent` |

:::tip[Static prerender vs. SSR]
This demo is deployed with `@sveltejs/adapter-static` and `prerender = true`, so the server HTML always starts in table mode and switches to list mode on hydration below `768px`. Because SveltePress runs on SvelteKit, cookie-based SSR selection works the same way as in any SvelteKit app: switch to a server adapter (such as `@sveltejs/adapter-cloudflare` or `@sveltejs/adapter-node`) and disable `prerender` on those routes.
:::
