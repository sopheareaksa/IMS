using Microsoft.AspNetCore.Mvc;

namespace IMS.Controllers
{
    public class InsuranceController : Controller
    {
        public IActionResult Index()
        {
<<<<<<< HEAD
            return View("~/Views/Admin/html/Insurance.cshtml");
=======
            ViewData["Title"] = "Insurance";
            ViewData["PageTitle"] = "My Insurance Policies";
            ViewData["ActiveMenu"] = "Insurance";
            ViewData["Portal"] = "Customer";
            ViewData["PortalUserName"] = User?.Identity?.IsAuthenticated == true && !string.IsNullOrWhiteSpace(User.Identity.Name) ? User.Identity.Name : "Kimleng90";
            return View("~/Views/Customer/html/MyQuotations.cshtml");
>>>>>>> 3904370 (Add insurance controllers and customer pages)
        }
    }
}
