import Login from "@pages/Login";
import ProductDetails from "@pages/ProductDetails";
import ProductList from "@pages/ProductList";
import { AuthProvider } from "./contexts/AuthContext";
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ErrorBoundary from "@components/ErrorBoundary";
import Cart from "@pages/Cart";
import BankAccounts from "@pages/BankAccount";

const App = () => {
  return (
    <ErrorBoundary>
      <Router>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/bankaccount" element={<BankAccounts/>}/>
          </Routes>
        </AuthProvider>
      </Router>
    </ErrorBoundary>
  );
};

export default App;
