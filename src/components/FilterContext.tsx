import React, { createContext, useContext, useState, ReactNode } from 'react';

interface FilterContextType {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  keywords: string[];
  minPrice: number | undefined;
  maxPrice: number | undefined;
  setKeywords: (keywords: string[]) => void;
  setMinPrice: (price: number | undefined) => void;
  setMaxPrice: (price: number | undefined) => void;
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export const FilterProvider : React.FC<{children: ReactNode}> =({children}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
    const [minPrice, setMinPrice] = useState<number | undefined>(undefined);
    const [maxPrice, setMaxPrice] = useState<number | undefined>(undefined);
  const [keywords, setKeywords] = useState<string>('');

  return (
    <FilterContext.Provider value={{searchQuery, setSearchQuery, selectedCategory, setSelectedCategory, keywords, setKeywords, minPrice, setMinPrice, maxPrice, setMaxPrice}}>
      {children}
    </FilterContext.Provider>
  );
};

export const useFilter = () => {
  const context = useContext(FilterContext);
    if (!context) {
      throw new Error('useFilter must be used within a FilterProvider');
    }
    return context;
};