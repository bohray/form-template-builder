import React from "react";

const RenderField = ({
  field,
  formData = {},
  handleInputChange = () => {},
  disabled = false,
  hideLabel = false,
}) => {
  const id = field.id;
  const value = formData[id];

  switch (field.type) {
    case "text":
    case "number":
      return (
        <>
          {!hideLabel && <label className="font-medium">{field.label}</label>}
          <input
            type={field.type}
            disabled={disabled}
            placeholder={disabled ? `${field.type} input` : undefined}
            className="border p-3 rounded-md w-full disabled:bg-gray-100 disabled:text-gray-400"
            value={value || ""}
            onChange={(e) => handleInputChange(id, e.target.value)}
            required={!disabled}
          />
        </>
      );

    case "boolean":
      return (
        <label className="inline-flex items-center gap-2 font-medium">
          <input
            type="checkbox"
            disabled={disabled}
            checked={value || false}
            onChange={(e) => handleInputChange(id, e.target.checked)}
          />
          {field.label}
        </label>
      );

    case "enum":
      if (field.variant === "dropdown") {
        return (
          <>
            {!hideLabel && <label className="font-medium">{field.label}</label>}
            <select
              disabled={disabled}
              className="border p-3 rounded-md w-full disabled:bg-gray-100 disabled:text-gray-400"
              value={value || ""}
              onChange={(e) => handleInputChange(id, e.target.value)}
              required={!disabled}
            >
              <option value="">Select an option</option>
              {field.options?.map((opt, i) => (
                <option key={i} value={opt}>
                  {opt || `Option ${i + 1}`}
                </option>
              ))}
            </select>
          </>
        );
      }

      // render as radio group
      return (
        <>
          {!hideLabel && <label className="font-medium">{field.label}</label>}
          <div className="flex flex-col gap-2 mt-1">
            {field.options?.map((opt, i) => (
              <label key={i} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  disabled={disabled}
                  name={id}
                  value={opt}
                  checked={value === opt}
                  onChange={(e) => handleInputChange(id, e.target.value)}
                  required={!disabled}
                />
                {opt || `Option ${i + 1}`}
              </label>
            ))}
          </div>
        </>
      );

    default:
      return null;
  }
};

export default RenderField;
