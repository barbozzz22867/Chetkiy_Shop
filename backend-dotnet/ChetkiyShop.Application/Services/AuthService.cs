
using ChetkiyShop.Application.DTOs;
using ChetkiyShop.Application.Interfaces;
using ChetkiyShop.Domain.Entities;

namespace ChetkiyShop.Application.Services;

public class AuthService
{
    private readonly IUserRepository _userRepository;
    private readonly IPasswordService _passwordService;

    public AuthService(
        IUserRepository userRepository,
        IPasswordService passwordService)
    {
        _userRepository = userRepository;
        _passwordService = passwordService;
    }

    public async Task<bool> RegisterAsync(RegisterRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Email) ||
            string.IsNullOrWhiteSpace(request.Password))
            return false;

        if (request.Password.Length < 8)
            return false;

        var email = request.Email.Trim().ToLowerInvariant();

        var existingUser = await _userRepository.GetByEmailAsync(email);

        if (existingUser is not null)
            return false;

        var user = new User
        {
            Email = email,
            Role = UserRole.User
        };

        user.PasswordHash = _passwordService.HashPassword(
            user,
            request.Password
        );

        await _userRepository.AddAsync(user);

        return true;
    }

    public async Task<User?> LoginAsync(LoginRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Email) ||
            string.IsNullOrWhiteSpace(request.Password))
            return null;

        var email = request.Email.Trim().ToLowerInvariant();

        var user = await _userRepository.GetByEmailAsync(email);

        if (user is null)
            return null;

        var passwordIsValid = _passwordService.VerifyPassword(
            user,
            request.Password
        );

        if (!passwordIsValid)
            return null;

        return user;
    }
}
