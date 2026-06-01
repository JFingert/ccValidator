import React from "react";
import "./ValidatedInput.css";

function ValidatedSelect({ name, label, value, onChange, onBlur, options = [] }) {
  const handleChange = (e) => {
    const v = e.target.value;
    if (onChange) onChange(v);
  };

  const handleBlur = (e) => {
    if (onBlur) onBlur(e);
  };

  return (
    <div className="validated-input-container">
      {label && <label htmlFor={name}>{label}</label>}
      <select
        id={name}
        name={name}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        className={`validated-input`}
      >
        <option value="">-- Select --</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default ValidatedSelect;
