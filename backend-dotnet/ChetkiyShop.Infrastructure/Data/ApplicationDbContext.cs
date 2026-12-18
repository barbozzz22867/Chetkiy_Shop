using ChetkiyShop.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace ChetkiyShop.Infrastructure.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users { get; set; }
}