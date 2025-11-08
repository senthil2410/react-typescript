import { LoginFormData } from "types/LoginFormData";
import {
  LoginResponse,
  UpdateUserRequest,
  UpdateUserResponse,
  User,
} from "types/AuthState";
import axiosInstance from "@utils/axiosInstance";

export const loginService = async (
  credentials: LoginFormData
): Promise<LoginResponse> => {
  const response = await axiosInstance.post(
    "http://localhost:8000/puser/login",
    credentials
  );
  return response.data;
};

export const updateUserService = async ({
  id,
  name,
  role,
}: UpdateUserRequest): Promise<UpdateUserResponse> => {
  const response = await axiosInstance.put(`puser/updateUser/${id}`, {
    name,
    role,
  });

  return response.data;
};

export const fetchAllUsers = async (): Promise<User[]> => {
  const response = await axiosInstance("/puser/getuserdetails");
  return response.data.result.users;
};
