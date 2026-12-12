const PageLoader = ({ label = "Loading..." }) => {
  return (
    <div className="flex min-h-[240px] flex-col items-center justify-center gap-3">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600" />
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  );
};

export default PageLoader;
