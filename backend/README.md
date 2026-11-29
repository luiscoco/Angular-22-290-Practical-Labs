# Angular 22 + .NET 11 inventory lesson

Install the .NET 11 SDK, then run `npm run api:dotnet` from the Angular workspace. The development launch profile listens on http://localhost:4401. Start `npm start` separately and open prompt 239.

The API uses a real ASP.NET cookie authentication handler, manager authorization policy, anti-forgery validation, request validation, server-side filtering/pagination and an atomic local JSON persistence store. `Inventory.Api/App_Data/inventory.json` is created at runtime. This lightweight store is for a single classroom process; use a transactional database for a production service.

The `/inventory/session` role selector exists **only in Development** and is a clearly labeled identity adapter. It lets students exercise authenticated requests without owning an identity provider. Do not expose it in production. The separate OIDC BFF adapter demonstrates the production authentication integration.

Development uses an ephemeral data-protection provider. Classroom login cookies expire when the
backend restarts; sign in again after a restart. Production keeps the normal ASP.NET data-protection
configuration and needs a persistent, protected key store appropriate to the deployment.

```csharp
products.MapPost("", CreateProduct).RequireAuthorization("manage");
// The request pipeline also validates the X-XSRF-TOKEN header against
// ASP.NET's antiforgery cookie before accepting mutating requests.
```

Angular sends its default XSRF header on same-origin requests through the `/inventory` development proxy. A session response issues the readable request-token cookie; the authentication cookie remains HttpOnly. Tests must retain both cookies and echo the request token when mutating inventory.

Run `npm run test:inventory` with this API running to verify unauthorized reads, CSRF enforcement, viewer rejection, manager CRUD, search and pagination. The test creates and removes its own uniquely named item.
