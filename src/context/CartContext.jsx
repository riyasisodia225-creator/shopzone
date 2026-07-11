import { createContext, useState, useEffect } from 'react'

export const CartContext = createContext()

export function CartProvider(props) {
  let [cartItems, setCartItems] = useState(function () {
    // page refresh hone par bhi cart data localStorage se wapas mil jaye
    let saved = localStorage.getItem('shopzone_cart')
    if (saved) {
      return JSON.parse(saved)
    } else {
      return []
    }
  })

  useEffect(function () {
    localStorage.setItem('shopzone_cart', JSON.stringify(cartItems))
  }, [cartItems])

  function addToCart(product) {
    let found = false
    let updated = []

    for (let i = 0; i < cartItems.length; i++) {
      let item = cartItems[i]
      if (item.id === product.id) {
        found = true
        updated.push({ ...item, quantity: item.quantity + 1 })
      } else {
        updated.push(item)
      }
    }

    if (found === false) {
      updated.push({
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        quantity: 1
      })
    }

    setCartItems(updated)
  }

  function removeFromCart(id) {
    let updated = cartItems.filter(function (item) {
      return item.id !== id
    })
    setCartItems(updated)
  }

  function increaseQty(id) {
    let updated = cartItems.map(function (item) {
      if (item.id === id) {
        return { ...item, quantity: item.quantity + 1 }
      }
      return item
    })
    setCartItems(updated)
  }

  function decreaseQty(id) {
    let updated = []
    for (let i = 0; i < cartItems.length; i++) {
      let item = cartItems[i]
      if (item.id === id) {
        if (item.quantity > 1) {
          updated.push({ ...item, quantity: item.quantity - 1 })
        }
        // agar quantity 1 hai to item hata do array se
      } else {
        updated.push(item)
      }
    }
    setCartItems(updated)
  }

  function getTotalCount() {
    let total = 0
    for (let i = 0; i < cartItems.length; i++) {
      total = total + cartItems[i].quantity
    }
    return total
  }

  function getTotalPrice() {
    let total = 0
    for (let i = 0; i < cartItems.length; i++) {
      total = total + (cartItems[i].price * cartItems[i].quantity)
    }
    return total.toFixed(2)
  }

  let value = {
    cartItems: cartItems,
    addToCart: addToCart,
    removeFromCart: removeFromCart,
    increaseQty: increaseQty,
    decreaseQty: decreaseQty,
    getTotalCount: getTotalCount,
    getTotalPrice: getTotalPrice
  }

  return (
    <CartContext.Provider value={value}>
      {props.children}
    </CartContext.Provider>
  )
}
