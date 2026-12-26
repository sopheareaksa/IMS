using System.ComponentModel.DataAnnotations;

namespace IMS.Models
{
    public class Agent
    {
        public int AgentId { get; set; }
        public int UserId { get; set; }
        public ApplicationUser User { get; set; } = null!;
        public int CompanyId { get; set; }
        public Company Company { get; set; } = null!;

        [MaxLength(100)] public string FullName { get; set; } = "";
        [MaxLength(20)] public string Phone { get; set; } = "";
        [MaxLength(50)] public string? Branch { get; set; }
        [MaxLength(20)] public string Status { get; set; } = "Active";
    }
}
