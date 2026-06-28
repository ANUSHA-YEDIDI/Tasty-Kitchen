import Header from '../Header'
import OffersCarousel from '../OffersCarousel'
import AllRestaurants from '../AllRestaurants'
import Footer from '../Footer'
import {useContext} from 'react'
import ThemeContext from '../../context/ThemeContext'
const Home = () => {
  const {isDarkMode} = useContext(ThemeContext)
  return (
    <div className={isDarkMode ? 'dark-theme' : 'light-theme'}>
      <Header />
      <OffersCarousel />
      <AllRestaurants />
      <Footer />
    </div>
  )
}

export default Home
