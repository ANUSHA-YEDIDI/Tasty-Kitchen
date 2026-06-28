import {useEffect, useState} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {Oval} from 'react-loader-spinner'
import {BsFilterLeft} from 'react-icons/bs'
import {AiFillStar} from 'react-icons/ai'

import './index.css'

const LIMIT = 9

const sortByOptions = [
  {
    id: 'Lowest',
    displayText: 'Lowest',
    value: 'Lowest',
  },
  {
    id: 'Highest',
    displayText: 'Highest',
    value: 'Highest',
  },
]

const AllRestaurants = () => {
  const [restaurantsList, setRestaurantsList] = useState([])
  const [loading, setLoading] = useState(true)
  const [activePage, setActivePage] = useState(1)
  const [sortBy, setSortBy] = useState('Lowest')
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    getRestaurants()
  }, [activePage, sortBy])

  const getRestaurants = async () => {
    setLoading(true)

    const jwtToken = Cookies.get('jwt_token')

    const offset = (activePage - 1) * LIMIT

    const url = `https://apis.ccbp.in/restaurants-list?offset=${offset}&limit=${LIMIT}&sort_by_rating=${sortBy}`

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok) {
      setRestaurantsList(data.restaurants)
      setTotalPages(Math.ceil(data.total / LIMIT))
    }

    setLoading(false)
  }

  const onChangeSort = event => {
    setSortBy(event.target.value)
    setActivePage(1)
  }

  const onClickPrevious = () => {
    if (activePage > 1) {
      setActivePage(prev => prev - 1)
    }
  }

  const onClickNext = () => {
    if (activePage < totalPages) {
      setActivePage(prev => prev + 1)
    }
  }

  if (loading) {
    return (
      <div className="loader-container" testid="restaurants-list-loader">
        <Oval height={50} width={50} color="#F7931E" />
      </div>
    )
  }

  return (
    <div className="restaurants-section">
      <div className="restaurants-top-section">
        <div>
          <h1 className="restaurants-heading">Popular Restaurants</h1>

          <p className="restaurants-description">
            Select Your favourite restaurant special dish and make your day
            happy...
          </p>
        </div>

        <div className="sort-container">
          <BsFilterLeft className="sort-icon" />

          <p className="sort-text">Sort By</p>

          <select
            className="sort-select"
            value={sortBy}
            onChange={onChangeSort}
          >
            {sortByOptions.map(eachOption => (
              <option key={eachOption.id} value={eachOption.value}>
                {eachOption.displayText}
              </option>
            ))}
          </select>
        </div>
      </div>

      <hr className="divider" />

      <ul className="restaurants-list">
        {restaurantsList.map(eachRestaurant => (
          <Link
            key={eachRestaurant.id}
            to={`/restaurant/${eachRestaurant.id}`}
            className="restaurant-link"
          >
            <li className="restaurant-card" testid="restaurant-item">
              <img
                src={eachRestaurant.image_url}
                alt="restaurant"
                className="restaurant-image"
              />

              <div className="restaurant-details">
                <h2 className="restaurant-name">{eachRestaurant.name}</h2>

                <p className="restaurant-type">{eachRestaurant.cuisine}</p>

                <div className="rating-container">
                  <AiFillStar className="star-icon" />

                  <p className="rating">{eachRestaurant.user_rating.rating}</p>

                  <span className="reviews">
                    ({eachRestaurant.user_rating.total_reviews} ratings)
                  </span>
                </div>
              </div>
            </li>
          </Link>
        ))}
      </ul>

      <div className="pagination-container">
        <button
          type="button"
          className="page-btn"
          testid="pagination-left-button"
          onClick={onClickPrevious}
        >
          &#8249;
        </button>

        <p className="page-number">
          <span testid="active-page-number">{activePage}</span> of {totalPages}
        </p>

        <button
          type="button"
          className="page-btn"
          testid="pagination-right-button"
          onClick={onClickNext}
        >
          &#8250;
        </button>
      </div>
    </div>
  )
}

export default AllRestaurants
