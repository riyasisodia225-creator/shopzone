import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Shop() {
  let [products, setProducts] = useState([])
  let [loading, setLoading] = useState(true)

  useEffect(function () {
    fetch('https://dummyjson.com/products')
      .then(function (res) {
        return res.json()
      })
      .then(function (data) {
        setProducts(data.products)
        setLoading(false)
      })
      .catch(function (err) {
        console.log('products fetch fail hua: ' + err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <p className="status-text">Loading products...</p>
  }

  return (
    <div>
      <h2 className="section-title">All Products</h2>
      <div className="product-grid">
        {products.map(function (item) {
          return (
            <Link to={'/product/' + item.id} className="product-card" key={item.id}>
              <img src={item.thumbnail} alt={item.title} />
              <h3>{item.title}</h3>
              <p className="price">${item.price}</p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default Shop
