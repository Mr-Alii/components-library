import React from "react";

export default function Button({ variant = "primary", children, onClick }) {
  const base =
    "px-4 py-2 rounded-lg font-semibold text-white shadow-md transition transform active:scale-95";

  const styles = {
    primary: "bg-blue-600 hover:bg-blue-700",
    secondary: "bg-gray-600 hover:bg-gray-700",
    danger: "bg-red-600 hover:bg-red-700",
  };

  return (
    <button className={`${base} ${styles[variant]}`} onClick={onClick}>
      {children}
    </button>
  );
}
