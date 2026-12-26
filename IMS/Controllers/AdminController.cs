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

        public IActionResult Company() => RedirectToAction("Index", "Companies");

        public IActionResult Companies() => RedirectToAction("Index", "Companies");

        public IActionResult Staff()
        {
            return View("~/Views/Admin/html/Staff.cshtml");
        }

        public IActionResult ProductCatalog()
        {
            return View("~/Views/Admin/html/ProductCatalog.cshtml");
        }

        public IActionResult Quotation()
        {
            return View("~/Views/Admin/html/Quotation.cshtml");
        }

        public IActionResult Insurance()
        {
            return View("~/Views/Admin/html/Insurance.cshtml");
        }

        public IActionResult InsuranceClaim()
        {
            return View("~/Views/Admin/html/InsuranceClaim.cshtml");
        }

        public IActionResult InsuranceTypes()
        {
            return View("~/Views/Admin/html/InsuranceTypes.cshtml");
        }

        public IActionResult FinancialReport()
        {
            return View("~/Views/Admin/html/FinancialReport.cshtml");
        }

        public IActionResult MarketPlace()
        {
            return View("~/Views/Admin/html/MarketPlace.cshtml");
        }

        public IActionResult Notification()
        {
            return View("~/Views/Admin/html/Notification.cshtml");
        }
    }
}

