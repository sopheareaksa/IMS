namespace IMS.Models
{
    public sealed record CustomerInsurancePlan(
        int Id,
        string Name,
        string Category,
        string Package,
        string Provider,
        string PlanCode,
        decimal AnnualPremium,
        string Description,
        string CoverageDescription,
        string ProviderEmail,
        string ProviderPhone);
}
