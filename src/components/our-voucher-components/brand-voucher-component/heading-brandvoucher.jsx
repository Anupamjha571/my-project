import Image from "next/image";

const Heading = ({ heading }) => {
  return (
    <div className="flex items-center">
      <Image
        src="/left-arrow.svg"
        alt="left arrow"
        width={34}
        height={34}
        className="pr-4"
      />
      <h4 className="flex text-[#3B3E43] text-[14px]">{heading}</h4>
    </div>
  );
};

export default Heading;
