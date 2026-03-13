const SkeletonCard = () => {
  return (
    <div className="flex flex-col gap-3 rounded-xl overflow-hidden animate-pulse">
      <div className="w-full aspect-[2/3] bg-slate-200 rounded-xl"></div>
      <div className="px-1 space-y-2">
        <div className="h-5 bg-slate-200 rounded-md w-3/4"></div>
        <div className="h-3 bg-slate-200 rounded-md w-1/2"></div>
        <div className="h-4 bg-slate-200 rounded-md w-1/3 mt-2"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
