import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import useNewHttp from '@/hooks/useNewHttp';
import { TOTAL_WALLET } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';

interface UserDataContextType {
  userData: any[];
  loadingWalletDetailsloading: boolean;
  walletData: { availableCredit: number } | {};
  fetchWalletDeatils: () => void;
  loadingWalletDetails: boolean;
}

const UserDataContext = createContext<UserDataContextType | undefined>(
  undefined
);

interface UserDataProviderProps {
  children: ReactNode;
}

export const UserDataProvider: React.FC<UserDataProviderProps> = ({
  children,
}) => {
  const [cookies] = useCookies(CookieNames);
  const [userData, setUserData] = useState<any[]>([]);
  const [_, loadingUserData, sendGetReq] = useNewHttp();
  const [errorWallet, loadingWalletDetails, sendGetWalletDetails] =
    useNewHttp();

  const [walletData, setWalletData] = useState({});

  async function getRes(data: any) {
    setUserData(data?.payload);
  }

  async function getWalletRes(data: any) {
    setWalletData(data?.payload || {});
  }

  const fetchWalletDeatils = () => {
    sendGetWalletDetails(
      `${TOTAL_WALLET}${cookies.accountId || cookies?.userId || ''}`,
      'GET',
      null,
      getWalletRes
    );
  };

  const fetchUserData = async () => {
    try {
      await sendGetReq?.(
        `/api/user-data/${
          cookies?.userId || cookies?.accountId || cookies?.profileId
        }`,
        'GET',
        null,
        getRes
      );
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  useEffect(() => {
    if (
      (cookies?.accountId || cookies?.userId || cookies?.profileId) &&
      userData?.length === 0
    ) {
      fetchUserData();
    }
    if (cookies?.accountId || cookies?.userId) fetchWalletDeatils();
  }, [cookies]);

  return (
    <UserDataContext.Provider
      value={{
        userData,
        loading: Boolean(loadingUserData),
        walletData,
        fetchWalletDeatils,
        loadingWalletDetails: Boolean(loadingWalletDetails),
      }}
    >
      {children}
    </UserDataContext.Provider>
  );
};

export const useUserData = (): UserDataContextType => {
  const context = useContext(UserDataContext);
  const cond = Object.values(context || {}).some((ele) => ele === undefined);
  // if (cond) {
  //   throw new Error('useUserData must be used within a UserDataProvider');
  // }
  return context;
};
