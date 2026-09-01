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