import Login from "@pages/Login";
import ProductDetails from "@pages/ProductDetails";
import ProductList from "@pages/ProductList";
import { AuthProvider } from "./contexts/AuthContext";
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ErrorBoundary from "@components/ErrorBoundary";
import Cart from "@pages/Cart";
import BankAccounts from "@pages/BankAccount";
import Profile from "@pages/Profile";
import AppLayout from "@layouts/AppLayout";
import OrderList from "@pages/OrderList";
import PostsList from "@pages/Posts";
import UserList from "@pages/UserList";

const App = () => {
  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<AppLayout />}>
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/bankaccount" element={<BankAccounts />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/order" element={<OrderList />} />
            <Route path="/users" element={<UserList />} />
            <Route path="/post" element={<PostsList />} />
          </Route>
        </Routes>
      </Router>
    </ErrorBoundary>
  );
};

export default App;
