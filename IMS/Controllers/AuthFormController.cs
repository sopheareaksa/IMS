using IMS.Data;
using IMS.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace IMS.Controllers
{
    public class AuthFormController(
        UserManager<ApplicationUser> users,
        SignInManager<ApplicationUser> signIn,
        ApplicationDbContext db) : Controller
    {
        private const string LoginView = "~/Views/AuthForm/Login/html/Index.cshtml";
        private const string RegisterView = "~/Views/AuthForm/Register/html/Index.cshtml";

        public IActionResult Index() => RedirectToAction(nameof(Login));

        [HttpGet]
        public IActionResult Login() => View(LoginView);

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Login(string? emailOrUsername, string? password, string? returnUrl = null)
        {
            ViewData["EmailOrUsername"] = emailOrUsername;
            if (string.IsNullOrWhiteSpace(emailOrUsername) || string.IsNullOrWhiteSpace(password))
                return LoginFailed("Please enter both your email/username and password.");

            var user = await users.FindByNameAsync(emailOrUsername)
                       ?? await users.FindByEmailAsync(emailOrUsername);
            if (user == null || user.Status != "Active")
                return LoginFailed("Invalid login or password.");

            var result = await signIn.PasswordSignInAsync(user, password, isPersistent: false, lockoutOnFailure: true);
            if (!result.Succeeded)
                return LoginFailed("Invalid login or password.");

            user.LastLogin = DateTime.UtcNow;
            await users.UpdateAsync(user);

            if (Url.IsLocalUrl(returnUrl)) return LocalRedirect(returnUrl);
            return RedirectToAction("Index", "Dashboard");
        }

        private IActionResult LoginFailed(string message)
        {
            ViewData["LoginError"] = message;
            return View(LoginView);
        }

        [HttpGet]
        [HttpPost]
        public async Task<IActionResult> Logout()
        {
            await signIn.SignOutAsync();
            return RedirectToAction(nameof(Login));
        }

        [HttpGet]
        public IActionResult Register(string? type = null)
        {
            if (string.Equals(type, "Partner", StringComparison.OrdinalIgnoreCase))
                ViewData["AccountType"] = "Partner";
            return View(RegisterView);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Register(
            string? accountType, string? username, string? email, string? password,
            string? fullName, string? phoneNumber, string? residentialAddress,
            string? dateOfBirth, string? nationalId, string? companyName, string? regNo,
            string? companyEmail, string? companyPhone, string? leadAgentFullName,
            string? companyAddress, string? branch)
        {
            var isPartner = string.Equals(accountType, "Partner", StringComparison.OrdinalIgnoreCase);

            ViewData["AccountType"] = isPartner ? "Partner" : "Customer";
            ViewData["Username"] = username;
            ViewData["Email"] = email;
            ViewData["FullName"] = fullName;
            ViewData["PhoneNumber"] = phoneNumber;
            ViewData["ResidentialAddress"] = residentialAddress;
            ViewData["DateOfBirth"] = dateOfBirth;
            ViewData["NationalId"] = nationalId;
            ViewData["CompanyName"] = companyName;
            ViewData["RegNo"] = regNo;
            ViewData["CompanyEmail"] = companyEmail;
            ViewData["CompanyPhone"] = companyPhone;
            ViewData["LeadAgentFullName"] = leadAgentFullName;
            ViewData["CompanyAddress"] = companyAddress;
            ViewData["Branch"] = branch;

            if (string.IsNullOrWhiteSpace(username) || string.IsNullOrWhiteSpace(email) ||
                string.IsNullOrWhiteSpace(password) || password.Length < 6)
                return RegisterFailed("Please provide a valid username, email, and a password of at least 6 characters.");

            if (!isPartner && (string.IsNullOrWhiteSpace(fullName) || string.IsNullOrWhiteSpace(phoneNumber) ||
                               string.IsNullOrWhiteSpace(nationalId)))
                return RegisterFailed("Please fill in your full legal name, phone number, and national ID / passport.");

            if (isPartner)
            {
                if (string.IsNullOrWhiteSpace(companyName) || string.IsNullOrWhiteSpace(regNo) ||
                    string.IsNullOrWhiteSpace(companyEmail) || string.IsNullOrWhiteSpace(companyPhone) ||
                    string.IsNullOrWhiteSpace(leadAgentFullName))
                    return RegisterFailed("Please fill in the company name, registration number, email, phone, and lead agent name.");

                if (await db.Companies.AnyAsync(c => c.RegNo == regNo.Trim()))
                    return RegisterFailed("That registration number is already registered.");
            }

            // User, roles and profile are saved together or not at all.
            await using var transaction = await db.Database.BeginTransactionAsync();

            var user = new ApplicationUser { UserName = username.Trim(), Email = email.Trim() };
            var result = await users.CreateAsync(user, password);
            if (!result.Succeeded)
                return RegisterFailed(string.Join(" ", result.Errors.Select(e => e.Description)));

            string[] roles = isPartner ? [AppRoles.Company, AppRoles.Agent] : [AppRoles.Customer];
            var roleResult = await users.AddToRolesAsync(user, roles);
            if (!roleResult.Succeeded)
                return RegisterFailed("Could not assign the account role.");

            if (isPartner)
            {
                var company = new Company
                {
                    UserId = user.Id,
                    Name = companyName!.Trim(),
                    RegNo = regNo!.Trim(),
                    Email = companyEmail!.Trim(),
                    Phone = companyPhone!.Trim(),
                    Address = companyAddress?.Trim()
                };
                company.Agents.Add(new Agent
                {
                    UserId = user.Id,
                    FullName = leadAgentFullName!.Trim(),
                    Phone = companyPhone.Trim(),
                    Branch = branch?.Trim()
                });
                db.Companies.Add(company);
            }
            else
            {
                db.Customers.Add(new Customer
                {
                    UserId = user.Id,
                    FullName = fullName!.Trim(),
                    Phone = phoneNumber!.Trim(),
                    Address = residentialAddress?.Trim(),
                    NationalId = nationalId!.Trim(),
                    DateOfBirth = DateOnly.TryParse(dateOfBirth, System.Globalization.CultureInfo.InvariantCulture, out var dob) ? dob : null
                });
            }

            await db.SaveChangesAsync();
            await transaction.CommitAsync();
            return RedirectToAction(nameof(Login));
        }

        private IActionResult RegisterFailed(string message)
        {
            ViewData["RegisterError"] = message;
            return View(RegisterView);
        }
    }
}
