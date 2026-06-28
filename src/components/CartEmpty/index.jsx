import {Link} from 'react-router-dom'
import './index.css'

const CartEmpty = () => (
  <div className="empty-cart-container">
    <img
      src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
      alt="empty cart"
      className="empty-cart-image"
    />

    <h1 className="empty-cart-heading">No Order Yet!</h1>

    <p className="empty-cart-description">
      Your cart is empty. Add something from the menu.
    </p>

    <Link to="/">
      <button type="button" className="order-btn">
        Order Now
      </button>
    </Link>
  </div>
)

export default CartEmpty
