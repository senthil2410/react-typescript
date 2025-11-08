import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store/store";
import { logout } from "@slice/authSlice";
import { useNavigate } from "react-router-dom";
import Button from "./Button";

const Header = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
 const { isAuthenticated } = useSelector(
  (state: RootState) => state.auth
);
  const user = useSelector((state: RootState) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-around",
        background: "gray",
      }}
    >
      <h3>React</h3>
      {isAuthenticated && (
        <div style={{ display: "flex", justifyContent: "center", gap: "18px" }}>
          <h3>Hello, {user?.name}</h3>
          <Button onClick={() => handleLogout()} label="Logout" />
        </div>
      )}
    </header>
  );
};

export default Header;
