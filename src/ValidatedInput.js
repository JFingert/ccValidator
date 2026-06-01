import React, { useState } from "react";
import "./ValidatedInput.css";

function ValidatedInput({
  name,
  label,
  type = "text",
  placeholder = "",
  value,
  onChange,
  onBlur,
  validator,
  errorMessage = "Invalid input",
  required = false,
  onSubmit,
}) {
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);

  const handleChange = (e) => {
    const inputValue = e.target.value;
    onChange(inputValue);

    // Clear error when user starts typing
    if (error) {
      setError("");
    }
  };

  const handleBlur = (e) => {
    setTouched(true);

    if (validator) {
      const isValid = validator(e.target.value);
      if (!isValid && e.target.value !== "") {
        setError(errorMessage);
      } else if (required && e.target.value === "") {
        setError("This field is required");
      }
    } else if (required && e.target.value === "") {
      setError("This field is required");
    }

    if (onBlur) {
      onBlur(e);
    }
  };

  return (
    <div className="validated-input-container">
      {label && <label htmlFor={name}>{label}</label>}
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        className={`validated-input ${error && touched ? "error" : ""}`}
        aria-invalid={error && touched ? "true" : "false"}
        aria-describedby={error && touched ? `${name}-error` : undefined}
      />
      {error && touched && (
        <span id={`${name}-error`} className="error-message">
          {error}
        </span>
      )}
      
      <button className="success-indicator" aria-hidden="true" disabled={!value.length || error} onClick={() => onSubmit()}>Submit</button>
    </div>
    
  );
}
export default ValidatedInput;
