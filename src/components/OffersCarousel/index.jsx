import {useEffect, useState} from 'react'
import Slider from 'react-slick'
import Cookies from 'js-cookie'
import {Oval} from 'react-loader-spinner'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import './index.css'

const OffersCarousel = () => {
  const [offersList, setOffersList] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    getOffers()
  }, [])

  const getOffers = async () => {
    const jwtToken = Cookies.get('jwt_token')

    const url = 'https://apis.ccbp.in/restaurants-list/offers'

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok) {
      setOffersList(data.offers)
      setIsLoading(false)
    }
  }

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
  }

  if (isLoading) {
    return (
      <div testid="restaurants-offers-loader" className="loader-container">
        <Oval color="gold" height={40} width={40} />
      </div>
    )
  }

  return (
    <div className="carousel-container">
      <Slider {...settings}>
        {offersList.map(eachOffer => (
          <div key={eachOffer.id}>
            <img
              src={eachOffer.image_url}
              alt="offer"
              className="offer-image"
            />
          </div>
        ))}
      </Slider>
    </div>
  )
}

export default OffersCarousel
