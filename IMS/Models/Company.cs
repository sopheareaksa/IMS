using System.ComponentModel.DataAnnotations;

namespace IMS.Models
{
    public static class ApprovalStatuses
    {
        public const string Pending = "Pending";
        public const string Approved = "Approved";
        public const string Rejected = "Rejected";
        public const string Suspended = "Suspended";
    }

    public static class AppRoles
    {
        public const string Admin = "Admin";
        public const string Company = "Company";
        public const string Agent = "Agent";
        public const string Staff = "Staff";
        public const string Customer = "Customer";
        public static readonly string[] All = [Admin, Company, Agent, Staff, Customer];
    }

    public class Company
    {
        public int CompanyId { get; set; }
        public int UserId { get; set; }
        public ApplicationUser User { get; set; } = null!;

        [MaxLength(100)] public string Name { get; set; } = "";
        [MaxLength(50)] public string RegNo { get; set; } = "";
        [MaxLength(100)] public string Email { get; set; } = "";
        [MaxLength(20)] public string Phone { get; set; } = "";
        [MaxLength(255)] public string? Address { get; set; }

        public bool IsHostCompany { get; set; }
        [MaxLength(20)] public string ApprovalStatus { get; set; } = ApprovalStatuses.Pending;
        public decimal CommissionRate { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public ICollection<Agent> Agents { get; set; } = [];
    }
}
