using Microsoft.AspNetCore.Mvc;

namespace IMS.Controllers
{
    public class NotificationsController : Controller
    {
        public IActionResult Index()
        {
<<<<<<< HEAD
            return View("~/Views/Admin/html/Notification.cshtml");
=======
            ViewData["Title"] = "Notification";
            ViewData["PageTitle"] = "Notification Center";
            ViewData["ActiveMenu"] = "Notifications";
            ViewData["Portal"] = "Customer";
            ViewData["PortalUserName"] = User?.Identity?.IsAuthenticated == true && !string.IsNullOrWhiteSpace(User.Identity.Name) ? User.Identity.Name : "Kimleng90";
            return View("~/Views/Customer/html/Notifications.cshtml");
>>>>>>> 3904370 (Add insurance controllers and customer pages)
        }
    }
}
