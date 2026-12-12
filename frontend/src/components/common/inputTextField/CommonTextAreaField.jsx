const CommonTextAreaField = ({
  label,
  name,
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  touched,
  rows = 4,
}) => {
  return (
    <div className="w-full">
      {label ? <label className="field-label">{label}</label> : null}
      <textarea
        className={`field-input resize-y ${touched && error ? "border-red-400" : ""}`}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        rows={rows}
      />
      {touched && error ? <p className="field-error">{error}</p> : null}
    </div>
  );
};

export default CommonTextAreaField;
