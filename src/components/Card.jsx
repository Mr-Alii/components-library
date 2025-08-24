import React from "react";

export default function Card({ title, description, image }) {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-4 w-64">
      <img src={image} alt={title} className="rounded-lg h-40 w-full object-cover" />
      <h3 className="mt-2 text-lg font-bold">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
