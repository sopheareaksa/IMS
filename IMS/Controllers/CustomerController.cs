using IMS.Models;
using Microsoft.AspNetCore.Mvc;

namespace IMS.Controllers
{
    public class CustomerController : Controller
    {
        private static readonly IReadOnlyList<CustomerInsurancePlan> Plans =
        [
            new CustomerInsurancePlan(
                1,
                "InsureHub Total Auto Shield",
                "Motor / Vehicle",
                "Standard",
                "InsureHub Direct Protection",
                "IH-AUTO-2026",
                280.00m,
                "Comprehensive auto insurance with collision, theft, and third-party liability protection.",
                "Cover for vehicle damage, theft, third-party liability, and eligible roadside assistance. Benefits and eligibility depend on underwriting review.",
                "support@example.invalid",
                "000-000-0000"),
            new CustomerInsurancePlan(
                2,
                "Forte Family Wellness Plan",
                "Health",
                "Family",
                "Forte Insurance Plc",
                "FO-HEALTH-2026",
                380.00m,
                "Affordable annual medical cover for eligible family members and routine care.",
                "Annual medical cover for eligible family members, including doctor visits, diagnostics, and prescriptions subject to plan terms and underwriting approval.",
                "support@example.invalid",
                "000-000-0000"),
            new CustomerInsurancePlan(
                3,
                "Home & Property Protection",
                "Property",
                "Premium",
                "InsureHub Partner Network",
                "IH-HOME-2026",
                420.00m,
                "Protect your home and selected personal property against covered events.",
                "Coverage for eligible residential property and selected household belongings against covered risks, subject to exclusions and underwriting approval.",
                "support@example.invalid",
                "000-000-0000")
        ];

        public IActionResult Index()
        {
            return RedirectToAction(nameof(Dashboard));
        }

        public IActionResult Dashboard()
        {
            return View("~/Views/Customer/html/Dashboard.cshtml");
        }

        public IActionResult BrowsePlans()
        {
            return View("~/Views/Customer/html/BrowsePlans.cshtml", Plans);
        }

        public IActionResult PlanDetails(int id)
        {
            var plan = Plans.FirstOrDefault(item => item.Id == id);
            return plan is null ? NotFound() : View("~/Views/Customer/html/PlanDetails.cshtml", plan);
        }

        public IActionResult RequestQuotation(int id)
        {
            var plan = Plans.FirstOrDefault(item => item.Id == id);
            return plan is null ? NotFound() : View("~/Views/Customer/html/RequestQuotation.cshtml", plan);
        }

        public IActionResult MyQuotations()
        {
            return View("~/Views/Customer/html/MyQuotations.cshtml");
        }
    }
}
