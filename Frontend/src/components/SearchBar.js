function SearchBar({
    value,
    onChange,
    placeholder = "Search..."
}) {
    return (
        <div className="search-bar">

            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={onChange}
            />

        </div>
    );
}

export default SearchBar;