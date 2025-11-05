import axios from "axios";
import { LoginFormData } from "types/LoginFormData";
import { LoginResponse } from "types/AuthState";

export const loginService = async (
  credentials: LoginFormData
): Promise<LoginResponse> => {
  try {
    const response = await axios.post(
      "http://localhost:8000/puser/login",
      credentials
    );
    return response.data;
  } catch (error: any) {
    throw error;
  }
};
