import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';
import { useCookies } from 'react-cookie';

import RepaymentSvg from '@/public/history.svg';
import RepaymentIconSelected from '@/public/history-selected.svg';
import HomeSvg from '@/public/home.svg';
import HomeIconSelected from '@/public/home-selected.svg';
import InvoiceSvg from '@/public/loans.svg';
import OfferIconSelected from '@/public/offer-selected.svg';
import OffersSvg from '@/public/offers.svg';
import InvoiceIconSelected from '@/public/selected-loans.svg';
import { CookieNames } from '@/utils/constants';

const Navbar = ({ className }: { className?: string }) => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);
  const { pathname } = router;
  const buttons = [
    {
      icon: HomeSvg,
      iconSelected: HomeIconSelected,
      name: 'Home',
      key: '/',
    },
    {
      iconSelected: InvoiceIconSelected,
      icon: InvoiceSvg,
      name: 'Loans',
      key: '/loans',
    },
    {
      iconSelected: RepaymentIconSelected,
      icon: RepaymentSvg,
      name: 'History',
      key: '/history',
    },
    {
      iconSelected: OfferIconSelected,
      icon: OffersSvg,
      name: 'Offers',
      key: '/offers',
    },
  ];

  return (
    <div className="h-fit w-full">
      <div
        className={`btm-nav !relative ${className || ''}`}
        style={{
          border: '1px solid #F4F4F4',
          boxShadow: '0px 1px 20px rgba(0, 0, 0, 0.15)',
          borderRadius: '20px 20px 0px 0px',
          height: '89px',
        }}
      >
        {buttons.map((ele, i) => {
          if (i !== 1)
            return (
              <Link href={ele.key} key={i}>
                <Image
                  src={pathname !== ele.key ? ele.icon : ele.iconSelected}
                  alt={ele.name}
                />
                <span
                  className={`${
                    pathname === ele.key
                      ? 'font-semibold text-blue-800'
                      : '!text-gray-700'
                  }`}
                >
                  {ele.name}
                </span>
              </Link>
            );
          return (
            <div
              onClick={() =>
                router.push(
                  `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?userId=${cookies?.userId}&token=${cookies?.token}&route=loans&version=${cookies?.version}`
                )
              }
              key={i}
            >
              <Image
                src={pathname !== ele.key ? ele.icon : ele.iconSelected}
                alt={ele.name}
              />
              <span
                className={`${
                  pathname === ele.key
                    ? 'font-semibold text-blue-800'
                    : '!text-gray-700'
                }`}
              >
                {ele.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Navbar;
