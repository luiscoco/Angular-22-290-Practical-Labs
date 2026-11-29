# Real OIDC BFF adapter

This is a runnable ASP.NET 11 Authorization Code + PKCE integration using the official OpenID Connect handler. It requires your own provider registration and HTTPS callback configuration. The main classroom API uses a local simulated identity adapter instead; it does not claim to perform OIDC.

Set backend environment variables `OIDC_ISSUER`, `OIDC_CLIENT_ID` and `OIDC_CLIENT_SECRET`. Register the HTTPS `/signin-oidc` callback with that issuer. Run `dotnet run --project tools/production-bff --urls https://localhost:5001` after configuring a trusted development certificate. Point a same-origin reverse proxy at its `/bff` and `/signin-oidc` endpoints. The login return path is fixed locally, not accepted from an arbitrary query parameter.

The framework handles state, nonce, issuer/signature validation and the PKCE exchange. The browser receives a Secure HttpOnly encrypted authentication cookie and safe user claims. Tokens are not returned to Angular or stored in localStorage. This sample discards tokens after authentication; a downstream API proxy would need a server-side token store and refresh strategy.

Do not put a client secret into an Angular environment file. External issuer sign-in cannot be tested without a configured account and client registration.

After the callback, login returns to the fixed `/prompt-204` SPA route. The frontend reads `/bff/user` to obtain safe claims and an antiforgery request token, then posts `/bff/logout` to end its session. Protected API endpoints challenge the cookie scheme with HTTP 401 rather than redirecting an XHR to the identity provider. Configure ASP.NET `AllowedHosts` for the actual public gateway hostname.
