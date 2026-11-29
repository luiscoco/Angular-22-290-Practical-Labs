# Angular 22: Complete Course with 290 Practical Labs

**Learn Angular by running real examples, inspecting their results and understanding the code.**

Author: **Luis Coco Enríquez**

![Angular course cover featuring Luis Coco Enríquez and his dogs](docs/assets/course-cover.png)

**290 focused labs · 36 teaching sections · 2 integrated capstones**

This is the student application workspace for _Angular 22: Complete Course with 290 Practical Labs_.
Each prompt has its own executable example, application route, source files and explanation.
Use the examples alongside the course videos, then change the code and test your understanding.

The Udemy course is not yet published. Enrollment details will be added here when available.

**[Explore the course curriculum](docs/COURSE_CURRICULUM.md)** · **[Start running the examples](#run)** · **[Find a prompt](#lesson-guide)**

<!-- Add the instructor's verified public Udemy enrollment URL here when available. -->

## What you can practise

- Build standalone components with TypeScript, modern templates, Signals and reusable UI patterns.
- Connect interfaces to HTTP APIs, RxJS streams, resources, routing and application state.
- Create validated workflows with Reactive Forms and Signal Forms.
- Explore Angular Material, CDK, Angular Aria, accessibility and route transitions.
- Work through SSR, hydration, performance, security, localization and offline behavior.
- Test, debug and modernize applications, then combine the techniques in two capstones.

The inventory capstone connects Angular to an ASP.NET API. The tenant dashboard combines
forms, reactive state, authorized data and live events. These are focused learning applications;
their guides distinguish classroom adapters from the configuration needed for production.

## Choose your starting point

**New to Angular?** Bring basic HTML, CSS and JavaScript knowledge, then follow the
[36-section teaching order](docs/COURSE_CURRICULUM.md). TypeScript foundations come early.

**Already using Angular?** Find a specific prompt below and work through its README,
source and expected result. The workspace targets Angular 22.3; developer-preview and
browser-dependent topics are identified in the lesson guides.

**Following a video?** Match its original prompt number to `/prompt-NNN` and
`src/app/lessons/prompt-NNN/`. Teaching-order lesson numbers and original prompt IDs
can differ; the curriculum maps both.

## A practical learning routine

1. Read the prompt goal and predict the result.
2. Run the matching route and inspect the input and output.
3. Trace the component, template and any supporting service.
4. Make one deliberate change and test an edge case.
5. Complete the section assignment and explain what changed.

For course questions, include the prompt ID, the relevant command, your expected result
and the actual error or behavior in the Udemy course Q&A.

## Run

```powershell
git clone https://github.com/luiscoco/Angular-22-290-Practical-Labs.git
cd Angular-22-290-Practical-Labs
npm ci
npm start
```

Use Node.js 24.21 or a version supported by the `engines` field in `package.json`.
Open http://localhost:4200 and select a lesson, or open `/prompt-001` through `/prompt-290` directly.

Start these services in separate terminals from the workspace root as needed:

| Command              | Lessons                    | Service                                          |
| -------------------- | -------------------------- | ------------------------------------------------ |
| `npm run api`        | Lessons using `/api`       | Classroom API on port 4300                       |
| `npm run ssr`        | 181–190, 270 and 283–286   | Server rendering and hydration on port 4202      |
| `npm run api:dotnet` | 239                        | Inventory API on port 4401; requires .NET 11 SDK |
| `npm run admin`      | Library consumer exercises | Administration app on port 4201                  |

See the [SSR guide](projects/ssr-lessons/README.md), [inventory backend guide](backend/README.md),
and [library guide](projects/course-ui/README.md) for their setup and observation steps.
The classroom API is also needed by SSR prompt 188.

## Verification commands

| Command                      | Checks                                                    |
| ---------------------------- | --------------------------------------------------------- |
| `npm run lint`               | TypeScript and Angular template lint                      |
| `npm run format:check`       | Source formatting                                         |
| `npm run build:all`          | Library, studio, administration and SSR production builds |
| `npm test -- --watch=false`  | Studio unit tests                                         |
| `npm run test:library`       | Public library contract                                   |
| `npm run test:e2e`           | All lesson routes and browser workflows                   |
| `npm run test:pwa`           | Offline behavior using the built production application   |
| `npm run test:inventory:e2e` | Angular inventory workflow; starts its required servers   |
| `npm run test:inventory`     | Inventory HTTP contract; start `npm run api:dotnet` first |

Browser tests require `npx playwright install chromium`. Build with `npm run build` before
running the PWA tests. `npm run quality` runs the main lint, build, unit, browser and PWA checks.
Inventory tests are separate commands. The HTML browser report is in `playwright-report/`;
lesson screenshots are in `docs/screenshots/`.

## Lesson guide

| Prompt | Application and explanation                                                    |
| ------ | ------------------------------------------------------------------------------ |
| 001    | [Angular installation](src/app/lessons/prompt-001/README.md)                   |
| 002    | [Angular CLI](src/app/lessons/prompt-002/README.md)                            |
| 003    | [Project structure](src/app/lessons/prompt-003/README.md)                      |
| 004    | [Application bootstrap](src/app/lessons/prompt-004/README.md)                  |
| 005    | [Angular configuration](src/app/lessons/prompt-005/README.md)                  |
| 006    | [TypeScript configuration](src/app/lessons/prompt-006/README.md)               |
| 007    | [ESLint and formatting](src/app/lessons/prompt-007/README.md)                  |
| 008    | [Development workflow](src/app/lessons/prompt-008/README.md)                   |
| 009    | [Angular workspaces](src/app/lessons/prompt-009/README.md)                     |
| 010    | [Angular build system](src/app/lessons/prompt-010/README.md)                   |
| 011    | [Types and interfaces](src/app/lessons/prompt-011/README.md)                   |
| 012    | [Generics](src/app/lessons/prompt-012/README.md)                               |
| 013    | [Utility types](src/app/lessons/prompt-013/README.md)                          |
| 014    | [Discriminated unions](src/app/lessons/prompt-014/README.md)                   |
| 015    | [Strict null checks](src/app/lessons/prompt-015/README.md)                     |
| 016    | [Async programming](src/app/lessons/prompt-016/README.md)                      |
| 017    | [Functional programming](src/app/lessons/prompt-017/README.md)                 |
| 018    | [Typed events](src/app/lessons/prompt-018/README.md)                           |
| 019    | [Generics in services](src/app/lessons/prompt-019/README.md)                   |
| 020    | [TypeScript architecture](src/app/lessons/prompt-020/README.md)                |
| 021    | [Standalone components](src/app/lessons/prompt-021/README.md)                  |
| 022    | [Component architecture](src/app/lessons/prompt-022/README.md)                 |
| 023    | [CSS encapsulation](src/app/lessons/prompt-023/README.md)                      |
| 024    | [Host styling](src/app/lessons/prompt-024/README.md)                           |
| 025    | [Content projection](src/app/lessons/prompt-025/README.md)                     |
| 026    | [Dynamic components](src/app/lessons/prompt-026/README.md)                     |
| 027    | [Template composition](src/app/lessons/prompt-027/README.md)                   |
| 028    | [Reusable UI components](src/app/lessons/prompt-028/README.md)                 |
| 029    | [Component animations](src/app/lessons/prompt-029/README.md)                   |
| 030    | [Responsive components](src/app/lessons/prompt-030/README.md)                  |
| 031    | [Signal inputs](src/app/lessons/prompt-031/README.md)                          |
| 032    | [Input transformations](src/app/lessons/prompt-032/README.md)                  |
| 033    | [Component outputs](src/app/lessons/prompt-033/README.md)                      |
| 034    | [Two-way binding](src/app/lessons/prompt-034/README.md)                        |
| 035    | [Input derivation](src/app/lessons/prompt-035/README.md)                       |
| 036    | [View queries](src/app/lessons/prompt-036/README.md)                           |
| 037    | [Content queries](src/app/lessons/prompt-037/README.md)                        |
| 038    | [Lifecycle hooks](src/app/lessons/prompt-038/README.md)                        |
| 039    | [Render callbacks](src/app/lessons/prompt-039/README.md)                       |
| 040    | [Resource cleanup](src/app/lessons/prompt-040/README.md)                       |
| 041    | [Interpolation](src/app/lessons/prompt-041/README.md)                          |
| 042    | [Property binding](src/app/lessons/prompt-042/README.md)                       |
| 043    | [Event binding](src/app/lessons/prompt-043/README.md)                          |
| 044    | [Conditional rendering](src/app/lessons/prompt-044/README.md)                  |
| 045    | [Loops](src/app/lessons/prompt-045/README.md)                                  |
| 046    | [Switch blocks](src/app/lessons/prompt-046/README.md)                          |
| 047    | [Local variables](src/app/lessons/prompt-047/README.md)                        |
| 048    | [Template references](src/app/lessons/prompt-048/README.md)                    |
| 049    | [Modern expressions](src/app/lessons/prompt-049/README.md)                     |
| 050    | [Template safety](src/app/lessons/prompt-050/README.md)                        |
| 051    | [Writable Signals](src/app/lessons/prompt-051/README.md)                       |
| 052    | [Computed Signals](src/app/lessons/prompt-052/README.md)                       |
| 053    | [Signal dependencies](src/app/lessons/prompt-053/README.md)                    |
| 054    | [Linked Signals](src/app/lessons/prompt-054/README.md)                         |
| 055    | [Effects](src/app/lessons/prompt-055/README.md)                                |
| 056    | [Custom equality](src/app/lessons/prompt-056/README.md)                        |
| 057    | [Untracked reads](src/app/lessons/prompt-057/README.md)                        |
| 058    | [Observable interoperability](src/app/lessons/prompt-058/README.md)            |
| 059    | [Signal interoperability](src/app/lessons/prompt-059/README.md)                |
| 060    | [Zoneless applications](src/app/lessons/prompt-060/README.md)                  |
| 061    | [Resource API](src/app/lessons/prompt-061/README.md)                           |
| 062    | [Resource parameters](src/app/lessons/prompt-062/README.md)                    |
| 063    | [Resource cancellation](src/app/lessons/prompt-063/README.md)                  |
| 064    | [Resource states](src/app/lessons/prompt-064/README.md)                        |
| 065    | [Resource refresh](src/app/lessons/prompt-065/README.md)                       |
| 066    | [HTTP resources](src/app/lessons/prompt-066/README.md)                         |
| 067    | [Reactive HTTP queries](src/app/lessons/prompt-067/README.md)                  |
| 068    | [Resource transformations](src/app/lessons/prompt-068/README.md)               |
| 069    | [Dependent resources](src/app/lessons/prompt-069/README.md)                    |
| 070    | [Resource architecture](src/app/lessons/prompt-070/README.md)                  |
| 071    | [Global services](src/app/lessons/prompt-071/README.md)                        |
| 072    | [Injectable services](src/app/lessons/prompt-072/README.md)                    |
| 073    | [Dependency injection](src/app/lessons/prompt-073/README.md)                   |
| 074    | [Injection tokens](src/app/lessons/prompt-074/README.md)                       |
| 075    | [Provider scopes](src/app/lessons/prompt-075/README.md)                        |
| 076    | [Factory providers](src/app/lessons/prompt-076/README.md)                      |
| 077    | [Async injection](src/app/lessons/prompt-077/README.md)                        |
| 078    | [Injection context](src/app/lessons/prompt-078/README.md)                      |
| 079    | [App initialization](src/app/lessons/prompt-079/README.md)                     |
| 080    | [DI architecture](src/app/lessons/prompt-080/README.md)                        |
| 081    | [Attribute directives](src/app/lessons/prompt-081/README.md)                   |
| 082    | [Keyboard directives](src/app/lessons/prompt-082/README.md)                    |
| 083    | [Host directives](src/app/lessons/prompt-083/README.md)                        |
| 084    | [Structural directives](src/app/lessons/prompt-084/README.md)                  |
| 085    | [Built-in pipes](src/app/lessons/prompt-085/README.md)                         |
| 086    | [Custom pipes](src/app/lessons/prompt-086/README.md)                           |
| 087    | [AsyncPipe](src/app/lessons/prompt-087/README.md)                              |
| 088    | [DOM manipulation](src/app/lessons/prompt-088/README.md)                       |
| 089    | [Template outlets](src/app/lessons/prompt-089/README.md)                       |
| 090    | [Angular Elements](src/app/lessons/prompt-090/README.md)                       |
| 091    | [Router setup](src/app/lessons/prompt-091/README.md)                           |
| 092    | [Navigation](src/app/lessons/prompt-092/README.md)                             |
| 093    | [Route parameters](src/app/lessons/prompt-093/README.md)                       |
| 094    | [Query parameters](src/app/lessons/prompt-094/README.md)                       |
| 095    | [Nested routes](src/app/lessons/prompt-095/README.md)                          |
| 096    | [Lazy components](src/app/lessons/prompt-096/README.md)                        |
| 097    | [Lazy route groups](src/app/lessons/prompt-097/README.md)                      |
| 098    | [Route guards](src/app/lessons/prompt-098/README.md)                           |
| 099    | [Route resolvers](src/app/lessons/prompt-099/README.md)                        |
| 100    | [Redirects and errors](src/app/lessons/prompt-100/README.md)                   |
| 101    | [Component input binding](src/app/lessons/prompt-101/README.md)                |
| 102    | [Preloading](src/app/lessons/prompt-102/README.md)                             |
| 103    | [Route metadata](src/app/lessons/prompt-103/README.md)                         |
| 104    | [Router events](src/app/lessons/prompt-104/README.md)                          |
| 105    | [Unsaved changes](src/app/lessons/prompt-105/README.md)                        |
| 106    | [Named outlets](src/app/lessons/prompt-106/README.md)                          |
| 107    | [Route reuse](src/app/lessons/prompt-107/README.md)                            |
| 108    | [Platform navigation](src/app/lessons/prompt-108/README.md)                    |
| 109    | [Route injector cleanup](src/app/lessons/prompt-109/README.md)                 |
| 110    | [Navigation UX](src/app/lessons/prompt-110/README.md)                          |
| 111    | [HTTP setup](src/app/lessons/prompt-111/README.md)                             |
| 112    | [CRUD operations](src/app/lessons/prompt-112/README.md)                        |
| 113    | [HTTP parameters](src/app/lessons/prompt-113/README.md)                        |
| 114    | [HTTP interceptors](src/app/lessons/prompt-114/README.md)                      |
| 115    | [Error handling](src/app/lessons/prompt-115/README.md)                         |
| 116    | [Timeouts and retries](src/app/lessons/prompt-116/README.md)                   |
| 117    | [Authentication headers](src/app/lessons/prompt-117/README.md)                 |
| 118    | [File uploads](src/app/lessons/prompt-118/README.md)                           |
| 119    | [HTTP caching](src/app/lessons/prompt-119/README.md)                           |
| 120    | [API orchestration](src/app/lessons/prompt-120/README.md)                      |
| 121    | [Observable basics](src/app/lessons/prompt-121/README.md)                      |
| 122    | [Subjects](src/app/lessons/prompt-122/README.md)                               |
| 123    | [Stream transformations](src/app/lessons/prompt-123/README.md)                 |
| 124    | [Reactive search](src/app/lessons/prompt-124/README.md)                        |
| 125    | [Concurrency operators](src/app/lessons/prompt-125/README.md)                  |
| 126    | [Stream combination](src/app/lessons/prompt-126/README.md)                     |
| 127    | [Shared streams](src/app/lessons/prompt-127/README.md)                         |
| 128    | [Error recovery](src/app/lessons/prompt-128/README.md)                         |
| 129    | [Lifecycle-safe subscriptions](src/app/lessons/prompt-129/README.md)           |
| 130    | [Real-time data](src/app/lessons/prompt-130/README.md)                         |
| 131    | [Template-driven forms](src/app/lessons/prompt-131/README.md)                  |
| 132    | [Typed Reactive Forms](src/app/lessons/prompt-132/README.md)                   |
| 133    | [Synchronous validation](src/app/lessons/prompt-133/README.md)                 |
| 134    | [Asynchronous validation](src/app/lessons/prompt-134/README.md)                |
| 135    | [Nested forms](src/app/lessons/prompt-135/README.md)                           |
| 136    | [Dynamic forms](src/app/lessons/prompt-136/README.md)                          |
| 137    | [Reactive form events](src/app/lessons/prompt-137/README.md)                   |
| 138    | [Validation timing](src/app/lessons/prompt-138/README.md)                      |
| 139    | [Custom form controls](src/app/lessons/prompt-139/README.md)                   |
| 140    | [Form workflows](src/app/lessons/prompt-140/README.md)                         |
| 141    | [Signal Forms setup](src/app/lessons/prompt-141/README.md)                     |
| 142    | [Signal-backed models](src/app/lessons/prompt-142/README.md)                   |
| 143    | [Schema validation](src/app/lessons/prompt-143/README.md)                      |
| 144    | [Conditional validation](src/app/lessons/prompt-144/README.md)                 |
| 145    | [Cross-field validation](src/app/lessons/prompt-145/README.md)                 |
| 146    | [Async validation](src/app/lessons/prompt-146/README.md)                       |
| 147    | [Field state](src/app/lessons/prompt-147/README.md)                            |
| 148    | [Nested and dynamic fields](src/app/lessons/prompt-148/README.md)              |
| 149    | [Custom Signal controls](src/app/lessons/prompt-149/README.md)                 |
| 150    | [Forms migration](src/app/lessons/prompt-150/README.md)                        |
| 151    | [Local state](src/app/lessons/prompt-151/README.md)                            |
| 152    | [Shared state](src/app/lessons/prompt-152/README.md)                           |
| 153    | [State transitions](src/app/lessons/prompt-153/README.md)                      |
| 154    | [Derived selectors](src/app/lessons/prompt-154/README.md)                      |
| 155    | [Entity collections](src/app/lessons/prompt-155/README.md)                     |
| 156    | [Optimistic updates](src/app/lessons/prompt-156/README.md)                     |
| 157    | [Undo and redo](src/app/lessons/prompt-157/README.md)                          |
| 158    | [Persistence](src/app/lessons/prompt-158/README.md)                            |
| 159    | [NgRx SignalStore](src/app/lessons/prompt-159/README.md)                       |
| 160    | [State architecture](src/app/lessons/prompt-160/README.md)                     |
| 161    | [Angular Material setup](src/app/lessons/prompt-161/README.md)                 |
| 162    | [Application shell](src/app/lessons/prompt-162/README.md)                      |
| 163    | [Material forms](src/app/lessons/prompt-163/README.md)                         |
| 164    | [Data tables](src/app/lessons/prompt-164/README.md)                            |
| 165    | [Dialogs](src/app/lessons/prompt-165/README.md)                                |
| 166    | [Notifications](src/app/lessons/prompt-166/README.md)                          |
| 167    | [Drag and drop](src/app/lessons/prompt-167/README.md)                          |
| 168    | [Virtual scrolling](src/app/lessons/prompt-168/README.md)                      |
| 169    | [Overlays and portals](src/app/lessons/prompt-169/README.md)                   |
| 170    | [Design system](src/app/lessons/prompt-170/README.md)                          |
| 171    | [Accessible primitives](src/app/lessons/prompt-171/README.md)                  |
| 172    | [Autocomplete](src/app/lessons/prompt-172/README.md)                           |
| 173    | [Combobox and listbox](src/app/lessons/prompt-173/README.md)                   |
| 174    | [Select and multiselect](src/app/lessons/prompt-174/README.md)                 |
| 175    | [Menus](src/app/lessons/prompt-175/README.md)                                  |
| 176    | [Toolbars](src/app/lessons/prompt-176/README.md)                               |
| 177    | [Accordions](src/app/lessons/prompt-177/README.md)                             |
| 178    | [Tabs](src/app/lessons/prompt-178/README.md)                                   |
| 179    | [Trees and grids](src/app/lessons/prompt-179/README.md)                        |
| 180    | [Accessibility validation](src/app/lessons/prompt-180/README.md)               |
| 181    | [Angular SSR](src/app/lessons/prompt-181/README.md)                            |
| 182    | [Hybrid rendering](src/app/lessons/prompt-182/README.md)                       |
| 183    | [Static generation](src/app/lessons/prompt-183/README.md)                      |
| 184    | [Prerender fallbacks](src/app/lessons/prompt-184/README.md)                    |
| 185    | [Hydration](src/app/lessons/prompt-185/README.md)                              |
| 186    | [Incremental hydration](src/app/lessons/prompt-186/README.md)                  |
| 187    | [Event replay](src/app/lessons/prompt-187/README.md)                           |
| 188    | [HTTP transfer cache](src/app/lessons/prompt-188/README.md)                    |
| 189    | [SEO](src/app/lessons/prompt-189/README.md)                                    |
| 190    | [SSR reliability](src/app/lessons/prompt-190/README.md)                        |
| 191    | [Deferred views](src/app/lessons/prompt-191/README.md)                         |
| 192    | [Deferred prefetching](src/app/lessons/prompt-192/README.md)                   |
| 193    | [Code splitting](src/app/lessons/prompt-193/README.md)                         |
| 194    | [Lazy services](src/app/lessons/prompt-194/README.md)                          |
| 195    | [Image optimization](src/app/lessons/prompt-195/README.md)                     |
| 196    | [Change detection](src/app/lessons/prompt-196/README.md)                       |
| 197    | [Signal performance](src/app/lessons/prompt-197/README.md)                     |
| 198    | [Large datasets](src/app/lessons/prompt-198/README.md)                         |
| 199    | [Web Workers](src/app/lessons/prompt-199/README.md)                            |
| 200    | [Core Web Vitals](src/app/lessons/prompt-200/README.md)                        |
| 201    | [Cross-site scripting](src/app/lessons/prompt-201/README.md)                   |
| 202    | [HTML sanitization](src/app/lessons/prompt-202/README.md)                      |
| 203    | [Content Security Policy](src/app/lessons/prompt-203/README.md)                |
| 204    | [OAuth 2.0 and OIDC](src/app/lessons/prompt-204/README.md)                     |
| 205    | [Authorization](src/app/lessons/prompt-205/README.md)                          |
| 206    | [CSRF protection](src/app/lessons/prompt-206/README.md)                        |
| 207    | [API security](src/app/lessons/prompt-207/README.md)                           |
| 208    | [File security](src/app/lessons/prompt-208/README.md)                          |
| 209    | [Secrets management](src/app/lessons/prompt-209/README.md)                     |
| 210    | [Security testing](src/app/lessons/prompt-210/README.md)                       |
| 211    | [Vitest basics](src/app/lessons/prompt-211/README.md)                          |
| 212    | [Component testing](src/app/lessons/prompt-212/README.md)                      |
| 213    | [Signal testing](src/app/lessons/prompt-213/README.md)                         |
| 214    | [HTTP testing](src/app/lessons/prompt-214/README.md)                           |
| 215    | [Router testing](src/app/lessons/prompt-215/README.md)                         |
| 216    | [Forms testing](src/app/lessons/prompt-216/README.md)                          |
| 217    | [Component harnesses](src/app/lessons/prompt-217/README.md)                    |
| 218    | [RxJS testing](src/app/lessons/prompt-218/README.md)                           |
| 219    | [End-to-end testing](src/app/lessons/prompt-219/README.md)                     |
| 220    | [Quality automation](src/app/lessons/prompt-220/README.md)                     |
| 221    | [Internationalization](src/app/lessons/prompt-221/README.md)                   |
| 222    | [Localization](src/app/lessons/prompt-222/README.md)                           |
| 223    | [Runtime translations](src/app/lessons/prompt-223/README.md)                   |
| 224    | [Right-to-left support](src/app/lessons/prompt-224/README.md)                  |
| 225    | [Progressive Web Apps](src/app/lessons/prompt-225/README.md)                   |
| 226    | [Offline applications](src/app/lessons/prompt-226/README.md)                   |
| 227    | [Offline synchronization](src/app/lessons/prompt-227/README.md)                |
| 228    | [Push notifications](src/app/lessons/prompt-228/README.md)                     |
| 229    | [Cloud deployment](src/app/lessons/prompt-229/README.md)                       |
| 230    | [CI/CD and monitoring](src/app/lessons/prompt-230/README.md)                   |
| 231    | [Angular MCP](src/app/lessons/prompt-231/README.md)                            |
| 232    | [Angular Agent Skills](src/app/lessons/prompt-232/README.md)                   |
| 233    | [Standalone migration](src/app/lessons/prompt-233/README.md)                   |
| 234    | [Angular upgrades](src/app/lessons/prompt-234/README.md)                       |
| 235    | [Zoneless modernization](src/app/lessons/prompt-235/README.md)                 |
| 236    | [Template modernization](src/app/lessons/prompt-236/README.md)                 |
| 237    | [Animation modernization](src/app/lessons/prompt-237/README.md)                |
| 238    | [Experimental WebMCP](src/app/lessons/prompt-238/README.md)                    |
| 239    | [Full-stack application](src/app/lessons/prompt-239/README.md)                 |
| 240    | [Enterprise capstone](src/app/lessons/prompt-240/README.md)                    |
| 241    | [Reactive dynamic inputs](src/app/lessons/prompt-241/README.md)                |
| 242    | [Dynamic output listeners](src/app/lessons/prompt-242/README.md)               |
| 243    | [Dynamic two-way binding](src/app/lessons/prompt-243/README.md)                |
| 244    | [Programmatic host directives](src/app/lessons/prompt-244/README.md)           |
| 245    | [Detached component lifecycle](src/app/lessons/prompt-245/README.md)           |
| 246    | [Route resources setup](src/app/lessons/prompt-246/README.md)                  |
| 247    | [Nonblocking route data](src/app/lessons/prompt-247/README.md)                 |
| 248    | [Reactive route resource parameters](src/app/lessons/prompt-248/README.md)     |
| 249    | [Inherited route resources](src/app/lessons/prompt-249/README.md)              |
| 250    | [Route resource refresh](src/app/lessons/prompt-250/README.md)                 |
| 251    | [Template error boundaries](src/app/lessons/prompt-251/README.md)              |
| 252    | [Boundary retry and recovery](src/app/lessons/prompt-252/README.md)            |
| 253    | [Boundary ownership and projection](src/app/lessons/prompt-253/README.md)      |
| 254    | [Router error fallbacks](src/app/lessons/prompt-254/README.md)                 |
| 255    | [Boundary error reporting](src/app/lessons/prompt-255/README.md)               |
| 256    | [Router View Transitions setup](src/app/lessons/prompt-256/README.md)          |
| 257    | [Shared-element route transitions](src/app/lessons/prompt-257/README.md)       |
| 258    | [Global transition styling](src/app/lessons/prompt-258/README.md)              |
| 259    | [Accessible transition policies](src/app/lessons/prompt-259/README.md)         |
| 260    | [Testing route transitions](src/app/lessons/prompt-260/README.md)              |
| 261    | [Library public API design](src/app/lessons/prompt-261/README.md)              |
| 262    | [Library peer dependencies](src/app/lessons/prompt-262/README.md)              |
| 263    | [Angular Package Format](src/app/lessons/prompt-263/README.md)                 |
| 264    | [Library distribution rehearsal](src/app/lessons/prompt-264/README.md)         |
| 265    | [Library compatibility testing](src/app/lessons/prompt-265/README.md)          |
| 266    | [Component inspection lab](src/app/lessons/prompt-266/README.md)               |
| 267    | [Injector hierarchy lab](src/app/lessons/prompt-267/README.md)                 |
| 268    | [Router tree debugging lab](src/app/lessons/prompt-268/README.md)              |
| 269    | [Signal dependency debugging lab](src/app/lessons/prompt-269/README.md)        |
| 270    | [Hydration debugging lab](src/app/lessons/prompt-270/README.md)                |
| 271    | [RxJS-backed resources](src/app/lessons/prompt-271/README.md)                  |
| 272    | [Observable and output interoperability](src/app/lessons/prompt-272/README.md) |
| 273    | [Text and blob HTTP resources](src/app/lessons/prompt-273/README.md)           |
| 274    | [Reactive render phases](src/app/lessons/prompt-274/README.md)                 |
| 275    | [Typed HTTP request context](src/app/lessons/prompt-275/README.md)             |
| 276    | [Fetch and XHR backends](src/app/lessons/prompt-276/README.md)                 |
| 277    | [CanMatch and route fall-through](src/app/lessons/prompt-277/README.md)        |
| 278    | [Navigation error recovery](src/app/lessons/prompt-278/README.md)              |
| 279    | [Signal Forms submission lifecycle](src/app/lessons/prompt-279/README.md)      |
| 280    | [Reactive form field metadata](src/app/lessons/prompt-280/README.md)           |
| 281    | [Reusable and conditional form schemas](src/app/lessons/prompt-281/README.md)  |
| 282    | [JSON-driven Signal Forms](src/app/lessons/prompt-282/README.md)               |
| 283    | [SSR request and context injection](src/app/lessons/prompt-283/README.md)      |
| 284    | [SSR response status and headers](src/app/lessons/prompt-284/README.md)        |
| 285    | [SSR request isolation](src/app/lessons/prompt-285/README.md)                  |
| 286    | [Explicit TransferState handoff](src/app/lessons/prompt-286/README.md)         |
| 287    | [Environment injector ownership](src/app/lessons/prompt-287/README.md)         |
| 288    | [DI resolution modifiers](src/app/lessons/prompt-288/README.md)                |
| 289    | [Multi-provider extension points](src/app/lessons/prompt-289/README.md)        |
| 290    | [Pending tasks and zoneless testing](src/app/lessons/prompt-290/README.md)     |

## Learning workflow

Read the lesson README, run the example, follow its observation steps, inspect the source, and make one deliberate change. Build with `npm run build` and run `npm test -- --watch=false` before moving on.

The local classroom API uses resettable demonstration data. External providers, production identity and cloud deployment require the separately documented real-service setup.
