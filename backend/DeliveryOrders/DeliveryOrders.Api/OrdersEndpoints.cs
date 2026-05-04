using DeliveryOrders.Api.Contracts;
using DeliveryOrders.Api.Data;
using DeliveryOrders.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace DeliveryOrders.Api;

public static class OrdersEndpoints
{
    public static void MapOrderEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/orders").WithTags("Orders");

        group.MapGet("", async (ApplicationDbContext db, CancellationToken ct) =>
        {
            var orders = await db.Orders
                .AsNoTracking()
                .OrderByDescending(o => o.Id)
                .ToListAsync(ct);
            return Results.Ok(orders.Select(ToResponse).ToList());
        });

        group.MapGet("/{id:int}", async (int id, ApplicationDbContext db, CancellationToken ct) =>
        {
            var order = await db.Orders.AsNoTracking().FirstOrDefaultAsync(o => o.Id == id, ct);
            return order is null ? Results.NotFound() : Results.Ok(ToResponse(order));
        });

        group.MapPost("", async (CreateOrderRequest request, ApplicationDbContext db, CancellationToken ct) =>
        {
            var errors = Validate(request);
            if (errors.Count > 0)
            {
                return Results.ValidationProblem(errors);
            }

            var order = new Order
            {
                SenderCity = request.SenderCity.Trim(),
                SenderAddress = request.SenderAddress.Trim(),
                RecipientCity = request.RecipientCity.Trim(),
                RecipientAddress = request.RecipientAddress.Trim(),
                Weight = request.Weight,
                PickupDate = request.PickupDate,
            };

            db.Orders.Add(order);
            await db.SaveChangesAsync(ct);

            var response = ToResponse(order);
            return Results.Created($"/api/orders/{order.Id}", response);
        });
    }

    private static OrderResponse ToResponse(Order order) =>
        new(
            order.Id,
            FormatOrderNumber(order.Id),
            order.SenderCity,
            order.SenderAddress,
            order.RecipientCity,
            order.RecipientAddress,
            order.Weight,
            order.PickupDate);

    private static string FormatOrderNumber(int id) => $"ORD-{id:D6}";

    private static Dictionary<string, string[]> Validate(CreateOrderRequest request)
    {
        var errors = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase);

        void Add(string key, string message)
        {
            if (!errors.TryGetValue(key, out var list))
            {
                list = [];
                errors[key] = list;
            }

            list.Add(message);
        }

        if (string.IsNullOrWhiteSpace(request.SenderCity))
        {
            Add("senderCity", "Город отправителя обязателен.");
        }

        if (string.IsNullOrWhiteSpace(request.SenderAddress))
        {
            Add("senderAddress", "Адрес отправителя обязателен.");
        }

        if (string.IsNullOrWhiteSpace(request.RecipientCity))
        {
            Add("recipientCity", "Город получателя обязателен.");
        }

        if (string.IsNullOrWhiteSpace(request.RecipientAddress))
        {
            Add("recipientAddress", "Адрес получателя обязателен.");
        }

        if (request.Weight <= 0)
        {
            Add("weight", "Вес груза должен быть больше нуля.");
        }

        return errors.ToDictionary(e => e.Key, e => e.Value.ToArray());
    }
}
