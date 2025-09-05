const Card = ({ statuscard }: { statuscard: any[] }) => {
  return (
    <div className="size-full rounded-2xl bg-white-0 p-5 text-center">
      <h1 className="text-center">₹ {statuscard?.price}</h1>
      <h6 className="text-center"> {statuscard?.quantity} voucher</h6>
      <hr></hr>

      <div className="mb-4 grid grid-cols-1">
        <div className="mt-3 flex items-center justify-between">
          <h6>Status</h6>
          <div
            className={`rounded-full px-2 py-1 text-xs text-white-0 ${
              statuscard?.status === 'COMPLETED'
                ? 'bg-green-10'
                : statuscard?.status === 'FAILED'
                ? 'bg-red-100'
                : 'bg-yellow-500'
            }`}
          >
            {statuscard?.status}
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <h6>Amount Paid</h6>
          <h6> ₹{statuscard?.totalPrice}</h6>
        </div>
      </div>
    </div>
  );
};

export default Card;
