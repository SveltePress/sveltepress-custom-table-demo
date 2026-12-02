import process from 'node:process'
import adapter from '@sveltejs/adapter-static'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import { defaultTheme } from '@sveltepress/theme-default'
import { sveltepress } from '@sveltepress/vite'
import { defineConfig } from 'vite'

const SCRIPT_OPEN = /^<script\b([^>]*)>/
const MODULE_ATTR = /(?:^|\s)(?:module(?:\s|=|$)|context=["']module["'])/

/**
 * Generic rehype plugin that remaps Markdown HTML elements to Svelte components
 * exported by `source`, e.g. `{ table: 'table', thead: 'thead', ... }`.
 */
function remapElements(source: string, map: Record<string, string>) {
  const local = Object.fromEntries(
    Object.keys(map).map(tag => [tag, `Md${tag[0].toUpperCase()}${tag.slice(1)}`]),
  )
  const specifiers = Object.entries(map).map(([tag, name]) => `${name} as ${local[tag]}`)
  const importLine = `import { ${specifiers.join(', ')} } from '${source}'`

  return () => (tree: any) => {
    let used = false
    const scripts: any[] = []
    const walk = (node: any) => {
      if (node.type === 'element' && Object.hasOwn(local, node.tagName)) {
        node.tagName = local[node.tagName]
        used = true
      }
      else if (node.type === 'raw' && SCRIPT_OPEN.test(node.value)) {
        scripts.push(node)
      }
      node.children?.forEach(walk)
    }
    walk(tree)
    if (!used)
      return

    const isModule = (node: any) => MODULE_ATTR.test(SCRIPT_OPEN.exec(node.value)![1])
    const target = scripts.find(node => !isModule(node)) ?? scripts[0]
    if (!target)
      tree.children.unshift({ type: 'raw', value: `<script>\n${importLine}\n</script>` })
    else if (!target.value.includes(importLine))
      target.value = target.value.replace(SCRIPT_OPEN, (open: string) => `${open}\n${importLine}`)
  }
}

const base = process.env.BASE_PATH ?? ''

const config = defineConfig({
  plugins: [
    sveltepress({
      theme: defaultTheme({
        navbar: [
          { title: 'Responsive Tables Demo', to: '/tables/' },
        ],
        sidebar: {
          '/tables/': [
            {
              title: 'Demo',
              items: [
                { title: 'Responsive Tables', to: '/tables/' },
              ],
            },
          ],
        },
        github: 'https://github.com/SveltePress/sveltepress',
        logo: '/sveltepress.svg',
      }),
      siteConfig: {
        title: 'SveltePress Custom Table Demo',
        description: 'Minimal SveltePress demo remapping Markdown tables to mdsvex-table via rehypePlugins',
      },
      // Array form runs after theme-default's rehype plugins (keeping .svp-table-scroll once released).
      // Use `(themePlugins) => [remapElements(...), ...themePlugins]` to opt out of theme wrappers instead.
      rehypePlugins: [
        remapElements('mdsvex-table', {
          table: 'table',
          thead: 'thead',
          tbody: 'tbody',
          tr: 'tr',
          th: 'th',
          td: 'td',
        }),
      ],
      svelteKitOptions: {
        preprocess: [vitePreprocess()],
        adapter: adapter({
          pages: 'dist',
        }),
        paths: {
          base,
          relative: false,
        },
      },
    }),
  ],
})

export default config
