const variants = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-700 focus:ring-brand-500/30 disabled:bg-brand-600/60",
  secondary:
    "bg-white text-slateink-800 border border-slate-200 hover:bg-slate-50 focus:ring-slate-300/40",
  danger:
    "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500/30 disabled:bg-red-600/60",
};

const CommonButton = ({
  children,
  type = "button",
  variant = "primary",
  className = "",
  loading = false,
  disabled = false,
  onClick,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-2 disabled:cursor-not-allowed ${variants[variant] || variants.primary} ${className}`}
    >
      {loading ? "Please wait..." : children}
    </button>
  );
};

export default CommonButton;
