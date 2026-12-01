using Microsoft.AspNetCore.Mvc;

namespace IMS.Controllers
{
    public class InsuranceController : Controller
    {
        public IActionResult Index()
        {
            return View("~/Views/Admin/html/Insurance.cshtml");
        }
    }
}
