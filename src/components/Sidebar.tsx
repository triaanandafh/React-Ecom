import {useEffect, useState} from 'react'
import { useFilter } from './FilterContext';

interface Product {
    category: string;
}

interface FetchResponse {
    products: Product[];
}

const Sidebar = () => {
    const {
        searchQuery, setSearchQuery,
        selectedCategory,
        setSelectedCategory,minPrice, setMinPrice,
        maxPrice, setMaxPrice, setKeywords,
    } = useFilter();

  const [categories, setCategories] = useState<string[]>([]);
  const [keywords, setKeywordsState] = useState<string[]>([
    "apple",
    "watch",
    "iphone",
    "ipad",
    "macbook",
  ]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products');
        const data: FetchResponse = await response.json();
        const uniqueCategories = Array.from(
            new Set(data.products.map(product => product.category)));
        console.log(uniqueCategories);
        setCategories(uniqueCategories);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setMinPrice(value ? parseFloat(value) : undefined);
  };

  const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setMaxPrice(value ? parseFloat(value) : undefined);
  }

    const handleRadioChangeCategories = (category: string) => {
      setSelectedCategory(category);
      setKeywords([]);
    };

    const handleKeywordClick = (keyword: string) => {
      setKeywords([keyword]);
      setSelectedCategory('');
    };

    const handleResetFilters = () => {
      setSearchQuery('');
      setSelectedCategory('');
      setMinPrice(undefined);
      setMaxPrice(undefined);
      setKeywords([]);
    };

  return (
    <div className="w-64 h-screen p-5">
      <h1 className="text-2xl font-bold mb-10 mt-4">React Store</h1>
      
      <section className="mb-10">
        <input type="text" placeholder="Search Products..." className="border-2 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}  />

        <div className="flex justify-center items-center mt-4">
            <input type="text" placeholder="Min" className="border-2 rounded mr-2 px-4 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" value={minPrice ?? ""} onChange={handleMinPriceChange} />
            <input type="text" placeholder="Max" className="border-2 rounded px-4 py-2 mb-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500" value={maxPrice ?? ""} onChange={handleMaxPriceChange} />
        </div>

        {/* categories section */}
        <div className="mb-5">
            <h2 className="text-xl font-semibold mb-3">Categories</h2>
        </div>

        <section>
        {categories.map((category, index) => (
            <label key={index} className="block mb-2">
                <input type="radio" name="category" id={`category-${index}`} className="mr-2 w-[16px] h-[16px]" value={category} onChange={() => handleRadioChangeCategories(category)}  checked={selectedCategory === category}/>
                {category.toUpperCase()}
            </label>
        ))}
        </section>

        {/* keyword section */}
        <div className="mb-5 mt-4">
            <h2 className="text-xl font-semibold mb-3">Keywords</h2>
            <div className="">
                {keywords.map((keyword, index) => (
                    <button key={index} className="block mb-2 px-4 py-2 w-full text-left border-rounded hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500" onClick={() => handleKeywordClick(keyword)}>
                        {keyword.toUpperCase()}
                    </button>
                ))}
            </div>
        </div>

        <button onClick={handleResetFilters} className="w-full mb-[4rem] mt-5 bg-black text-white py-2 rounded  focus:outline-none focus:ring-2">
            Reset Filters
        </button>

      </section>
    </div>
  )
}

export default Sidebar