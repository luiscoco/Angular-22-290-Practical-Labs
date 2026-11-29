# API maturity in this Angular 22.3 workspace

These examples target the locked Angular 22.3 dependency set. Preview and experimental labels describe specific APIs, not Angular applications as a whole.

| Feature | Status used in these lessons | Primary reference |
| --- | --- | --- |
| Resource, rxResource and httpResource | Stable in Angular 22 | [v22 release](https://angular.dev/events/v22), [httpResource API](https://angular.dev/api/common/http/httpResource) |
| Signal Forms | Stable in Angular 22 | [Form API](https://angular.dev/api/forms/signals/form), [comparison](https://angular.dev/guide/forms/signals/comparison) |
| Angular Aria | Stable in Angular 22 | [v22 release](https://angular.dev/events/v22), [roadmap](https://angular.dev/roadmap) |
| injectAsync | Stable since Angular 22.0 | [API](https://angular.dev/api/core/injectAsync) |
| Service decorator | Stable public API in the pinned version | [API](https://angular.dev/api/core/Service) |
| Automatic route injector cleanup | Stable since Angular 22.2 | [API](https://angular.dev/api/router/withAutoCleanupInjectors) |
| Dynamic component input/output/model bindings | Stable public APIs in the pinned version | [programmatic rendering](https://angular.dev/guide/components/programmatic-rendering) |
| Router View Transitions | Stable in the pinned Angular 22.3 version; browser support varies | [API](https://angular.dev/api/router/withViewTransitions) |
| Route resources, prompts 246–250 | Developer preview | [guide](https://angular.dev/guide/routing/data-fetching-with-resources) |
| Error boundaries, prompts 251–255 | Developer preview | [template guide](https://angular.dev/guide/templates/error-boundaries) |
| Platform Navigation API integration, prompt 108 | Experimental and opt-in | [API](https://angular.dev/api/router/withExperimentalPlatformNavigation) |
| WebMCP, prompt 238 | Experimental and capability-dependent | [guide](https://angular.dev/ai/webmcp) |

The original wording of prompt 109 referred to experimental injector cleanup. Its runnable application uses the stable `withAutoCleanupInjectors()` API and an explicit reuse strategy policy. Angular CLI MCP is editor tooling; browser WebMCP is a separate experimental capability.

The core Node.js/TypeScript compatibility ranges come from [Angular's version table](https://angular.dev/reference/versions). Use `npm ci` to reproduce the verified versions before experimenting with dependency upgrades.
