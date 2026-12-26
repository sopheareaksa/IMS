using IMS.Data;
using IMS.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.FileProviders;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllersWithViews();

builder.Services.AddDbContext<ApplicationDbContext>(o =>
    o.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddIdentity<ApplicationUser, IdentityRole<int>>(o =>
    {
        o.Password.RequiredLength = 6;
        o.Password.RequireNonAlphanumeric = false;
        o.User.RequireUniqueEmail = true;
    })
    .AddEntityFrameworkStores<ApplicationDbContext>()
    .AddDefaultTokenProviders();

builder.Services.ConfigureApplicationCookie(o =>
{
    o.LoginPath = "/AuthForm/Login";
    o.AccessDeniedPath = "/AuthForm/Login";
});

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    await DbSeeder.SeedAsync(scope.ServiceProvider, app.Configuration);
}

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseRouting();

app.UseAuthentication();
app.UseAuthorization();

app.MapStaticAssets();

// Serve project-wide helpers under Global/js.
var globalJsRoot = Path.Combine(app.Environment.ContentRootPath, "Global", "js");
if (Directory.Exists(globalJsRoot))
{
    app.UseStaticFiles(new StaticFileOptions
    {
        FileProvider = new PhysicalFileProvider(globalJsRoot),
        RequestPath = "/Global/js"
    });
}

// Serve only css/js subdirectories anywhere under Views (never expose .cshtml files).
var viewsRoot = Path.Combine(app.Environment.ContentRootPath, "Views");
if (Directory.Exists(viewsRoot))
{
    foreach (var assetDir in Directory.EnumerateDirectories(viewsRoot, "*", SearchOption.AllDirectories))
    {
        var dirName = Path.GetFileName(assetDir);
        if (!string.Equals(dirName, "css", StringComparison.OrdinalIgnoreCase) &&
            !string.Equals(dirName, "js", StringComparison.OrdinalIgnoreCase))
        {
            continue;
        }

        var relativePath = Path.GetRelativePath(viewsRoot, assetDir).Replace('\\', '/');
        app.UseStaticFiles(new StaticFileOptions
        {
            FileProvider = new PhysicalFileProvider(assetDir),
            RequestPath = $"/Views/{relativePath}"
        });
    }
}

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Dashboard}/{action=Index}/{id?}")
    .WithStaticAssets();

app.Run();
