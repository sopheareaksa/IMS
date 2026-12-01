using Microsoft.AspNetCore.Mvc;

namespace IMS.Controllers
{
    public class ClaimsController : Controller
    {
        public IActionResult Index()
        {
            return View("~/Views/Admin/html/InsuranceClaim.cshtml");
        }
    }
}
