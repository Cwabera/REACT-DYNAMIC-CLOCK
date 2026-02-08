const SearchBar = ({ setSearchTerm }) => {
  return (
    <input
      className="search"
      placeholder="Search Projects"
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  );
};

export default SearchBar;
