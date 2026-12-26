using IMS.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace IMS.Data
{
    public static class DbSeeder
    {
        public static async Task SeedAsync(IServiceProvider services, IConfiguration config)
        {
            var roles = services.GetRequiredService<RoleManager<IdentityRole<int>>>();
            foreach (var role in AppRoles.All)
                if (!await roles.RoleExistsAsync(role))
                    await roles.CreateAsync(new IdentityRole<int>(role));

            var email = config["SeedAdmin:Email"];
            var password = config["SeedAdmin:Password"];
            if (string.IsNullOrEmpty(email) || string.IsNullOrEmpty(password)) return;

            var users = services.GetRequiredService<UserManager<ApplicationUser>>();
            var admin = await users.FindByEmailAsync(email);
            if (admin == null)
            {
                admin = new ApplicationUser { UserName = "admin", Email = email };
                var result = await users.CreateAsync(admin, password);
                if (!result.Succeeded)
                    throw new InvalidOperationException(string.Join(" ", result.Errors.Select(e => e.Description)));
            }
            if (!await users.IsInRoleAsync(admin, AppRoles.Admin))
                await users.AddToRoleAsync(admin, AppRoles.Admin);

            var db = services.GetRequiredService<ApplicationDbContext>();
            if (!await db.Companies.AnyAsync(c => c.IsHostCompany))
            {
                db.Companies.Add(new Company
                {
                    UserId = admin.Id, Name = "Host Company", RegNo = "HOST-001",
                    Email = email, Phone = "000000000",
                    IsHostCompany = true, ApprovalStatus = ApprovalStatuses.Approved
                });
                await db.SaveChangesAsync();
            }
        }
    }
}
