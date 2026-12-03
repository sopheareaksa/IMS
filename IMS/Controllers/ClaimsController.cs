using Microsoft.AspNetCore.Mvc;

namespace IMS.Controllers
{
    public class ClaimsController : Controller
    {
        public IActionResult Index()
        {
<<<<<<< HEAD
            return View("~/Views/Admin/html/InsuranceClaim.cshtml");
=======
            ViewData["Title"] = "File a Claim";
            ViewData["PageTitle"] = "My Insurance Policies";
            ViewData["ActiveMenu"] = "Claims";
            ViewData["Portal"] = "Customer";
            ViewData["PortalUserName"] = User?.Identity?.IsAuthenticated == true && !string.IsNullOrWhiteSpace(User.Identity.Name) ? User.Identity.Name : "Kimleng90";
            return View("~/Views/Customer/html/FileClaim.cshtml");
>>>>>>> 3904370 (Add insurance controllers and customer pages)
        }
    }
}
