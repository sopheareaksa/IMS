using Microsoft.AspNetCore.Mvc;

namespace IMS.Controllers
{
    public class MarketplaceController : Controller
    {
        public IActionResult Index()
        {
            return View("~/Views/Admin/html/MarketPlace.cshtml");
        }
    }
}
