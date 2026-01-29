import { useState } from "react"
import { searchProducts } from "../api/openFoodApi"
import ProductCard from "../components/ProductCard"
import SearchBar from "../components/SearchBar"

export default function Home() {
  const [products, setProducts] = useState([])

  const handleSearch = async (text) => {
    if (!text) return
    const data = await searchProducts(text)
    setProducts(data.products || [])
  }

  const handleBarcodeSearch = (barcode) => {
    window.location.href = `/product/${barcode}`
  }

  return (
    <div>
      <h1>Food Product Explorer</h1>

      <SearchBar
        onSearch={handleSearch}
        onBarcodeSearch={handleBarcodeSearch}
      />

      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.code} product={p} />
        ))}
      </div>
    </div>
  )
}
