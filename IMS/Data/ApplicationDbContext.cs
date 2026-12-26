using IMS.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace IMS.Data
{
    public class ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : IdentityDbContext<ApplicationUser, IdentityRole<int>, int>(options)
    {
        public DbSet<Company> Companies => Set<Company>();
        public DbSet<Agent> Agents => Set<Agent>();
        public DbSet<Customer> Customers => Set<Customer>();

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            builder.Entity<ApplicationUser>(b =>
            {
                b.ToTable("UserAccount");
                b.Property(u => u.UserName).HasMaxLength(50);
                b.Property(u => u.Email).HasMaxLength(100);
                b.Property(u => u.Status).HasMaxLength(20).HasDefaultValue("Active");
                b.Property(u => u.CreatedAt).HasDefaultValueSql("GETDATE()");
            });

            builder.Entity<IdentityRole<int>>(b => b.ToTable("Roles"));

            builder.Entity<Company>(b =>
            {
                b.ToTable("Company", t => t.HasCheckConstraint("CK_Company_Commission",
                    "[CommissionRate] >= 0 AND [CommissionRate] <= 100 AND ([IsHostCompany] = 0 OR [CommissionRate] = 0)"));
                b.Property(c => c.CommissionRate).HasPrecision(5, 2);
                b.HasIndex(c => c.RegNo).IsUnique();
                b.HasIndex(c => c.IsHostCompany).IsUnique().HasFilter("[IsHostCompany] = 1");
                b.HasOne(c => c.User).WithOne().HasForeignKey<Company>(c => c.UserId)
                    .OnDelete(DeleteBehavior.Cascade);
            });

            builder.Entity<Agent>(b =>
            {
                b.ToTable("Agent");
                b.HasOne(a => a.User).WithOne().HasForeignKey<Agent>(a => a.UserId)
                    .OnDelete(DeleteBehavior.Cascade);
                b.HasOne(a => a.Company).WithMany(c => c.Agents).HasForeignKey(a => a.CompanyId)
                    .OnDelete(DeleteBehavior.Restrict);
            });

            builder.Entity<Customer>(b =>
            {
                b.ToTable("Customer");
                b.HasOne(c => c.User).WithOne().HasForeignKey<Customer>(c => c.UserId)
                    .OnDelete(DeleteBehavior.Cascade);
            });
        }
    }
}
