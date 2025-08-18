import React, { createContext, useState, useContext, ReactNode } from 'react';

type CategoryContextType = {
  activeCategory: string;
  setActiveCategory: React.Dispatch<React.SetStateAction<string>>;
};

const CategoryContext = createContext<CategoryContextType | undefined>(undefined);

export const useCategory = (): CategoryContextType => {
  const context = useContext(CategoryContext);
  if (!context) {
    throw new Error('useCategory must be used within a CategoryProvider');
  }
  return context;
};

type CategoryProviderProps = {
  children: ReactNode;
};

export const CategoryProvider: React.FC<CategoryProviderProps> = ({ children }) => {
  const [activeCategory, setActiveCategory] = useState<string>('nuts');

  const value: CategoryContextType = {
    activeCategory,
    setActiveCategory,
  };

  return (
    <CategoryContext.Provider value={value}>
      {children}
    </CategoryContext.Provider>
  );
};