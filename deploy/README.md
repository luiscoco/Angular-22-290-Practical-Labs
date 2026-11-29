# Local deployment rehearsal

Build the static or SSR Dockerfile from the workspace root and run the resulting image locally. The static Nginx configuration supplies a deep-link fallback and explicit `/health` endpoint. Configure its API upstream before using API-backed lessons; the supplied default returns 503 rather than accidentally returning HTML to an API client.

The SSR container runs the actual generated Node server on port 4000. Public transfer-cache lesson 188 expects the classroom API on localhost:4300 during local exercises; parameterize that API origin for a real container network. Do not transfer-cache private authenticated responses.

No cloud account is configured or deployed automatically. Supply environment settings and managed identity/secrets through your chosen platform. Use HTTPS, a nonce-based CSP adapted to that platform and authenticated backend services before publishing private functionality.

The quality workflow validates before packaging. Keep production source maps private: upload them to your configured monitoring provider during CI and exclude them from public assets. Never put provider upload credentials in frontend environment files. The sample monitoring service sends a deliberately allowlisted diagnostic envelope to the local API; replace that endpoint with your authenticated monitoring backend for production.
