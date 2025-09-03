import React, { useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom';

const SearchBar = () => {
    const [query, setQuery] = useState("");
    const [searchedFoods, setSearchedFoods] = useState([])
    const [isSearching, setIsSearching] = useState(false)

    const navigate = useNavigate();

    const handleSearch = async (e) => {
        e.preventDefault();
        if (query.length === 0) {
            return;
        }
        navigate(`/search/${query}`)
    }

    return (
        <div className='h-max w-full py-4 bg-[#211f1f]'>
            <form className='w-full h-10 flex justify-center px-5' onSubmit={handleSearch}>
                <input
                    type='search'
                    pattern="[A-Za-z]+" 
                    title="Letters only"
                    placeholder='text food name...'
                    className='w-full sm:w-[60%] h-full outline-0 border-1 border-r-0 border-gray-200 py-1 pl-6 pr-3 text-md rounded-l-3xl'
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <button
                    type='submit'
                    className='h-full p-3 rounded-r-2xl bg-amber-400 text-xl text-white border-1 border-l-0 border-gray-200 cursor-pointer'>
                    <FaSearch />
                </button>
            </form>
        </div>
    )
}

export default SearchBar
