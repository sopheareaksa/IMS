using Microsoft.Extensions.FileProviders;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllersWithViews();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseRouting();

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
