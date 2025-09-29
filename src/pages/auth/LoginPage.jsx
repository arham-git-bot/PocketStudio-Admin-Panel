// src/pages/auth/LoginPage.jsx
import React, { useState } from "react";
import AuthLayout from "../../assets/components/layout/AuthLayout";
import Login from "../../assets/components/auth/Login";
import ForgotPassword from "../../assets/components/auth/ForgotPassword";

const LoginPage = () => {
  const [currentView, setCurrentView] = useState("login"); // "login" or "forgot-password"

  const handleForgotPassword = () => {
    setCurrentView("forgot-password");
  };

  const handleBackToLogin = () => {
    setCurrentView("login");
  };

  const getPageContent = () => {
    switch (currentView) {
      case "forgot-password":
        return <ForgotPassword onBackToLogin={handleBackToLogin} />;
      default:
        return <Login onForgotPassword={handleForgotPassword} />;
    }
  };

  const getPageDescription = () => {
    switch (currentView) {
      case "forgot-password":
        return "Reset your admin account password.";
      default:
        return "Login to access your admin account.";
    }
  };

  return (
    <AuthLayout description={getPageDescription()}>
      {getPageContent()}
    </AuthLayout>
  );
};

export default LoginPage;
