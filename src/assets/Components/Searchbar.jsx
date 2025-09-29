import { FiSearch, FiBell } from 'react-icons/fi';

export default function Searchbar() {
  return (
    <div className="mb-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
      
      {/* Search Input */}
      <div className="relative w-full sm:max-w-md">
        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
          <FiSearch />
        </span>
        <input
          type="text"
          placeholder="Search"
          className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
        />
      </div>

      {/* Notification & Avatar */}
      <div className="flex justify-end items-center gap-4">
        <button className="w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-700 transition text-white flex items-center justify-center shadow-md">
          <FiBell />
        </button>
        <img
          src="https://i.pravatar.cc/40?img=3"
          alt="User Avatar"
          className="w-10 h-10 rounded-full object-cover border-2 border-gray-300"
        />
      </div>
    </div>
  );
}