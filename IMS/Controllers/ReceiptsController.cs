using Microsoft.AspNetCore.Mvc;

namespace IMS.Controllers
{
    public class ReceiptsController : Controller
    {
        public IActionResult Index()
        {
            ViewData["Title"] = "Payment Receipts";
            ViewData["PageTitle"] = "My Payment Receipts";
            ViewData["ActiveMenu"] = "Receipts";
            ViewData["Portal"] = "Customer";
            ViewData["PortalUserName"] = User?.Identity?.IsAuthenticated == true && !string.IsNullOrWhiteSpace(User.Identity.Name) ? User.Identity.Name : "Kimleng90";
            return View("~/Views/Customer/html/PaymentReceipts.cshtml");
        }
    }
}
