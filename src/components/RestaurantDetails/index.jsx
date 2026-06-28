import {useEffect, useState, useContext} from 'react'
import {useParams} from 'react-router-dom'
import Cookies from 'js-cookie'
import {Oval} from 'react-loader-spinner'

import Header from '../Header'
import CartContext from '../../context/CartContext'
import './index.css'
import ThemeContext from '../../context/ThemeContext'

const RestaurantDetails = () => {
  const {isDarkMode} = useContext(ThemeContext)
  const {id} = useParams()

  const [restaurant, setRestaurant] = useState(null)
  const [loading, setLoading] = useState(true)

  const {cartList, addCartItem, incrementCartItem, decrementCartItem} =
    useContext(CartContext)

  useEffect(() => {
    getRestaurantDetails()
  }, [])

  const getRestaurantDetails = async () => {
    const jwtToken = Cookies.get('jwt_token')

    const url = `https://apis.ccbp.in/restaurants-list/${id}`

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok) {
      setRestaurant(data)
    }

    setLoading(false)
  }

  if (loading) {
    return (
      <div testid="restaurant-details-loader" className="loader-container">
        <Oval height={40} width={40} color="#F7931E" />
      </div>
    )
  }

  return (
    <div className={isDarkMode ? 'dark-theme' : 'light-theme'}>
      <Header />

      <div className="restaurant-banner">
        <img
          src={restaurant.image_url}
          alt="restaurant"
          className="banner-image"
        />

        <div className="banner-details">
          <h1>{restaurant.name}</h1>

          <p>{restaurant.cuisine}</p>

          <p>{restaurant.location}</p>

          <p>⭐ {restaurant.rating}</p>

          <p>{restaurant.reviews_count} Reviews</p>

          <p>₹ {restaurant.cost_for_two} Cost for Two</p>
        </div>
      </div>

      <ul className="food-list">
        {restaurant.food_items.map(eachItem => {
          const cartItem = cartList.find(item => item.id === eachItem.id)

          return (
            <li key={eachItem.id} testid="foodItem" className="food-card">
              <img
                src={eachItem.image_url}
                alt={eachItem.name}
                className="food-image"
              />

              <div className="food-details">
                <h2>{eachItem.name}</h2>

                <p>₹ {eachItem.cost}</p>

                <p>⭐ {eachItem.rating}</p>

                {cartItem ? (
                  <div className="quantity-container">
                    <button
                      type="button"
                      testid="decrement-count"
                      onClick={() => decrementCartItem(eachItem.id)}
                    >
                      -
                    </button>

                    <p testid="active-count">{cartItem.quantity}</p>

                    <button
                      type="button"
                      testid="increment-count"
                      onClick={() => incrementCartItem(eachItem.id)}
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="add-button"
                    onClick={() => addCartItem(eachItem)}
                  >
                    Add
                  </button>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default RestaurantDetails
