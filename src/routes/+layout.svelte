<script lang="ts">
  import { setTableContext, TableContext } from 'mdsvex-table'

  const { children } = $props()

  // Any SvelteKit +layout.svelte (root or nested) can configure mdsvex-table per layout.
  setTableContext(new TableContext({
    breakpoint: 768,
    emptyCellContent: '—',
  }))
</script>

{@render children?.()}

<style>
  /* List-mode styles for mdsvex-table (below the 768px breakpoint).
     Above 768px, mdsvex-table renders a normal <table> styled by @sveltepress/theme-default. */
  :global([data-mdsvex-table='table']) {
    margin: 1.5rem 0;
    border: 1px solid var(--svp-divider);
    border-radius: 8px;
    font-size: 0.9em;
    overflow: hidden;
  }

  :global([data-mdsvex-table='tbody'] > [data-mdsvex-table='tr']) {
    padding: 0.75rem 1rem;
    border-bottom: 1px solid var(--svp-divider);
  }

  :global([data-mdsvex-table='tbody'] > [data-mdsvex-table='tr']:last-child) {
    border-bottom: 0;
  }

  :global([data-mdsvex-table='tbody'] > [data-mdsvex-table='tr']:nth-child(even)) {
    background-color: var(--svp-expansion-bg);
  }

  :global([data-mdsvex-table='tbody'] dl) {
    display: grid;
    grid-template-columns: minmax(6.5rem, 38%) 1fr;
    gap: 0.45rem 1rem;
    margin: 0;
  }

  :global([data-mdsvex-table='tbody'] :is(dt, dd)) {
    margin: 0;
    min-width: 0;
  }

  :global([data-mdsvex-table='tbody'] [data-mdsvex-table='th']) {
    font-weight: 600;
    color: var(--svp-c-heading);
  }

  :global([data-mdsvex-table-empty]) {
    opacity: 0.55;
  }
</style>
