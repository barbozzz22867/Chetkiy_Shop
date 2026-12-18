
using System.Text;
using System.Security.Claims;
using ChetkiyShop.Api.Configuration;
using ChetkiyShop.Api.Services;
using ChetkiyShop.Application.DTOs;
using ChetkiyShop.Application.Services;
using ChetkiyShop.Infrastructure.Data;
using ChetkiyShop.Infrastructure.Repositories;
using ChetkiyShop.Infrastructure.Security;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddEndpointsApiExplorer();

builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "ChetkiyShop API",
        Version = "v1"
    });

    options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header,
        Description = "Введите JWT-токен без слова Bearer."
    });

    options.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type = ReferenceType.SecurityScheme,
                    Id = "Bearer"
                }
            },
            Array.Empty<string>()
        }
    });
});

builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlite("Data Source=chetkiyshop.db"));

builder.Services.AddScoped<
    ChetkiyShop.Application.Interfaces.IUserRepository,
    UserRepository>();

builder.Services.AddScoped<
    ChetkiyShop.Application.Interfaces.IPasswordService,
    PasswordService>();

builder.Services.AddScoped<AuthService>();
builder.Services.AddScoped<JwtService>();

builder.Services.Configure<JwtSettings>(
    builder.Configuration.GetSection("Jwt"));

var jwtKey = builder.Configuration["Jwt:Key"]
    ?? throw new InvalidOperationException("JWT key is not configured.");

var jwtIssuer = builder.Configuration["Jwt:Issuer"] ?? "ChetkiyShop";
var jwtAudience = builder.Configuration["Jwt:Audience"] ?? "ChetkiyShopUsers";

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuer = jwtIssuer,
            ValidateAudience = true,
            ValidAudience = jwtAudience,
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(jwtKey)),
            ValidateLifetime = true,
            ClockSkew = TimeSpan.Zero
        };
    });

builder.Services.AddAuthorization();

builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
    {
        policy
            .WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseCors("Frontend");

app.UseAuthentication();
app.UseAuthorization();

app.UseSwagger();
app.UseSwaggerUI();

app.MapGet("/api/health", () =>
    Results.Ok(new { status = "ok" }))
    .WithTags("Health")
    .WithSummary("Проверка работоспособности API");

app.MapPost("/api/auth/register", async (
    RegisterRequest request,
    AuthService authService) =>
{
    var registered = await authService.RegisterAsync(request);

    if (!registered)
    {
        return Results.BadRequest(new
        {
            message = "Не удалось зарегистрировать пользователя. Проверьте email и пароль."
        });
    }

    return Results.Ok(new
    {
        message = "Регистрация прошла успешно."
    });
})
.WithTags("Authentication")
.WithSummary("Регистрация нового пользователя");

app.MapPost("/api/auth/login", async (
    LoginRequest request,
    AuthService authService,
    JwtService jwtService) =>
{
    var user = await authService.LoginAsync(request);

    if (user is null)
    {
        return Results.Unauthorized();
    }

    var token = jwtService.GenerateToken(user);

    return Results.Ok(new
    {
        accessToken = token,
        tokenType = "Bearer",
        expiresIn = 3600
    });
})
.WithTags("Authentication")
.WithSummary("Вход пользователя");

app.MapGet("/api/auth/me", (HttpContext context) =>
{
    return Results.Ok(new
    {
        id = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value,
        email = context.User.FindFirst(ClaimTypes.Email)?.Value,
        role = context.User.FindFirst(ClaimTypes.Role)?.Value
    });
})
.RequireAuthorization()
.WithTags("Authentication")
.WithSummary("Получение данных текущего пользователя");

app.Run();