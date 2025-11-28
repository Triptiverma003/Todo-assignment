import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
};

export default function Button({ loading, children, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      disabled={loading || props.disabled}
      className={`w-full bg-blue-600 text-white py-2 rounded-lg font-semibold 
        hover:bg-blue-700 transition disabled:opacity-50 ${props.className}`}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}
