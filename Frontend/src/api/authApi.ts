import api from "./axios";

import { RegisterRequest, RegisterResponse, LoginRequest, LoginResponse, User } from "../types/auth.types";

export const registerUser = async (
  data: RegisterRequest
): Promise<RegisterResponse> => {
  const response = await api.post<RegisterResponse>(
    "/auth/register",
    data
  );

  return response.data;
};

export const loginUser = async (
    data: LoginRequest
):Promise<LoginResponse> =>{
    const response = await api.post<LoginResponse>("/auth/login", data)

    return response.data;
}

export const refreshAccessToken = async (): Promise<string> => {
  const response = await api.post("/auth/refresh");

  return response.data.data.accessToken;
};

export const getMe = async (): Promise<User> => {
  const response = await api.get("/auth/getMe");

  return response.data.data.user;
};

export const logoutUser = async (): Promise<void> => {
  await api.post("/auth/logout");
};

export const verifyEmail = async (data: {
  email: string;
  otp: string;
}) => {
  const response = await api.post("/auth/verify-email", data);

  return response.data;
};

export const resendVerificationOtp = async (email: string) => {
  const response = await api.post("/auth/resend-verification-otp", {
    email,
  });

  return response.data;
};


export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  email: string;
  otp: string;
  newPassword: string;
}

export const forgotPassword = async (
  data: ForgotPasswordPayload,
) => {
  const response = await api.post("/auth/forgot-password", data);

  return response.data;
};

export const resetPassword = async (
  data: ResetPasswordPayload,
) => {
  const response = await api.post("/auth/reset-password", data);

  return response.data;
};