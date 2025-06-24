import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import useNewHttp from '@/hooks/useNewHttp';
import { CookieNames } from '@/utils/constants';

interface UserDataContextType {
  userData: any[];
  loading: boolean;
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
  const [_, loading, sendGetReq] = useNewHttp();

  async function getRes(data: any) {
    setUserData(data?.payload);
  }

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
    console.log({ COming: 'Cjbhhjk' });

    if (
      (cookies?.accountId || cookies?.userId || cookies?.profileId) &&
      userData?.length === 0
    ) {
      fetchUserData();
    }
  }, [cookies]);

  return (
    <UserDataContext.Provider value={{ userData, loading }}>
      {children}
    </UserDataContext.Provider>
  );
};

export const useUserData = (): UserDataContextType => {
  const context = useContext(UserDataContext);
  const cond = Object.values(context || {}).some(
    (ele) => ele === null || ele === undefined
  );
  if (cond) {
    throw new Error('useUserData must be used within a UserDataProvider');
  }
  return context;
};
