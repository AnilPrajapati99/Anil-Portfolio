// ShiningText.jsx
import React from "react";
import "./ShinyText.css";

export default function ShiningText({ children, className = "" }) {
  return (
    <h2 className={`shining-text ${className}`}>
      {children}
    </h2>
  );
}
