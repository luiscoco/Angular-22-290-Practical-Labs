/** Only this application's fixed, same-origin worker may become a TrustedScriptURL. */
export function workerScript(): string {
  const script = 'ngsw-worker.js';
  if (typeof window === 'undefined') return script;
  const factory = (
    window as Window & {
      trustedTypes?: {
        createPolicy(
          name: string,
          rules: { createScriptURL(value: string): string },
        ): {
          createScriptURL(value: string): unknown;
        };
      };
    }
  ).trustedTypes;
  if (!factory) return script;
  const policy = factory.createPolicy('course-worker', {
    createScriptURL(value) {
      if (value !== script) throw new TypeError('Unexpected service worker URL');
      return value;
    },
  });
  // Angular forwards this value to navigator.serviceWorker.register unchanged.
  return policy.createScriptURL(script) as string;
}
