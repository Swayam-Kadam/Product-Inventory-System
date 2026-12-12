const CommonInputTextField = ({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  touched,
  min,
}) => {
  return (
    <div className="w-full">
      {label ? <label className="field-label">{label}</label> : null}
      <input
        className={`field-input ${touched && error ? "border-red-400" : ""}`}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        min={min}
      />
      {touched && error ? <p className="field-error">{error}</p> : null}
    </div>
  );
};

export default CommonInputTextField;
