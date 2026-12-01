namespace PortfolioApi.Features.Auth;

public record RegisterDto(string Email, string Password);

public record LoginDto(string Email, string Password);

public record UserDto(string Email, List<string> Roles);
