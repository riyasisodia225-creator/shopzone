import { useState, useEffect, useContext } from 'react'
import { useParams } from 'react-router-dom'
import { CartContext } from '../context/CartContext.jsx'

function ProductView() {
  let params = useParams()
  let cart = useContext(CartContext)

  let [product, setProduct] = useState(null)
  let [loading, setLoading] = useState(true)
  let [added, setAdded] = useState(false)

  useEffect(function () {
    setLoading(true)
    setAdded(false)
    fetch('https://dummyjson.com/products/' + params.id)
      .then(function (res) {
        return res.json()
      })
      .then(function (data) {
        setProduct(data)
        setLoading(false)
      })
      .catch(function (err) {
        console.log('product fetch fail: ' + err)
        setLoading(false)
      })
  }, [params.id])

  function handleAddToCart() {
    cart.addToCart(product)
    setAdded(true)
    setTimeout(function () {
      setAdded(false)
    }, 1500)
  }

  if (loading) {
    return <p className="status-text">Loading product...</p>
  }

  if (!product) {
    return <p className="status-text">Product not found.</p>
  }

  return (
    <div className="product-view">
      <img src={product.thumbnail} alt={product.title} />
      <div className="product-info">
        <h2>{product.title}</h2>
        <p className="price">${product.price}</p>
        <p className="description">{product.description}</p>
        <button onClick={handleAddToCart} className="cta-btn">
          {added ? 'Added!' : 'Add to Cart'}
        </button>
      </div>
    </div>
  )
}

export default ProductView
