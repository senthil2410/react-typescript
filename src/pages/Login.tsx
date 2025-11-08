import Button from "@components/Button";
import CommonInput from "@components/CommonInput";
import { validateLogin } from "@utils/validateLogin";
import React, { useContext, useState } from "react";
import { LoginFormData } from "types/LoginFormData";
import { useDispatch } from "react-redux";
import { AppDispatch, RootState } from "../store/store";
import { loginUser } from "../slice/authSlice";
import { useSelector } from "react-redux";

const Login = () => {
  const [users, setUsers] = useState<LoginFormData>({
    email: "",
    userName: "",
    password: "",
  });

  //const { login, user } = useContext(AuthContext);
  const dispatch = useDispatch<AppDispatch>();
  const email = useSelector((state: RootState) => state.auth.user?.email);

  const [errors, setErrors] = useState<Partial<LoginFormData>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUsers((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateLogin(users);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      try {
        //await login(users.email, users.password);
        dispatch(loginUser({ email: users.email, password: users.password }));
        alert(`Login successful ${email}`);
      } catch (err: any) {
        alert(err.message || "Login failed");
      }
    }
  };

  const inputFields = [
    {
      label: "Username",
      name: "userName",
      type: "text",
      placeholder: "Enter username",
      value: users.userName || "",
      error: errors.userName,
    },
    {
      label: "Email",
      name: "email",
      type: "email",
      placeholder: "Enter email",
      value: users.email,
      error: errors.email,
    },
    {
      label: "Password",
      name: "password",
      type: "password",
      placeholder: "Enter password",
      value: users.password,
      error: errors.password,
    },
  ];
  return (
    <form onSubmit={handleSubmit}>
      {inputFields.map((field) => (
        <CommonInput
          key={field.name}
          label={field.label}
          name={field.name}
          type={field.type}
          placeholder={field.placeholder}
          value={field.value}
          error={field.error}
          onChange={handleChange}
        />
      ))}

      <Button type="submit" label="Login" />
    </form>
  );
};

export default Login;
