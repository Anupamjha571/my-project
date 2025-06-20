import React, { createContext, useState, useContext, ReactNode } from 'react';

const UserContext = createContext<any>(null);

// Provider component
interface DetailsProviderProps {
  children: ReactNode;
}
export interface PassedDataInterface {
  data: any;
  setData: React.Dispatch<React.SetStateAction<any>>;
}

export const DetailsProvide = ({ children }: DetailsProviderProps) => {
  const [data, setData] = useState<any>(null);

  return (
    <UserContext.Provider value={{ data, setData }}>
      {children}
    </UserContext.Provider>
  );
};

export const details = () => {
  const context = useContext(UserContext);
  if (!context) {
    return null;
  }
  return context;
};
