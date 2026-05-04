namespace DeliveryOrders.Api.Contracts;

public record OrderResponse(
    int Id,
    string OrderNumber,
    string SenderCity,
    string SenderAddress,
    string RecipientCity,
    string RecipientAddress,
    decimal Weight,
    DateOnly PickupDate);
