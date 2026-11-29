import { PrerenderFallback, RenderMode, ServerRoute } from '@angular/ssr';
export const serverRoutes: ServerRoute[] = [
  { path: 'prompt-182/client', renderMode: RenderMode.Client },
  { path: 'prompt-182/static', renderMode: RenderMode.Prerender },
  {
    path: 'prompt-183/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => [{ id: 'book' }, { id: 'pen' }],
  },
  {
    path: 'prompt-184/server/:id',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.Server,
    getPrerenderParams: async () => [{ id: 'known' }],
  },
  {
    path: 'prompt-184/client/:id',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.Client,
    getPrerenderParams: async () => [{ id: 'known' }],
  },
  {
    path: 'prompt-184/none/:id',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.None,
    getPrerenderParams: async () => [{ id: 'known' }],
  },
  { path: '**', renderMode: RenderMode.Server },
];
