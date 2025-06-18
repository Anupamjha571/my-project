import type { FC } from 'react';
import React, { useEffect, useRef, useState } from 'react';

interface RedeemCardProps {
  data: string[] | undefined;
  title?: string;
}

const RedeemCard: FC<RedeemCardProps> = ({ data, title }: RedeemCardProps) => {
  const stepRef = useRef([]);
  const [margin, setMargin] = useState({
    marginTop: 0,
    marginBottom: 0,
  });
  useEffect(() => {
    if (stepRef.current?.length === 0) return;
    setMargin({
      marginTop: stepRef.current[0].offsetHeight / 2,
      marginBottom: stepRef.current[data.length - 1].offsetHeight / 2,
    });
  }, [stepRef.current]);

  return (
    <>
      {data?.length ? (
        <div
          className="mt-3 rounded-xl bg-white-0 p-3"
          // style={{ boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.15)' }}
        >
          <h1 className="mb-3 text-xs font-semibold text-black-100">
            {title || 'How to redeem'}
          </h1>

          <div className="relative flex h-full flex-col gap-4">
            {data?.map((ele: string, i: number) => (
              <div
                key={i}
                className=" flex gap-3"
                ref={(ele) => (stepRef.current[i] = ele)}
              >
                <h1 className="relative z-20 flex size-5 items-center justify-center rounded-[50px] border border-solid border-blue-900 bg-white-0 p-2 text-xxs font-medium text-blue-900">
                  {i + 1}
                </h1>
                <h3 className="text-xxs font-normal text-gray-700">{ele}</h3>
              </div>
            ))}
            <div
              className={`
            absolute left-2.5 top-0 z-10 border-l border-dashed border-blue-900`}
              style={{
                height: `calc(100% - ${
                  margin.marginBottom + margin.marginTop
                }px)`,
                marginTop: margin?.marginTop,
                marginBottom: margin?.marginBottom,
              }}
            />
          </div>
        </div>
      ) : (
        ''
      )}
    </>
  );
};

export default RedeemCard;
