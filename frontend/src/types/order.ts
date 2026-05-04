export type OrderResponse = {
  id: number;
  orderNumber: string;
  senderCity: string;
  senderAddress: string;
  recipientCity: string;
  recipientAddress: string;
  weight: number;
  pickupDate: string;
};

export type CreateOrderPayload = {
  senderCity: string;
  senderAddress: string;
  recipientCity: string;
  recipientAddress: string;
  weight: number;
  pickupDate: string;
};
