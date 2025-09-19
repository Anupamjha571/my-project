import type { StatusProp } from '@/utils/interfaceConstants';

function getStatus(code: string) {
  let color = '';

  switch (code) {
    case 'COMPLETED':
      color = 'bg-green-10';
      break;
    case 'FAILED':
      color = 'bg-red-100';
      break;
    default:
      color = 'bg-yellow-500';
  }
  return color;
}

const Card = ({ status }: { status: StatusProp }) => {
  return (
    <div className="size-full rounded-2xl bg-white-0 p-5 text-center">
      <h1 className="text-center">₹ {status?.price}</h1>
      <h6 className="text-center"> {status?.quantity} voucher</h6>
      <hr></hr>

      <div className="mb-4 grid grid-cols-1">
        <div className="mt-3 flex items-center justify-between">
          <h6>Status</h6>
          <div
            className={`rounded-full px-2 py-1 text-xs text-white-0 ${getStatus(
              status?.status
            )}`}
          >
            {status?.status}
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <h6>Amount Paid</h6>
          <h6> ₹{status?.totalPrice}</h6>
        </div>
      </div>
    </div>
  );
};

export default Card;
