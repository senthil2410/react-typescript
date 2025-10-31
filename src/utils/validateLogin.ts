import { LoginFormData } from "types/LoginFormData";

type LoginFormErrors = Partial<LoginFormData>;

export const validateLogin = (data: LoginFormData) => {
  const errors: LoginFormErrors = {};

  if (!data.userName.trim()) {
    errors.userName = "Username is required";
  } else if (data.userName.length < 6) {
    errors.userName = "Username should be 6 characters";
  }

  const emailRegex = /^[a-zA-Z\s]+@[a-zA-Z\s]+\.[a-zA-Z]{2,}$/;
  if (!data.email.trim()) {
    errors.email = "Email is required";
  } else if (!emailRegex.test(data.email)) {
    errors.email = "Invalid email address";
  }

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  if (!data.password.trim()) {
    errors.password = "Password is required";
  } else if (!passwordRegex.test(data.password)) {
    errors.password = "Password should have atleast one lowecase,uppercase ,number and should have atleast 8 words";
  }

  return errors;
};
