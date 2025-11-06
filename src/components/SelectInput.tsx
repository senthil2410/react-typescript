import React from "react";

interface SelectInputProps {
  label: string;
  value: string;
  options: { label: string; value: string }[];
  onChange: (value: string) => void;
  error?:string;
}

const SelectInput = ({ label, value, options, onChange,error }: SelectInputProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value);
  };
  return (
    <div>
      {label && <label>{label}</label>}
      <select value={value} name={label} onChange={handleChange}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
       {error && <div style={{color:"red"}}>{error}</div>}
    </div>
  );
};

export default SelectInput;