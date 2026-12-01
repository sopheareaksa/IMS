using Microsoft.AspNetCore.Mvc;

namespace IMS.Controllers
{
    public class ReportsController : Controller
    {
        public IActionResult Index()
        {
            return View("~/Views/Admin/html/FinancialReport.cshtml");
        }
    }
}
