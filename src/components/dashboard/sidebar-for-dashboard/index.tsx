import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo, useState } from 'react';

import APIDocSvg from '@/public/api-doc.svg';
import BarChart3 from '@/public/bar-chart.svg';
import DownCheveron from '@/public/cheveron-down.svg';
import Home from '@/public/dashboard-home.svg';
import Gift from '@/public/gift.svg';
import NewTabSvg from '@/public/new-tab.svg';
import Settings from '@/public/settings.svg';
import CreditCard from '@/public/vouchers.svg';
import KredmintLogo from '@/public/white-kredmint-logo.svg';

interface SubMenuItem {
  title: string;
  href: string;
  isActive?: boolean;
}

interface NavItem {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  hasSubmenu?: boolean;
  isActive?: boolean;
  submenuItems?: SubMenuItem[];
}

export function DashboardSidebar() {
  const [rotate, setRotate] = useState<boolean>(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const pathName = usePathname();

  const navigationItems: NavItem[] = useMemo(() => {
    return [
      { title: 'Dashboard', icon: Home, href: '/promocode/dashboard/' },
      // {
      //   title: 'Vouchers',
      //   icon: CreditCard,
      //   href: '/vouchers/',
      //   hasSubmenu: true,
      //   submenuItems: [
      //     { title: 'Create Voucher', href: '/vouchers/create/' },
      //     { title: 'Manage Vouchers', href: '/vouchers/manage/' },
      //     { title: 'Voucher Templates', href: '/vouchers/templates/' },
      //     { title: 'Bulk Upload', href: '/vouchers/bulk-upload/' },
      //   ],
      // },
      { title: 'Promocode', icon: BarChart3, href: '/promocode/' },
      { title: 'Order', icon: Settings, href: '/vouchers/orders/' },
      { title: 'Product', icon: Gift, href: '/vouchers/products/' },
    ].map((item) => ({
      ...item,
      isActive: pathName === item.href,
    }));
  }, [pathName]);

  const toggleExpand = (title: string, hasSubMenu: boolean) => {
    setExpandedItems((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );

    if (hasSubMenu) setRotate(true);
    else setRotate(false);
  };

  const openNewTab = () => {
    const url = 'https://docs.kredmint.in';
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <aside className="flex h-screen basis-1/6 flex-col bg-blue-100">
      <div className="p-4 xl:p-6">
        <Link href={'/'}>
          <Image src={KredmintLogo} alt="KredmintLogo" />
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6">
        <ul className="space-y-1 p-3 xl:px-4">
          {navigationItems.map((item) => (
            <li key={item.title}>
              <Link
                href={item.hasSubmenu ? '#' : item.href}
                onClick={() =>
                  item.hasSubmenu && toggleExpand(item.title, item.hasSubmenu)
                }
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition-all duration-200 ${
                  item.isActive ? 'bg-blue-c20 font-medium' : 'font-normal'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Image
                    src={item.icon}
                    alt={`${item.icon}`}
                    className="size-5"
                  />
                  <span className="text-base text-white-0">{item.title}</span>
                </div>

                {item.hasSubmenu && (
                  <Image
                    src={DownCheveron}
                    alt="DownCheveron"
                    className={`transition-transform duration-200 ${
                      rotate ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                )}
              </Link>

              {item.hasSubmenu &&
                expandedItems.includes(item.title) &&
                item.submenuItems && (
                  <ul className="ml-8 space-y-2">
                    {item.submenuItems.map((subItem) => (
                      <li key={subItem.title}>
                        <Link
                          href={subItem.href}
                          className={`w-full rounded-md px-3 py-2 text-left text-sm text-white-0 transition-all duration-200 ${
                            pathName === subItem.href
                              ? 'bg-blue-c20 font-medium'
                              : ''
                          }`}
                        >
                          {subItem.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
            </li>
          ))}
        </ul>

        <div
          className="flex cursor-pointer items-center gap-3 px-3 pt-3"
          onClick={openNewTab}
        >
          <Image src={APIDocSvg} alt="APIDocSvg" className="ml-2 size-7" />
          <h1 className="text-base font-medium text-white-0">Kredmint API's</h1>
          <Image src={NewTabSvg} alt="NewTabSvg" className="size-4" />
        </div>
      </nav>
    </aside>
  );
}
