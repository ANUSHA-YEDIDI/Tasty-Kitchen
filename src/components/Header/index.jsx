import {useContext} from 'react'
import {Link, NavLink, useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'

import ThemeContext from '../../context/ThemeContext'

import {BsMoonFill, BsSunFill} from 'react-icons/bs'

import './index.css'

const Header = () => {
  const {isDarkMode, toggleTheme} = useContext(ThemeContext)

  const navigate = useNavigate()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', {replace: true})
  }

  return (
    <nav className={`header ${isDarkMode ? 'dark-header' : ''}`}>
      <Link to="/" className="logo-link">
        <div className="logo-container">
          <img
            className="website-logo"
            src="https://res.cloudinary.com/digwhjt1m/image/upload/v1641566976/MKay/Frame_274_zuxxwi.png"
            alt="website logo"
          />

          <h1 className="logo-heading">Tasty Kitchens</h1>
        </div>
      </Link>

      <ul className="nav-links">
        <li>
          <NavLink
            to="/"
            className={({isActive}) => (isActive ? 'active-link' : 'nav-link')}
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/cart"
            className={({isActive}) => (isActive ? 'active-link' : 'nav-link')}
          >
            Cart
          </NavLink>
        </li>

        <li>
          <button type="button" className="theme-btn" onClick={toggleTheme}>
            {isDarkMode ? (
              <>
                <BsSunFill className="theme-icon" />
              </>
            ) : (
              <>
                <BsMoonFill className="theme-icon" />
              </>
            )}
          </button>
        </li>

        <li>
          <button type="button" className="logout-btn" onClick={onClickLogout}>
            Logout
          </button>
        </li>
      </ul>
    </nav>
  )
}

export default Header
