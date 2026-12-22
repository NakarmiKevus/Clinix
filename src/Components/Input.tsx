import type { ChangeEvent } from "react";

type InputProps = {
  name: string;
  value: string;
  placeholder?: string;
  required?: boolean;
  variant?: "text" | "email" | "password";
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  className?: string;
};

function Input({
  name,
  value,
  placeholder,
  variant = "text",
  required,
  onChange,
  className = "",
}: InputProps) {
  return (
    <input
      name={name}
      value={value}
      required={required}
      type={variant}
      placeholder={placeholder}
      onChange={onChange}
      className={`border border-gray-200 rounded-md px-3 py-2 outline-none ${className}`}
    />
  );
}

export default Input;
