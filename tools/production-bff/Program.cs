using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authentication.OpenIdConnect;
using Microsoft.AspNetCore.Antiforgery;
var builder = WebApplication.CreateBuilder(args);
string Setting(string key) => builder.Configuration[key] ?? throw new InvalidOperationException($"Configure {key} on the backend");
builder.Services.AddAuthentication(options => { options.DefaultScheme = "session"; options.DefaultChallengeScheme = "oidc"; })
    .AddCookie("session", options => {
        options.Cookie.Name = "__Host-course-bff";
        options.Cookie.SecurePolicy = CookieSecurePolicy.Always;
        options.Cookie.HttpOnly = true;
        options.Cookie.SameSite = SameSiteMode.Lax;
        options.Events.OnRedirectToLogin = context => { context.Response.StatusCode = 401; return Task.CompletedTask; };
        options.Events.OnRedirectToAccessDenied = context => { context.Response.StatusCode = 403; return Task.CompletedTask; };
    })
    .AddOpenIdConnect("oidc", options => { options.Authority = Setting("OIDC_ISSUER"); options.ClientId = Setting("OIDC_CLIENT_ID"); options.ClientSecret = Setting("OIDC_CLIENT_SECRET"); options.ResponseType = "code"; options.UsePkce = true; options.SaveTokens = false; options.MapInboundClaims = false; options.Scope.Add("profile"); });
builder.Services.AddAuthorization(options => options.AddPolicy("bff-session", policy => policy.AddAuthenticationSchemes("session").RequireAuthenticatedUser()));
builder.Services.AddAntiforgery(options => options.HeaderName = "X-XSRF-TOKEN");
var app = builder.Build();app.UseHttpsRedirection();app.UseAuthentication();app.UseAuthorization();
app.MapGet("/bff/login", () => Results.Challenge(new AuthenticationProperties { RedirectUri = "/prompt-204" }, ["oidc"]));
app.MapGet("/bff/user", (HttpContext context, IAntiforgery antiforgery) => {
    var tokens = antiforgery.GetAndStoreTokens(context);
    context.Response.Cookies.Append("XSRF-TOKEN", tokens.RequestToken!, new CookieOptions { Secure = true, SameSite = SameSiteMode.Strict });
    return Results.Ok(new { name = context.User.FindFirst("name")?.Value, subject = context.User.FindFirst("sub")?.Value });
}).RequireAuthorization("bff-session");
app.MapPost("/bff/logout", async (HttpContext context, IAntiforgery antiforgery) => {
    try { await antiforgery.ValidateRequestAsync(context); }
    catch (AntiforgeryValidationException) { return Results.BadRequest(new { message = "Valid CSRF token required" }); }
    await context.SignOutAsync("session");
    context.Response.Cookies.Delete("XSRF-TOKEN");
    return Results.Ok(new { signedOut = true });
}).RequireAuthorization("bff-session");
app.Run();
