import Select from "react-select";

const CustomSelect = ({
  label,
  options = [],
  value,
  onChange,
  placeholder = "Select...",
  isMulti = false,
  error,
  touched,
}) => {
  return (
    <div className="w-full">
      {label ? <label className="field-label">{label}</label> : null}
      <Select
        isMulti={isMulti}
        options={options}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        classNamePrefix="pi-select"
        styles={{
          control: (base, state) => ({
            ...base,
            borderRadius: "0.75rem",
            minHeight: "44px",
            borderColor: touched && error ? "#f87171" : state.isFocused ? "#0d9488" : "#e2e8f0",
            boxShadow: state.isFocused ? "0 0 0 2px rgba(13,148,136,0.2)" : "none",
            "&:hover": { borderColor: "#0d9488" },
          }),
          multiValue: (base) => ({
            ...base,
            backgroundColor: "#ccfbf1",
            borderRadius: "9999px",
          }),
          multiValueLabel: (base) => ({
            ...base,
            color: "#115e59",
            fontWeight: 600,
          }),
        }}
      />
      {touched && error ? <p className="field-error">{error}</p> : null}
    </div>
  );
};

export default CustomSelect;
