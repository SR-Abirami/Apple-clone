// src/components/Button.jsx
import React from "react";

const Button = ({ children, variant = "primary", className = "" }) => {
  const base = "px-5 py-2 rounded-md text-sm font-medium transition";
  const styles = {
    primary:
      "bg-gray-900 text-white hover:bg-gray-700",
    secondary:
      "bg-transparent text-gray-900 border border-gray-900 hover:bg-gray-100",
  };
  const applied = styles[variant] || styles.primary;
  return (
    <button className={`${base} ${applied} ${className}`}>
      {children}
    </button>
  );
};

export default Button;
