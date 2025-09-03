'use client';
import React from "react";

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  disabled?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({ label, value, onChange, error, placeholder, disabled }) => {
  return (
    <div>
      <label className="block font-medium dark:text-gray-300">{label}</label>
      <input
        type="text"
        placeholder={placeholder || label}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full border rounded px-4 py-2 focus:ring-2 
          ${error ? "border-red-500 focus:ring-red-500" : "border-gray-300 dark:border-gray-600 focus:ring-green-500"} 
          ${disabled ? "bg-gray-100 dark:bg-gray-700 cursor-not-allowed" : "bg-white dark:bg-gray-800"} 
          text-gray-900 dark:text-gray-100 
          placeholder-gray-500 dark:placeholder-gray-400`}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default InputField;
