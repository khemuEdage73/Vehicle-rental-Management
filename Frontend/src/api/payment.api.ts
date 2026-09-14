import api from "./axios";

export interface CreatePaymentOrderPayload {
  bookingId: string;
}

export interface PaymentOrder {
  booking: string;
  user: string;
  amount: number;
  currency: "INR";
  paymentMethod: "Razorpay";
  orderId: string;
  status: "Created" | "Paid" | "Failed";
}

export interface CreatePaymentOrderResponse {
  success: boolean;
  message: string;
  data: PaymentOrder;
}

export const createPaymentOrder = async (
  payload: CreatePaymentOrderPayload,
): Promise<CreatePaymentOrderResponse> => {
  const response = await api.post<CreatePaymentOrderResponse>(
    "/payments/create-order",
    payload,
  );

  return response.data;
};


export interface VerifyPaymentPayload {
  bookingId: string;
  razorpayPaymentId: string;
  razorpayOrderId: string;
  razorpaySignature: string;
}

export interface VerifyPaymentResponse {
  success: boolean;
  message: string;
  data: PaymentOrder;
}

export const verifyPayment = async (
  payload: VerifyPaymentPayload,
): Promise<VerifyPaymentResponse> => {
  const response = await api.post<VerifyPaymentResponse>(
    "/payments/verify",
    payload,
  );

  return response.data;
};