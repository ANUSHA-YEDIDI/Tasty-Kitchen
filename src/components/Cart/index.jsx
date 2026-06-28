import {useContext, useState} from 'react'
import CartContext from '../../context/CartContext'
import ThemeContext from '../../context/ThemeContext'

import Header from '../Header'
import Footer from '../Footer'
import CartEmpty from '../CartEmpty'
import PaymentSuccessView from '../PaymentSuccessView'

import './index.css'

const Cart = () => {
  const {isDarkMode} = useContext(ThemeContext)

  const {cartList, incrementCartItem, decrementCartItem, clearCart} =
    useContext(CartContext)

  const [orderPlaced, setOrderPlaced] = useState(false)

  const totalPrice = cartList.reduce(
    (sum, eachItem) => sum + eachItem.cost * eachItem.quantity,
    0,
  )

  const onClickPlaceOrder = () => {
    clearCart()
    setOrderPlaced(true)
  }

  if (orderPlaced) {
    return (
      <div className={isDarkMode ? 'dark-theme' : 'light-theme'}>
        <Header />
        <PaymentSuccessView />
        <Footer />
      </div>
    )
  }

  if (cartList.length === 0) {
    return (
      <div className={isDarkMode ? 'dark-theme' : 'light-theme'}>
        <Header />
        <CartEmpty />
        <Footer />
      </div>
    )
  }

  return (
    <div className={isDarkMode ? 'dark-theme' : 'light-theme'}>
      <Header />

      <div className="cart-container">
        <div className="cart-header">
          <p>Item</p>
          <p>Quantity</p>
          <p>Price</p>
        </div>

        <ul className="cart-list">
          {cartList.map(eachItem => (
            <li key={eachItem.id} className="cart-item" testid="cartItem">
              <div className="item-details">
                <img
                  src={eachItem.image_url}
                  alt={eachItem.name}
                  className="cart-image"
                />

                <h3>{eachItem.name}</h3>
              </div>

              <div className="quantity-container">
                <button
                  type="button"
                  testid="decrement-quantity"
                  className="quantity-btn"
                  onClick={() => decrementCartItem(eachItem.id)}
                >
                  -
                </button>

                <p testid="item-quantity" className="quantity">
                  {eachItem.quantity}
                </p>

                <button
                  type="button"
                  testid="increment-quantity"
                  className="quantity-btn"
                  onClick={() => incrementCartItem(eachItem.id)}
                >
                  +
                </button>
              </div>

              <p className="price">
                ₹ {(eachItem.cost * eachItem.quantity).toFixed(2)}
              </p>
            </li>
          ))}
        </ul>

        <hr className="cart-divider" />

        <div className="order-total-container">
          <div>
            <h2 className="order-total-heading">Order Total:</h2>
            <p className="items-count">{cartList.length} Items in cart</p>
          </div>

          <div className="price-section">
            <h2 className="total-price" testid="total-price">
              ₹ {totalPrice.toFixed(2)}
            </h2>

            <button
              type="button"
              className="place-order-btn"
              onClick={onClickPlaceOrder}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Cart
