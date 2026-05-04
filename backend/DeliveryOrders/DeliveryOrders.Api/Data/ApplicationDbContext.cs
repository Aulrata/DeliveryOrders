using DeliveryOrders.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace DeliveryOrders.Api.Data;

public class ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : DbContext(options)
{
    public DbSet<Order> Orders => Set<Order>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Order>(entity =>
        {
            entity.Property(e => e.SenderCity).HasMaxLength(200);
            entity.Property(e => e.SenderAddress).HasMaxLength(500);
            entity.Property(e => e.RecipientCity).HasMaxLength(200);
            entity.Property(e => e.RecipientAddress).HasMaxLength(500);
            entity.Property(e => e.Weight).HasPrecision(18, 3);
        });
    }
}
