using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.DependencyInjection;

namespace IMS.Controllers
{
    public class AuthFormController : Controller
    {
        public IActionResult Index()
        {
            return RedirectToAction(nameof(Login));
        }

        [HttpGet]
        public IActionResult Login()
        {
            return View("~/Views/AuthForm/Login/html/Index.cshtml");
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult Login(string? emailOrUsername, string? password)
        {
            if (string.IsNullOrWhiteSpace(emailOrUsername) || string.IsNullOrWhiteSpace(password))
            {
                ViewData["EmailOrUsername"] = emailOrUsername;
                ViewData["LoginError"] = "Please enter both your email/username and password.";
                return View("~/Views/AuthForm/Login/html/Index.cshtml");
            }

            return RedirectToAction("Index", "Dashboard");
        }

        [HttpGet]
        [HttpPost]
        public async Task<IActionResult> Logout()
        {
            var schemeProvider = HttpContext.RequestServices.GetService<IAuthenticationSchemeProvider>();
            if (schemeProvider != null)
            {
                var defaultSignOut = await schemeProvider.GetDefaultSignOutSchemeAsync();
                if (defaultSignOut != null)
                {
                    await HttpContext.SignOutAsync(defaultSignOut.Name);
                }
            }

            return RedirectToAction(nameof(Login));
        }

        [HttpGet]
        public IActionResult Register(string? type = null)
        {
            if (string.Equals(type, "Partner", StringComparison.OrdinalIgnoreCase))
            {
                ViewData["AccountType"] = "Partner";
            }

            return View("~/Views/AuthForm/Register/html/Index.cshtml");
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult Register(
            string? accountType,
            string? username,
            string? email,
            string? password,
            string? fullName,
            string? phoneNumber,
            string? residentialAddress,
            string? dateOfBirth,
            string? nationalId,
            string? companyName,
            string? companyEmail,
            string? companyPhone,
            string? leadAgentFullName,
            string? companyAddress,
            string? branch)
        {
            var normalizedType = string.Equals(accountType, "Partner", StringComparison.OrdinalIgnoreCase)
                ? "Partner"
                : "Customer";

            ViewData["AccountType"] = normalizedType;
            ViewData["Username"] = username;
            ViewData["Email"] = email;
            ViewData["FullName"] = fullName;
            ViewData["PhoneNumber"] = phoneNumber;
            ViewData["ResidentialAddress"] = residentialAddress;
            ViewData["DateOfBirth"] = dateOfBirth;
            ViewData["NationalId"] = nationalId;
            ViewData["CompanyName"] = companyName;
            ViewData["CompanyEmail"] = companyEmail;
            ViewData["CompanyPhone"] = companyPhone;
            ViewData["LeadAgentFullName"] = leadAgentFullName;
            ViewData["CompanyAddress"] = companyAddress;
            ViewData["Branch"] = branch;

            if (string.IsNullOrWhiteSpace(username) ||
                string.IsNullOrWhiteSpace(email) ||
                string.IsNullOrWhiteSpace(password) ||
                password.Length < 6)
            {
                ViewData["RegisterError"] = "Please provide a valid username, email address, and a password of at least 6 characters.";
                return View("~/Views/AuthForm/Register/html/Index.cshtml");
            }

            if (normalizedType == "Customer" &&
                (string.IsNullOrWhiteSpace(fullName) || string.IsNullOrWhiteSpace(phoneNumber) || string.IsNullOrWhiteSpace(nationalId)))
            {
                ViewData["RegisterError"] = "Please fill in your full legal name, phone number, and national ID / passport.";
                return View("~/Views/AuthForm/Register/html/Index.cshtml");
            }

            if (normalizedType == "Partner" &&
                (string.IsNullOrWhiteSpace(companyName) || string.IsNullOrWhiteSpace(companyEmail) ||
                 string.IsNullOrWhiteSpace(companyPhone) || string.IsNullOrWhiteSpace(leadAgentFullName)))
            {
                ViewData["RegisterError"] = "Please fill in the company name, company email, company phone, and lead agent full name.";
                return View("~/Views/AuthForm/Register/html/Index.cshtml");
            }

            return RedirectToAction(nameof(Login));
        }
    }
}
