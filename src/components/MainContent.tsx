import React, { useEffect, useState } from 'react'
import { useFilter } from './FilterContext';
import { Tally1, Tally3 } from 'lucide-react';
import axios from 'axios'; // <-- Tambahkan baris ini!
import BookCard from './BookCard';



const MainContent = () => {
  const { searchQuery, selectedCategory, minPrice, maxPrice, keywords } = useFilter();

  const [products, setProducts] = useState<any[]>([]);
  const [filter, setFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const itemsPerPage = 12;

  useEffect(() => {
    let url = `https://dummyjson.com/products?limit=${itemsPerPage}&skip=${(currentPage - 1) * itemsPerPage}`;
    if (keywords || searchQuery) {
    const activeSearch = keywords || searchQuery;
    url = `https://dummyjson.com/products/search?q=${activeSearch}`;
  } else if (selectedCategory) {
    url = `https://dummyjson.com/products/category/${selectedCategory}`;
  }

    axios.get(url).then(response => {
        setProducts(response.data.products)
        console.log(response.data.products)
    }).catch(error => {
        console.log('error fetching the data')
    })
  }, [keywords, currentPage, selectedCategory, searchQuery]);

  const getFilteredProducts = () => {
    let filteredProducts = products;

    if (selectedCategory) {
        filteredProducts = filteredProducts.filter(
            (products) => products.category === selectedCategory
        );
    // console.log(filteredProducts);
    }

    if (minPrice !== undefined){
        filteredProducts = filteredProducts.filter(product => product.price >= minPrice)
    }

    if(maxPrice !== undefined){
        filteredProducts = filteredProducts.filter(product => product.price <= maxPrice)
    }

    

    switch(filter) {
        case "expensive":
            return filteredProducts.sort((a, b) => b.price - a.price)
        case "cheap":
            return filteredProducts.sort((a, b) => a.price - b.price)
        case "popular":
            return filteredProducts.sort((a, b) => b.rating - a.rating)
        default:
            return filteredProducts;
    }
  }

  const filteredProducts = getFilteredProducts();
//   console.log(filteredProducts)
const totalProducts = 100;
const totalPages = Math.ceil(totalProducts / itemsPerPage)
const handlePageChange = (page:number) => {
    if (page > 0 && page <= totalPages) {
        setCurrentPage(page)
    }
}

const getPaginationButtons = () => {
    const buttons: number[] = []
    let startPage = Math.max(1, currentPage - 2)
    let endPage = Math.min(totalPages, currentPage +2)
    if(currentPage - 2 < 1){
        endPage = Math.min(totalPages, endPage + (2 - currentPage - 1));
    }

    if(currentPage - 2 > totalPages){
        startPage = Math.min(1, startPage - (2 - totalPages - currentPage));
    }

    for (let page = startPage; page <= endPage; page++){
        buttons.push(page);
    }
    return buttons;
}

  return (
  <section className="w-full rounded bg-white p-5">
    <div className="mb-5">
        <div className="flex flex-col sm:flex-row justify-between items-center">
            <div className="relative mb-5 mt-5">
                <button className="border rounded-full focus:ring-2 items-center px-4 py-2 flex" onClick={() => setDropdownOpen(!dropdownOpen)}>
                    <Tally3 className="w-5 h-5 mr-2" />

                    {filter === 'all' ? 'Filter' : filter.charAt(0).toLowerCase() + filter.slice(1)}
                </button>


                {dropdownOpen && (
                    <div className="absolute mt-2 w-full bg-white border-gray-300 rounded sm:w-40 shadow-lg z-10">
                        <button className="block w-full text-left px-4 py-2 hover:bg-gray-200" onClick={() => {setFilter('cheap'); setDropdownOpen(false);}}>
                            Cheap
                        </button>
                        <button className="block w-full text-left px-4 py-2 hover:bg-gray-200" onClick={() => {setFilter('expensive'); setDropdownOpen(false);}}>
                            Expensive
                        </button>
                        <button className="block w-full text-left px-4 py-2 hover:bg-gray-200" onClick={() => {setFilter('newest'); setDropdownOpen(false);}}>
                            Popular
                        </button>
                    </div>
                )}
            </div>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-3 xs:grid-cols-2 gap-4">
            {/* bookcard */}
            {filteredProducts.map(product => (
                <BookCard key={product.id} id={product.id} title={product.title} image={product.thumbnail} price={product.price} />
            ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center mt-5">
            <button onClick={() => handlePageChange(currentPage-1)} className='border px-4 py-2 mx-2 rounded-full' disabled={currentPage==1}>
                Previous
            </button>

            <div className="flex flex-wrap justify-center">
                {getPaginationButtons().map((page) => (
                    <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`border px-4 py-2 mx-1 rounded-full ${
                    page == currentPage ? "bg-black text-white" : ""}`}>
                        {page}
                    </button>
                ))}
            </div>

            <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage == totalPages} className='border px-4 py-2 mx-2 rounded-full'>
                Next
            </button>
        </div>
    </div>
  </section>
  )
}

export default MainContent