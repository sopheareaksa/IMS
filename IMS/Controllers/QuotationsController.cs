using Microsoft.AspNetCore.Mvc;

namespace IMS.Controllers
{
    public class QuotationsController : Controller
    {
        public IActionResult Index()
        {
            return View("~/Views/Admin/html/Quotation.cshtml");
        }
    }
}
