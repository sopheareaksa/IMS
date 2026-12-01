using Microsoft.AspNetCore.Mvc;

namespace IMS.Controllers
{
    public class InsuranceTypesController : Controller
    {
        public IActionResult Index()
        {
            return View("~/Views/Admin/html/InsuranceTypes.cshtml");
        }
    }
}
