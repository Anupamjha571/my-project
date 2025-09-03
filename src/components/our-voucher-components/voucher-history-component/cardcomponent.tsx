const Card = ({ data }) => {
  return (
    <div className="h-64 w-full rounded-2xl bg-white-0 p-5 text-center">
      <h1 className="text-center">₹1500</h1>
      <h6 className="text-center">2 voucher</h6>
      <hr></hr>

      <div className="mb-4 grid grid-cols-1">
        {data?.map((ele, i) => (
          <div key={i} className="mt-3 flex items-center justify-between">
            <h6>{ele.heading}</h6>
            <h6>{ele.value}</h6>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
