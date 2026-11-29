# Real Angular rendering and hydration lessons

Run `npm run ssr` from the workspace root. The server listens on http://localhost:4202. The main studio embeds these actual pages for prompts 181–190 and 270.

| Route                                                      | What to inspect                                                    |
| ---------------------------------------------------------- | ------------------------------------------------------------------ |
| `/prompt-181`                                              | Meaningful server HTML before JavaScript                           |
| `/prompt-182/server`, `/client`, `/static`                 | SSR, CSR and prerender strategies                                  |
| `/prompt-183/book`, `/pen`                                 | Parameterized prerender artifacts                                  |
| `/prompt-184/server/known`, `/client/known`, `/none/known` | Prerender fallbacks for unknown IDs                                |
| `/prompt-185`                                              | Compatible initial DOM followed by an Angular-owned browser update |
| `/prompt-186`, `/prompt-187`                               | Incremental hydration and replay of the activating interaction     |
| `/prompt-188`                                              | Transfer caching of a public API response; start `npm run api`     |
| `/prompt-189`                                              | Server title, meta description, canonical URL and escaped JSON-LD  |
| `/prompt-190`                                              | Owned state and browser-only measurements                          |
| `/prompt-270`                                              | Corrected hydration debugging example                              |

Run `npm run build:ssr` to produce the Node server and six prerendered routes. The render policies are in `src/app/app.routes.server.ts`; the browser routes and input binding are configured separately. Angular 22 client hydration includes incremental hydration and event replay by default.

The SSR engine explicitly allows localhost and 127.0.0.1. Set `COURSE_ALLOWED_HOSTS` to a comma-separated list of actual deployment hostnames when hosting the Node server. Keep host validation enabled; do not use a wildcard as a substitute for configuring the expected hosts.

The public transfer-cache example uses the classroom API origin on port 4300. Configure an appropriate backend origin for a real container network and never transfer-cache private authenticated responses without an explicit safe policy.

The opt-in URL `/prompt-270?breakHydration=1` deliberately mutates server-owned DOM before bootstrap. It is a debugging fixture that produces NG05xx evidence. The default route preserves the initial structure and updates a Signal through `afterNextRender`. Read the actual `src/main.ts` fixture and the Playwright SSR tests to compare both paths.
