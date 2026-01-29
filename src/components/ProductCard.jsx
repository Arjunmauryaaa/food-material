import { Link } from "react-router-dom"

export default function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.image_front_small_url} alt="" />
      <h3>{product.product_name}</h3>
      <p>{product.categories}</p>
      <p>Nutrition: {product.nutrition_grades}</p>

      <Link to={`/product/${product.code}`}>View Details</Link>
    </div>
  )
}
