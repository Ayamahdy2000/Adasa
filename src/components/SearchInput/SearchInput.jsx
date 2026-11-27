function SearchInput({
  value,
  onChange,
  placeholder = "ابحث في المقالات...",
  disabled = false,
}) {
  return (
    <div className="generic-input">
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete="off"
      />
      <i className="icon-search"></i>
    </div>
  );
}
export default SearchInput;
