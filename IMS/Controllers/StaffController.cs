using Microsoft.AspNetCore.Mvc;

namespace IMS.Controllers
{
    public class StaffController : Controller
    {
        public IActionResult Index()
        {
            return View("~/Views/Admin/html/Staff.cshtml");
        }
    }
}
