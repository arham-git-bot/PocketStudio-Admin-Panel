// src/components/auth/ForgotPassword.jsx
import React, { useState } from "react";
import { Mail, ArrowLeft } from "lucide-react";

const ForgotPassword = ({ onBackToLogin }) => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Forgot password submitted for:", email);
    // Handle forgot password logic here
    setIsSubmitted(true);
  };

  const handleResend = () => {
    console.log("Resending email to:", email);
    // Handle resend logic here
    alert(`Password reset email resent to: ${email}`);
  };

  if (isSubmitted) {
    return (
      <div className="text-center space-y-6">
        {/* Success Message */}
        <div className="mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Check Your Email
          </h3>
          <p className="text-gray-600">We've sent a password reset link to</p>
          <p className="text-indigo-600 font-medium">{email}</p>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-left">
          <p className="text-sm text-blue-800">
            <strong>Didn't receive the email?</strong>
          </p>
          <ul className="text-sm text-blue-700 mt-2 space-y-1">
            <li>• Check your spam or junk folder</li>
            <li>• Make sure the email address is correct</li>
            <li>• Wait a few minutes for the email to arrive</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={handleResend}
            className="w-full bg-indigo-100 text-indigo-700 font-semibold py-3 px-4 rounded-lg hover:bg-indigo-200 transition-all"
          >
            Resend Email
          </button>

          <button
            onClick={onBackToLogin}
            className="w-full flex items-center justify-center text-gray-600 hover:text-gray-800 font-medium py-2"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          Forgot Password?
        </h3>
        <p className="text-gray-600">
          Enter your email address and we'll send you a link to reset your
          password.
        </p>
      </div>

      {/* Email Field */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Email Address
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            placeholder="john.doe@gmail.com"
            required
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={!email}
        className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-semibold py-3 px-4 rounded-lg hover:from-indigo-700 hover:to-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transform hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
      >
        Send Reset Link
      </button>

      {/* Back to Login */}
      <button
        onClick={onBackToLogin}
        className="w-full flex items-center justify-center text-gray-600 hover:text-gray-800 font-medium py-2"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Login
      </button>
    </div>
  );
};

export default ForgotPassword;
