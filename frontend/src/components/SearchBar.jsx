import { useState } from 'react';
import { Search, ArrowUpDown } from 'lucide-react';

const SearchBar = ({ 
  placeholder = 'Search users...', 
  onSearch, 
  onSort, 
  sortOrder = 'asc' 
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch?.(value);
  };

  const handleSort = () => {
    const newOrder = sortOrder === 'asc' ? 'desc' : 'asc';
    onSort?.(newOrder);
  };

  return (
    <div className="flex items-center space-x-4">
      <div className="relative flex-1 max-w-md">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearch}
          placeholder={placeholder}
          className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ayur-green focus:border-ayur-green bg-white"
        />
      </div>
      
      <button
        onClick={handleSort}
        className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
      >
        <ArrowUpDown className="h-4 w-4" />
        <span>Sort {sortOrder === 'asc' ? 'A-Z' : 'Z-A'}</span>
      </button>
    </div>
  );
};

export default SearchBar;
