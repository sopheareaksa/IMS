using System.ComponentModel.DataAnnotations;

namespace IMS.Models
{
    public class Customer
    {
        public int CustomerId { get; set; }
        public int UserId { get; set; }
        public ApplicationUser User { get; set; } = null!;

        [MaxLength(100)] public string FullName { get; set; } = "";
        [MaxLength(255)] public string? Address { get; set; }
        [MaxLength(20)] public string Phone { get; set; } = "";
        public DateOnly? DateOfBirth { get; set; }
        [MaxLength(50)] public string? NationalId { get; set; }
    }
}
