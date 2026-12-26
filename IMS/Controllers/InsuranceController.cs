using Microsoft.AspNetCore.Mvc;

namespace IMS.Controllers
{
    public class InsuranceController : Controller
    {
        public IActionResult Index()
        {
            if (!User.IsInRole("Customer"))
                return View("~/Views/Admin/html/Insurance.cshtml");

            ViewData["Title"] = "Insurance";
            ViewData["PageTitle"] = "My Insurance Policies";
            ViewData["ActiveMenu"] = "Insurance";
            ViewData["Portal"] = "Customer";
            ViewData["PortalUserName"] = User.Identity?.Name;
            return View("~/Views/Customer/html/MyQuotations.cshtml");
        }
    }
}
