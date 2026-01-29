export default function SearchBar({ onSearch, onBarcodeSearch }) {
  return (
    <div className="search">
      <input
        placeholder="Search by name"
        onChange={(e) => onSearch(e.target.value)}
      />
      <input
        placeholder="Search by barcode"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onBarcodeSearch(e.target.value)
          }
        }}
      />
    </div>
  )
}
