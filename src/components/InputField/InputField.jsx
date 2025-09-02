import React from "react";
import "./InputField.css";

export default function InputField({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  name,
  autoComplete,
  ...rest
}) {
  const handleChange = (e) => {
    const key = e.target.name;
    const val = e.target.value;
    // pass both name and value back up
    if (onChange) onChange({ target: { name: key, value: val } });
  };
  const errorId = error ? `${name}-error` : undefined;

  return (
    <div className="field">
      <label htmlFor={name} className="label">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className={`input ${error ? "input-error" : ""}`}
        value={value ?? ""}
        onChange={handleChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-required="true"
        aria-invalid={!!error}
        aria-describedby={errorId}
      />
      {error && (
        <p id={errorId} className="error" role="alert" aria-live="assertive">
          {error}
        </p>
      )}
    </div>
  );
}
