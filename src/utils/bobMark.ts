// Inline em-scaled symmetrical contrast Bob mark + lowercase Plus Jakarta Sans wordmark
// for HTML strings rendered via `set:html` (nav links, footnotes, widget headlines/copy).

export const BOB_MARK_HTML =
  '<span class="not-prose inline-flex items-baseline gap-[0.22em] whitespace-nowrap"><span class="inline-flex h-[1.02em] w-[1.02em] shrink-0 translate-y-[0.12em] items-center justify-center rounded-full bg-neutral-950 p-[0.13em] dark:bg-neutral-200" aria-hidden="true"><img src="/brand/bob-mascot-dark.png" alt="" width="64" height="64" loading="lazy" decoding="async" class="m-0 block h-full w-full rounded-none object-contain shadow-none dark:hidden" /><img src="/brand/bob-mascot-light.png" alt="" width="64" height="64" loading="lazy" decoding="async" class="m-0 hidden h-full w-full rounded-none object-contain shadow-none dark:block" /></span><span class="font-brand">bob</span></span>';

// High-contrast variant for surfaces that are always dark (e.g. Announcement bar).
export const BOB_MARK_ON_DARK_HTML =
  '<span class="not-prose inline-flex items-baseline gap-[0.22em] whitespace-nowrap"><span class="inline-flex h-[1.02em] w-[1.02em] shrink-0 translate-y-[0.12em] items-center justify-center rounded-full bg-neutral-200 p-[0.13em]" aria-hidden="true"><img src="/brand/bob-mascot-light.png" alt="" width="64" height="64" loading="eager" decoding="async" class="m-0 block h-full w-full rounded-none object-contain shadow-none" /></span><span class="font-brand">bob</span></span>';
