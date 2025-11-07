import React, { useState } from "react";
import { useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store/store";
import UpdateUserForm from "@components/UpdateUserForm";
import Modal from "@components/Modal";
import Button from "@components/Button";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../slice/authSlice";

const Profile = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { id, name, role, email } = useSelector(
    (state: RootState) => state.auth
  );

  const [showModal, setShowModal] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div>
      <h2>Profile</h2>
      <p>Id:{id}</p>
      <p>Name:{name}</p>
      <p>Email:{email}</p>
      <p>Role:{role}</p>
      <Button onClick={() => handleLogout()} label="logout" />
      <Button onClick={() => setShowModal(true)} label="Update-User" />
      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <UpdateUserForm />
      </Modal>
    </div>
  );
};

export default Profile;
