import axios, { AxiosError } from "axios";
import { LoginPayload, RegisterPayload, AuthResponse } from "../types/authTypes";

const API_URL = "http://localhost:5000/api";

export const loginUser = async (
  data: LoginPayload
): Promise<AuthResponse> => {
  const response = await axios.post<AuthResponse>(
    `${API_URL}/login`,
    data
  );
  return response.data;
};

export const registerUser = async (
  data: RegisterPayload
): Promise<AuthResponse> => {
  const response = await axios.post<AuthResponse>(
    `${API_URL}/register`,
    data
  );
  return response.data;
};

export const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ message: string }>;
    return axiosError.response?.data?.message || "Server error occurred.";
  }
  return "Unexpected error occurred.";
};