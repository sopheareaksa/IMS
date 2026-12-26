using Microsoft.AspNetCore.Mvc;

namespace IMS.Controllers
{
    public class ClaimsController : Controller
    {
        public IActionResult Index()
        {
            if (!User.IsInRole("Customer"))
                return View("~/Views/Admin/html/InsuranceClaim.cshtml");

            ViewData["Title"] = "File a Claim";
            ViewData["PageTitle"] = "My Insurance Policies";
            ViewData["ActiveMenu"] = "Claims";
            ViewData["Portal"] = "Customer";
            ViewData["PortalUserName"] = User.Identity?.Name;
            return View("~/Views/Customer/html/FileClaim.cshtml");
        }
    }
}
