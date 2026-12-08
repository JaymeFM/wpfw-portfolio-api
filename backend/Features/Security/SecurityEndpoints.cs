using Microsoft.AspNetCore.Antiforgery;

namespace PortfolioApi.Features.Security;

public static class SecurityEndpoints
{
    public static void MapSecurityEndpoints(this WebApplication app)
    {
        app.MapGet("/api/security/csrf", (HttpContext context, IAntiforgery antiforgery) =>
        {
            var tokens = antiforgery.GetAndStoreTokens(context);
            return Results.Ok(new CsrfTokenDto(tokens.RequestToken!));
        }).WithTags("Security");
    }

    public static RouteGroupBuilder RequireCsrfToken(this RouteGroupBuilder group)
    {
        group.AddEndpointFilter(async (context, next) =>
        {
            var antiforgery = context.HttpContext.RequestServices.GetRequiredService<IAntiforgery>();

            if (!await antiforgery.IsRequestValidAsync(context.HttpContext))
            {
                return Results.BadRequest("Het CSRF-token ontbreekt of is ongeldig.");
            }

            return await next(context);
        });

        return group;
    }
}
