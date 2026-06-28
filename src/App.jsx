import {useState, useEffect} from 'react'
import {Routes, Route} from 'react-router-dom'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Cart from './components/Cart'
import RestaurantDetails from './components/RestaurantDetails'
import ProtectedRoute from './components/ProtectedRoute'
import NotFound from './components/NotFound'

import CartContext from './context/CartContext'

const App = () => {
  const [cartList, setCartList] = useState(() => {
    const data = localStorage.getItem('cartData')
    return data ? JSON.parse(data) : []
  })

  useEffect(() => {
    localStorage.setItem('cartData', JSON.stringify(cartList))
  }, [cartList])

  const addCartItem = foodItem => {
    const item = cartList.find(each => each.id === foodItem.id)

    if (item) {
      setCartList(
        cartList.map(each =>
          each.id === foodItem.id
            ? {...each, quantity: each.quantity + 1}
            : each,
        ),
      )
    } else {
      setCartList([
        ...cartList,
        {
          ...foodItem,
          quantity: 1,
        },
      ])
    }
  }

  const incrementCartItem = id => {
    setCartList(
      cartList.map(each =>
        each.id === id ? {...each, quantity: each.quantity + 1} : each,
      ),
    )
  }

  const decrementCartItem = id => {
    const updated = cartList
      .map(each =>
        each.id === id ? {...each, quantity: each.quantity - 1} : each,
      )
      .filter(each => each.quantity > 0)

    setCartList(updated)
  }

  const removeCartItem = id => {
    setCartList(cartList.filter(each => each.id !== id))
  }

  const clearCart = () => {
    setCartList([])
  }

  return (
    <CartContext.Provider
      value={{
        cartList,
        addCartItem,
        incrementCartItem,
        decrementCartItem,
        removeCartItem,
        clearCart,
      }}
    >
      <Routes>
        <Route path="/login" element={<LoginForm />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/restaurant/:id"
          element={
            <ProtectedRoute>
              <RestaurantDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </CartContext.Provider>
  )
}

export default App
