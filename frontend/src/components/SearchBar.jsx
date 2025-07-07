import React from 'react';

const SearchBar = ({ onSearch }) => {
    const [searchTerm, setSearchTerm] = React.useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // 打印搜索关键词，确认是否正确获取
        console.log('搜索关键词:', searchTerm); 
        onSearch(searchTerm);
    };

    return (
        <form onSubmit={handleSubmit} className="mb-8 flex">
            <input
                type="text"
                placeholder="搜索活动名称、类型、地点..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-grow p-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-r-lg hover:bg-blue-700 focus:outline-none focus:ring-blue-500 focus:ring-offset-2"
            >
                搜索
            </button>
        </form>
    );
};

export default SearchBar;
