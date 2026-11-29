using Microsoft.AspNetCore.Mvc;

namespace IMS.Controllers
{
    public class DashboardController : Controller
    {
        /// <summary>
        /// Renders the main InsureHub admin console dashboard inside the shared layout outlet.
        /// </summary>
        public IActionResult Index()
        {
            return View("~/Views/Admin/html/Dashboard.cshtml");
        }
    }
}
