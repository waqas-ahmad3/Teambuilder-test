const SortMenu = ({ order, setOrder }) => {
    const handleChange = (e) => {
        const value = e.target.value;
        setOrder(value);
    };

    return (
        <div className="relative inline-block lg:mx-54">
            <label htmlFor="sort-select" className="text-secondary font-medium mr-3">
                Sort by Price:
            </label>
            <select
                id="sort-select"
                value={order}
                onChange={handleChange}
                className="appearance-none bg-white border border-gray-300 rounded px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
                <option value="">Sort by</option>
                <option value="asc">Low to High</option>
                <option value="desc">High to Low</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 text-gray-500">▼</div>
        </div>
    );
};

export default SortMenu;