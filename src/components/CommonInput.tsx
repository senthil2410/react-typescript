import React from "react";

interface InputProps {
  label?: string;
  name: string;
  type?: string;
  value: string|number;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

const CommonInput: React.FC<InputProps> = ({
  label,
  name,
  type,
  value,
  placeholder,
  onChange,
  error,
}) => {
  return (
    <div>
      {label && <label htmlFor={name}>{label}</label>}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
      />
      {error && <div style={{color:"red"}}>{error}</div>}
    </div>
  );
};

export default CommonInput;
