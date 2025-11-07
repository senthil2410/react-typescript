import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AppDispatch, RootState } from "../store/store";
import { updateUser } from "../slice/authSlice";
import { validateUpdateUser } from "@utils/validateUpdateUser";
import CommonInput from "./CommonInput";
import SelectInput from "./SelectInput";
import Button from "./Button";
import { UpdateUserRequest } from "types/AuthState";

const UpdateUserForm = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { id, name, role } = useSelector(
    (state: RootState) => state.auth || {}
  );

  const loading = useSelector((state: RootState) => state.auth.loading);
  const error = useSelector((state: RootState) => state.auth.error);

  const [formData, setFormData] = useState<UpdateUserRequest>({
    id: id || "",
    name: name || "",
    role: role || "user",
    password: "",
  });

  const [formErrors, setFormErrors] = useState<Partial<UpdateUserRequest>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const errors = validateUpdateUser(formData);
    setFormErrors(errors);
    if (Object.keys(errors).length === 0) {
      try {
        await dispatch(updateUser(formData)).unwrap();
        alert(`User data update Sucessfully",${name}`);
        navigate("/products");
      } catch (err) {
        alert(`Error:${err}`);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Update Profile</h3>

      <CommonInput
        label="Name"
        name="name"
        value={formData.name || ""}
        onChange={handleChange}
        placeholder="Enter your name"
        error={formErrors.name || ""}
      />

      <SelectInput
        label="Role"
        value={formData.role || ""}
        options={[
          { label: "Admin", value: "admin" },
          { label: "User", value: "user" },
          { label: "Manager", value: "manager" },
        ]}
        onChange={(value) => setFormData({ ...formData, role: value })}
        error={formErrors.role || ""}
      />

      <CommonInput
        label="New Password"
        name="password"
        type="password"
        value={formData.password || ""}
        onChange={handleChange}
        placeholder="Enter the New Password"
        error={formErrors.password}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <Button type="submit" label="Edit-User" disabled={loading} />
    </form>
  );
};

export default UpdateUserForm;
