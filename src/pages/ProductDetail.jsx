import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import { getProductByBarcode } from "../api/openFoodApi"

export default function ProductDetail() {
  const { barcode } = useParams()
  const [product, setProduct] = useState(null)

  useEffect(() => {
    getProductByBarcode(barcode).then((data) => {
      setProduct(data.product)
    })
  }, [barcode])

  if (!product) return <p>Loading...</p>

  return (
    <div>
      <h2>{product.product_name}</h2>
      <img src={product.image_front_url} width="200" />
      <p>Ingredients: {product.ingredients_text}</p>
      <p>Energy: {product.nutriments.energy} kcal</p>
      <p>Fat: {product.nutriments.fat}</p>
      <p>Proteins: {product.nutriments.proteins}</p>
    </div>
  )
}
