const FormShimmer = () => {
  const shimmerClass = 'animate-pulse bg-gray-200 rounded-md';

  return (
    <div className="mx-auto max-w-4xl space-y-6 py-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {[...Array(4)].map((_, i) => (
          <div key={i} className={`${shimmerClass} h-12 w-full`} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {[...Array(2)].map((_, i) => (
          <div key={i} className={`${shimmerClass} h-12 w-full`} />
        ))}
      </div>
    </div>
  );
};

export default FormShimmer;
