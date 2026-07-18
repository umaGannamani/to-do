function SearchFilter({search, setSearch, filter, setFilter}) {
    return (
        <div>
            <input 
            type="text"
            placeholder="Search Todo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            />
            <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            >
                <option value="all">All Todos</option>
                <option value="completed">Completed Todos</option>
                <option value="pending">Pending Todos</option>
            </select>
        </div>
    )

}
export default SearchFilter;