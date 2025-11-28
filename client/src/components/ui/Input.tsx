import React from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export default function Input({ label, error, ...props }: InputProps) {
  return (
    <div className="mb-3">
      {label && <label className="block mb-1 font-medium">{label}</label>}

      <input
        {...props}
        className={`w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 
        focus:ring-blue-500 ${props.className}`}
      />

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
