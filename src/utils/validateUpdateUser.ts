import { UpdateUserRequest } from "types/AuthState";

type UpdateUserErrors = Partial<UpdateUserRequest>;

export const validateUpdateUser = (data: UpdateUserRequest) => {
  const errors: UpdateUserErrors = {};

  if (data.name && data.name.trim() !== "") {
    if (data.name.length < 6) {
      errors.name = "Name should be at least 6 characters";
    }
  }

  if (data.role && !["admin", "user", "manager"].includes(data.role)) {
    errors.role = "Role can be admin, user, or manager";
  }

  if (data.password !== undefined && data.password.trim() !== "") {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    if (!passwordRegex.test(data.password)) {
      errors.password =
        "Password must be at least 8 characters and include uppercase, lowercase, number";
    }
  }

  return errors;
};
