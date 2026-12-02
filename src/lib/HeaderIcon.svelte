<script lang="ts">
  const { name = 'feature' }: { name?: 'feature' | 'code' | 'link' } = $props()
</script>

<svg
  class="demo-header-icon"
  viewBox="0 0 24 24"
  width="15"
  height="15"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  {#if name === 'code'}
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  {:else if name === 'link'}
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  {:else}
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  {/if}
</svg>

<style>
  .demo-header-icon {
    display: inline-block;
    vertical-align: -0.18em;
    margin-right: 0.35rem;
    color: var(--svp-primary-deep, #e11d48);
  }
  :global(html.dark) .demo-header-icon {
    color: var(--svp-primary, #fb7185);
  }
</style>
