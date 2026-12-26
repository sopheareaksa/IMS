using System.ComponentModel.DataAnnotations;

namespace IMS.ViewModels
{
    // Only fields a company may edit. Status and commission are deliberately absent.
    public class CompanyProfileViewModel
    {
        [Required, StringLength(100)] public string Name { get; set; } = "";
        [Required, EmailAddress, StringLength(100)] public string Email { get; set; } = "";
        [Required, StringLength(20)] public string Phone { get; set; } = "";
        [StringLength(255)] public string? Address { get; set; }
    }
}
