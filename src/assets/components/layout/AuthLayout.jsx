// src/components/layout/AuthLayout.jsx
import React from "react";
import { Shield } from "lucide-react";

const AuthLayout = ({ children, title, description }) => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white w-full min-h-screen flex">
        {/* Left Side - Form */}
        <div className="flex-1 p-8 lg:p-12 flex flex-col justify-center">
          {/* Logo/Brand */}
          <div className="mb-8">
            <div className="flex items-center mb-2">
           
              <h1 className="text-2xl font-bold text-gray-800">AdminPanel</h1>
            </div>
            <p className="text-gray-600">{description}</p>
          </div>

          {/* Dynamic Content */}
          {children}
        </div>

        {/* Right Side - Logo Display */}
        <div className="hidden lg:flex flex-1 bg-gray-50 relative overflow-hidden">
          {/* Background Image - Full Screen */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('../src/assets/images/logo.png')",
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
