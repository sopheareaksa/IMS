using Microsoft.AspNetCore.Mvc;

namespace IMS.Controllers
{
    public class NotificationsController : Controller
    {
        public IActionResult Index()
        {
            return View("~/Views/Admin/html/Notification.cshtml");
        }
    }
}
