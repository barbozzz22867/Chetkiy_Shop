
namespace ChetkiyShop.Api.Configuration;

public class JwtSettings
{
    public string Key { get; set; } = string.Empty;

    public string Issuer { get; set; } = "ChetkiyShop";

    public string Audience { get; set; } = "ChetkiyShopUsers";

    public int ExpirationMinutes { get; set; } = 60;
}
