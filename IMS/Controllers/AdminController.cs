using Microsoft.AspNetCore.Mvc;

namespace IMS.Controllers
{
    public class AdminController : Controller
    {
        public IActionResult Index()
        {
            return RedirectToAction(nameof(Dashboard));
        }

        public IActionResult Dashboard()
        {
            return View("~/Views/Admin/html/Dashboard.cshtml");
        }
    }
}
