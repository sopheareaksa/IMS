using Microsoft.AspNetCore.Mvc;

namespace IMS.Controllers
{
    public class ProductsController : Controller
    {
        public IActionResult Index()
        {
            return View("~/Views/Admin/html/ProductCatalog.cshtml");
        }
    }
}
