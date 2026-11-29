using System.Security.Claims;
using System.Text.Json;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Antiforgery;
using Microsoft.AspNetCore.DataProtection;

var builder = WebApplication.CreateBuilder(args);
// Classroom cookies use in-memory protection and expire when this process exits.
if (builder.Environment.IsDevelopment()) builder.Services.AddDataProtection().UseEphemeralDataProtectionProvider();
builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme).AddCookie(options => {
    options.Cookie.Name = "Inventory.Session";
    options.Cookie.HttpOnly = true;
    options.Cookie.SameSite = SameSiteMode.Strict;
    options.Events.OnRedirectToLogin = context => { context.Response.StatusCode = 401; return Task.CompletedTask; };
    options.Events.OnRedirectToAccessDenied = context => { context.Response.StatusCode = 403; return Task.CompletedTask; };
});
builder.Services.AddAuthorization(options => options.AddPolicy("manage", policy => policy.RequireRole("manager")));
builder.Services.AddAntiforgery(options => options.HeaderName = "X-XSRF-TOKEN");
builder.Services.AddSingleton<InventoryStore>();
var app = builder.Build();
app.UseAuthentication();
app.UseAuthorization();
app.Use(async (context, next) => {
    if (context.Request.Path.StartsWithSegments("/inventory/products") && context.Request.Method is "POST" or "PUT" or "PATCH" or "DELETE") {
        if (context.User.Identity?.IsAuthenticated != true) { context.Response.StatusCode = 401; return; }
        try { await context.RequestServices.GetRequiredService<IAntiforgery>().ValidateRequestAsync(context); }
        catch (AntiforgeryValidationException) { context.Response.StatusCode = 400; await context.Response.WriteAsJsonAsync(new { message = "Valid CSRF token required" }); return; }
    }
    await next(context);
});
app.MapGet("/inventory/health", () => Results.Ok(new { ready = true, runtime = Environment.Version.ToString() }));
// Explicit classroom identity adapter. Production must use an external identity provider.
if (app.Environment.IsDevelopment()) app.MapPost("/inventory/session", async (SessionRequest request, HttpContext context) => {
    var role = request.Role == "manager" ? "manager" : "viewer";
    var identity = new ClaimsIdentity([new Claim(ClaimTypes.Name, "Classroom student"), new Claim(ClaimTypes.Role, role)], CookieAuthenticationDefaults.AuthenticationScheme);
    await context.SignInAsync(CookieAuthenticationDefaults.AuthenticationScheme, new ClaimsPrincipal(identity));
    context.User = new ClaimsPrincipal(identity);
    var tokens = context.RequestServices.GetRequiredService<IAntiforgery>().GetAndStoreTokens(context);
    context.Response.Cookies.Append("XSRF-TOKEN", tokens.RequestToken!, new CookieOptions { HttpOnly = false, SameSite = SameSiteMode.Strict, Path = "/" });
    return Results.Ok(new { role });
});
var products = app.MapGroup("/inventory/products").RequireAuthorization();
products.MapGet("", async (string? q, int? page, int? size, InventoryStore store) => {
    var number = Math.Max(1, page ?? 1); var count = Math.Clamp(size ?? 5, 1, 50);
    var all = (await store.Read()).Where(item => item.Name.Contains(q ?? "", StringComparison.OrdinalIgnoreCase)).ToList();
    return Results.Ok(new { items = all.Skip((number - 1) * count).Take(count), total = all.Count, page = number, size = count });
});
products.MapPost("", async (ProductRequest request, InventoryStore store) => {
    if (string.IsNullOrWhiteSpace(request.Name) || request.Name.Length > 100 || request.Stock < 0) return Results.BadRequest(new { message = "Name and nonnegative stock required" });
    var product = new Product(Guid.NewGuid().ToString(), request.Name.Trim(), request.Stock);
    await store.Change(items => { items.Add(product); return true; });
    return Results.Created("/inventory/products/" + product.Id, product);
}).RequireAuthorization("manage");
products.MapPut("/{id}", async (string id, ProductRequest request, InventoryStore store) => {
    if (string.IsNullOrWhiteSpace(request.Name) || request.Name.Length > 100 || request.Stock < 0) return Results.BadRequest();
    var changed = await store.Change(items => { var index = items.FindIndex(item => item.Id == id); if (index < 0) return false; items[index] = new Product(id, request.Name.Trim(), request.Stock); return true; });
    return changed ? Results.Ok(new Product(id, request.Name.Trim(), request.Stock)) : Results.NotFound();
}).RequireAuthorization("manage");
products.MapDelete("/{id}", async (string id, InventoryStore store) => await store.Change(items => items.RemoveAll(item => item.Id == id) > 0) ? Results.NoContent() : Results.NotFound()).RequireAuthorization("manage");
app.Run();

record SessionRequest(string Role);
record ProductRequest(string Name, int Stock);
record Product(string Id, string Name, int Stock);
sealed class InventoryStore {
    readonly SemaphoreSlim gate = new(1, 1);
    readonly string path;
    public InventoryStore(IWebHostEnvironment environment) { path = Path.Combine(environment.ContentRootPath, "App_Data", "inventory.json"); Directory.CreateDirectory(Path.GetDirectoryName(path)!); }
    List<Product> ReadCore() => File.Exists(path) ? JsonSerializer.Deserialize<List<Product>>(File.ReadAllText(path))! : Enumerable.Range(1, 20).Select(i => new Product(i.ToString(), "Inventory item " + i, i * 2)).ToList();
    public async Task<List<Product>> Read() { await gate.WaitAsync(); try { return ReadCore(); } finally { gate.Release(); } }
    public async Task<bool> Change(Func<List<Product>, bool> action) { await gate.WaitAsync(); try { var items = ReadCore(); var changed = action(items); if (changed) { var temp = path + ".tmp"; await File.WriteAllTextAsync(temp, JsonSerializer.Serialize(items)); File.Move(temp, path, true); } return changed; } finally { gate.Release(); } }
}
