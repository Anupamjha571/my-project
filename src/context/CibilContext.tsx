import type { Dispatch, ReactNode, SetStateAction } from 'react';
import { createContext, useContext, useEffect, useState } from 'react';

export interface CibilData {
  scores: [];
  reportId?: string;
  name?: string;
  pan?: string;
  dob?: string;
  [key: string]: any;
}

interface CibilContextType {
  cibilData: CibilData | null;
  setCibilData: (data: CibilData) => void;
  clearCibilData: () => void;
  cibilDataLoading: boolean;
  setCibilDataLoading: Dispatch<SetStateAction<boolean>>;
}

const CibilContext = createContext<CibilContextType | undefined>(undefined);

export const CibilProvider = ({ children }: { children: ReactNode }) => {
  const [cibilData, setCibilDataState] = useState<CibilData | null>(null);
  const [cibilDataLoading, setCibilDataLoading] = useState(false);

  useEffect(() => {
    if (typeof window !== undefined) {
      const stored = localStorage.getItem('cibilData');
      if (stored) {
        setCibilDataState(JSON.parse(stored));
      }
    }
  }, []);

  const setCibilData = (data: CibilData) => {
    setCibilDataState(data);
    if (typeof window !== undefined) {
      localStorage.setItem('cibilData', JSON.stringify(data));
    }
  };

  const clearCibilData = () => {
    setCibilDataState(null);
    if (typeof window !== undefined) {
      localStorage.removeItem('cibilData');
    }
  };

  return (
    <CibilContext.Provider
      value={{
        cibilData,
        setCibilData,
        clearCibilData,
        cibilDataLoading,
        setCibilDataLoading,
      }}
    >
      {children}
    </CibilContext.Provider>
  );
};

export const useCibil = (): CibilContextType | null => {
  const context = useContext(CibilContext);
  if (!context) {
    return null;
  }
  return context;
};
