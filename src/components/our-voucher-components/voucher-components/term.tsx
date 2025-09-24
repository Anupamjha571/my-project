import type { TermProps } from '@/utils/interfaceConstants';

const Term: React.FC<TermProps> = ({ heading, data }) => {
  return (
    <>
      <div className="mt-0.5">
        <h4 className="font-bold text-gray-800">{heading}</h4>

        <div className="mt-2 rounded-[11px] border border-gray-50 bg-white-0 shadow-sm ">
          <ol className=" mt-2 list-decimal space-y-1 p-4 pl-8 text-xs text-gray-600">
            {data?.points?.map((ele, i: number) => (
              <li className="align-middle" key={i}>
                {ele}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
};

export default Term;
