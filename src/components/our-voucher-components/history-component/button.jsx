import Historycard from "./historycard";

const Voucher = () => {
  return (
    <div className="bg-white-0 rounded-tl-2xl rounded-tr-2xl p-5">
      <h4>Your Voucher history</h4>
      <div className=" flex flex-col-3 gap-3 mt-3 ">
        <button className="shadow pt-2 pb-2 pl-4 pr-4 rounded-full whitespace-nowrap">
          All
        </button>
        <button className="shadow pt-2 pb-2 pl-4 pr-4 rounded-full whitespace-nowrap">
          Active
        </button>
        <button className="shadow pt-2 pb-2 pl-4 pr-4 rounded-full whitespace-nowrap">
          Expired
        </button>
      </div>

      <div className="mt-9 ">
        <Historycard />
      </div>
    </div>
  );
};

export default Voucher;
