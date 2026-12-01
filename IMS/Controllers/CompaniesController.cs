using Microsoft.AspNetCore.Mvc;

namespace IMS.Controllers
{
    public class CompaniesController : Controller
    {
        public IActionResult Index()
        {
            return View("~/Views/Admin/html/company.cshtml");
        }
    }
}
