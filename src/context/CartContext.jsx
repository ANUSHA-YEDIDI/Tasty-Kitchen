import {createContext} from 'react'

const CartContext = createContext({
  cartList: [],
  addCartItem: () => {},
  incrementCartItem: () => {},
  decrementCartItem: () => {},
  removeCartItem: () => {},
  clearCart: () => {},
})

export default CartContext
