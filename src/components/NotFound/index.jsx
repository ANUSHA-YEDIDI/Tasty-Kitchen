import {useContext} from 'react'
import {Link} from 'react-router-dom'

import ThemeContext from '../../context/ThemeContext'

import './index.css'

const NotFound = () => {
  const {isDarkMode} = useContext(ThemeContext)

  return (
    <div className={isDarkMode ? 'dark-theme' : 'light-theme'}>
      <div className="not-found-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/jobby-app-not-found-img.png"
          alt="not found"
          className="not-found-image"
        />

        <h1 className="not-found-heading">Page Not Found</h1>

        <p className="not-found-description">
          We are sorry, the page you requested could not be found.
        </p>

        <Link to="/">
          <button type="button" className="home-btn">
            Home Page
          </button>
        </Link>
      </div>
    </div>
  )
}

export default NotFound
