import api from "./axios";

export interface CheckAvailabilityPayload {
  vehicle: string;
  pickupLocation: string;
  pickupDate: string;
  expectedReturnDate: string;
}

export interface CheckAvailabilityResponse {
  success: boolean;
  message: string;
  data: {
    available: boolean;
  };
}

export const checkAvailability = async (
  payload: CheckAvailabilityPayload,
): Promise<CheckAvailabilityResponse> => {
  const response = await api.post<CheckAvailabilityResponse>(
    "/bookings/check-availability",
    payload,
  );

  return response.data;
};



export interface CreateBookingPayload {
  vehicle: string;
  pickupLocation: string;
  pickupDate: string;
  expectedReturnDate: string;
}

export interface CreateBookingResponse {
  success: boolean;
  message: string;
  data: {
    _id: string;
    bookingNumber: string;
    bookingStatus: string;
    paymentStatus: string;
  };
}

export interface Booking {
  _id: string;
  bookingNumber: string;

  user: {
  _id: string;
  name: string;
  email: string;
  phone: string;
};

  vehicle: {
    _id: string;
    basicInfo: {
      brand: string;
      model: string;
      variant: string;
      registrationNumber: string;
      vehicleType: string;
    };
  };

  pickupLocation: {
    _id: string;
    name: string;
    city: string;
  };

  pickupDate: string;
  expectedReturnDate: string;
  rentalDays: number;
  actualReturnDate?: string;
  bookingStatus: string;
  paymentStatus: string;

  pickup: {
  odometer?: number;
  images: {
    url: string;
    publicId?: string;
  }[];
  completedAt?: string;
};

return: {
  odometer?: number;
  images: {
    url: string;
    publicId?: string;
  }[];
  completedAt?: string;
};

usage: {
  totalKm?: number;
  allowedKm?: number;
  extraKm?: number;
};

  pricingSnapshot: {
  pricePerDay: number;
  dailyKmLimit: number;
  extraKmCharge: number;
  lateChargePerHour: number;
};

  charges: {
  baseAmount: number;
  extraKmCharge: number;
  lateReturnCharge: number;
  damageCharge: number;
  discount: number;
  totalAmount: number;
};
}

export interface GetBookingsResponse {
  success: boolean;
  message: string;
  data: Booking[];
}

export const createBooking = async (
  payload: CreateBookingPayload,
): Promise<CreateBookingResponse> => {
  const response = await api.post<CreateBookingResponse>(
    "/bookings",
    payload,
  );

  return response.data;
};



export const getMyBookings = async (): Promise<GetBookingsResponse> => {
  const response = await api.get<GetBookingsResponse>(
    "/bookings/my-bookings",
  );
  return response.data;
};




//cancel booking
export interface CancelBookingResponse {
  success: boolean;
  message: string;
  data: Booking;
}

export const cancelBooking = async (
  bookingId: string,
): Promise<CancelBookingResponse> => {
  const response = await api.patch<CancelBookingResponse>(
    `/bookings/${bookingId}/cancel`,
  );

  return response.data;
};



//get booking by id
export interface GetBookingResponse {
  success: boolean;
  message: string;
  data: Booking;
}

export const getBookingById = async (
  bookingId: string,
): Promise<GetBookingResponse> => {
  const response = await api.get<GetBookingResponse>(
    `/bookings/${bookingId}`,
  );

  return response.data;
};


export interface ConfirmBookingResponse {
  success: boolean;
  message: string;
  data: Booking;
}

export const confirmBooking = async (
  bookingId: string,
): Promise<ConfirmBookingResponse> => {
  const response = await api.patch<ConfirmBookingResponse>(
    `/bookings/${bookingId}/confirm`,
  );

  return response.data;
};




export interface StartBookingPayload {
  odometer: number;
  images?: string[];
}

export interface StartBookingResponse {
  success: boolean;
  message: string;
  data: Booking;
}

export const startBooking = async (
  bookingId: string,
  payload: StartBookingPayload,
): Promise<StartBookingResponse> => {
  const response = await api.patch<StartBookingResponse>(
    `/bookings/${bookingId}/start`,
    payload,
  );

  return response.data;
};



export interface ReturnBookingPayload {
  odometer: number;
  images?: string[];
  damageCharge?: number;
}

export interface ReturnBookingResponse {
  success: boolean;
  message: string;
  data: Booking;
}

export const returnBooking = async (
  bookingId: string,
  payload: ReturnBookingPayload,
): Promise<ReturnBookingResponse> => {
  const response = await api.patch<ReturnBookingResponse>(
    `/bookings/${bookingId}/return`,
    payload,
  );

  return response.data;
};


export const getAllBookings = async (): Promise<GetBookingsResponse> => {
  const response = await api.get<GetBookingsResponse>("/bookings");
  return response.data;
};


export const getAdminBookingById = async (
  bookingId: string,
): Promise<GetBookingResponse> => {
  const response = await api.get<GetBookingResponse>(
    `/bookings/admin/${bookingId}`,
  );

  return response.data;
};