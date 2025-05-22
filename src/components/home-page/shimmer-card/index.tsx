export const ShimmerCard = () => (
  <div className="col-span-1 animate-pulse rounded-md border border-solid border-gray-300">
    <div className="relative h-16 bg-[#EBF7F5]">
      <div className="absolute left-4 top-7 h-[69px] w-[63px] rounded-md bg-gray-300" />
    </div>
    <div className="mt-5 flex flex-col gap-3 p-4">
      <div className="h-4 w-3/4 rounded bg-gray-300" />
      <div className="h-3 w-full rounded bg-gray-200" />
      <div className="h-3 w-1/3 rounded bg-gray-200" />
    </div>
  </div>
);
