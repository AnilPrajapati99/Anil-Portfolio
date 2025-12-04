// ShiningText.jsx
import React from "react";
import "./ShinyText.css";

export default function ShiningText({ children, className = "" }) {
  return (
    <span className={`shining-text ${className}`}>
      {children}
    </span>
  );
}
