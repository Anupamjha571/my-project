export const ShimmerCard = () => (
  <div
    className="animate-pulse rounded-[11px] bg-white-0 p-5"
    style={{
      boxShadow: '0px 2px 5.2px 0px rgba(198, 198, 198, 0.25)',
    }}
  >
    <div className="flex items-center justify-between">
      <div className="h-[40px] w-[43px] rounded-md bg-gray-200" />
      <div className="h-5 w-16 rounded-full bg-gray-200" />
    </div>

    <div className="space-y-2 pt-6">
      <div className="h-4 w-32 rounded bg-gray-200" />
      <div className="h-3 w-24 rounded bg-gray-200" />
    </div>

    <div className="flex items-center gap-2 pt-6">
      <div className="h-4 w-16 rounded bg-gray-200" />
      <div className="size-4 rounded-full bg-gray-200" />
    </div>
  </div>
);
