using IMS.Data;
using IMS.Models;
using IMS.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace IMS.Controllers
{
    [Authorize]
    public class CompaniesController(ApplicationDbContext db, UserManager<ApplicationUser> users) : Controller
    {
        private const string ListView = "~/Views/Admin/html/company.cshtml";
        private const string ProfileView = "~/Views/Companies/Profile/html/Index.cshtml";

        [Authorize(Roles = AppRoles.Admin)]
        public async Task<IActionResult> Index()
        {
            var companies = await db.Companies.AsNoTracking().Include(c => c.Agents)
                .OrderByDescending(c => c.CreatedAt).ToListAsync();
            return View(ListView, companies);
        }

        [HttpPost, ValidateAntiForgeryToken, Authorize(Roles = AppRoles.Admin)]
        public async Task<IActionResult> SetStatus(int id, string status)
        {
            string[] allowed = [ApprovalStatuses.Approved, ApprovalStatuses.Rejected, ApprovalStatuses.Suspended];
            var company = await db.Companies.FindAsync(id);
            if (company == null) return NotFound();
            if (company.IsHostCompany || !allowed.Contains(status)) return BadRequest();

            company.ApprovalStatus = status;
            await db.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }

        [HttpPost, ValidateAntiForgeryToken, Authorize(Roles = AppRoles.Admin)]
        public async Task<IActionResult> SetCommission(int id, decimal commissionRate)
        {
            var company = await db.Companies.FindAsync(id);
            if (company == null) return NotFound();
            if (!ModelState.IsValid || company.IsHostCompany || commissionRate is < 0 or > 100) return BadRequest();

            company.CommissionRate = commissionRate;
            await db.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }

        [HttpGet, Authorize(Roles = AppRoles.Company)]
        public async Task<IActionResult> Profile()
        {
            var company = await MyCompanyAsync();
            if (company == null) return NotFound();

            ViewData["Company"] = company;
            return View(ProfileView, new CompanyProfileViewModel
            {
                Name = company.Name, Email = company.Email,
                Phone = company.Phone, Address = company.Address
            });
        }

        [HttpPost, ValidateAntiForgeryToken, Authorize(Roles = AppRoles.Company)]
        public async Task<IActionResult> Profile(CompanyProfileViewModel form)
        {
            var company = await MyCompanyAsync();
            if (company == null) return NotFound();

            ViewData["Company"] = company;
            if (!ModelState.IsValid) return View(ProfileView, form);

            company.Name = form.Name.Trim();
            company.Email = form.Email.Trim();
            company.Phone = form.Phone.Trim();
            company.Address = form.Address?.Trim();
            await db.SaveChangesAsync();

            TempData["Message"] = "Company profile saved.";
            return RedirectToAction(nameof(Profile));
        }

        // Found by the signed-in user, never by an id from the request.
        private async Task<Company?> MyCompanyAsync()
        {
            if (!int.TryParse(users.GetUserId(User), out var userId)) return null;
            return await db.Companies.FirstOrDefaultAsync(c => c.UserId == userId);
        }
    }
}
