namespace ChetkiyShop.Application.Interfaces;

public interface IPasswordService
{
    string HashPassword(
        ChetkiyShop.Domain.Entities.User user,
        string password
    );

    bool VerifyPassword(
        ChetkiyShop.Domain.Entities.User user,
        string password
    );
}