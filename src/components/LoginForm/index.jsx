import {useState, useContext} from 'react'
import {useNavigate, Navigate} from 'react-router-dom'
import Cookies from 'js-cookie'

import ThemeContext from '../../context/ThemeContext'

import {BsMoonFill, BsSunFill} from 'react-icons/bs'

import './index.css'

const LoginForm = () => {
  const {isDarkMode, toggleTheme} = useContext(ThemeContext)

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showError, setShowError] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const navigate = useNavigate()

  const jwtToken = Cookies.get('jwt_token')

  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />
  }

  const onSubmitSuccess = token => {
    Cookies.set('jwt_token', token, {
      expires: 30,
    })

    navigate('/', {replace: true})
  }

  const onSubmitFailure = message => {
    setShowError(true)
    setErrorMsg(message)
  }

  const submitForm = async event => {
    event.preventDefault()

    const userDetails = {
      username,
      password,
    }

    const response = await fetch('https://apis.ccbp.in/login', {
      method: 'POST',
      body: JSON.stringify(userDetails),
    })

    const data = await response.json()

    if (response.ok) {
      onSubmitSuccess(data.jwt_token)
    } else {
      onSubmitFailure(data.error_msg)
    }
  }

  return (
    <div className={isDarkMode ? 'dark-theme' : 'light-theme'}>
      <div className="login-container">
        <button type="button" className="login-theme-btn" onClick={toggleTheme}>
          {isDarkMode ? (
            <>
              <BsSunFill />
            </>
          ) : (
            <>
              <BsMoonFill />
            </>
          )}
        </button>

        <div className="login-card">
          <div className="login-form-container">
            <img
              src="https://res.cloudinary.com/dqmmxqwiq/image/upload/v1679851948/Tasty%20Kitchen%20React%20mini%20Project/Frame_274_cgiuza.png"
              alt="website logo"
              className="website-logo"
            />

            <h1 className="website-title">Tasty Kitchens</h1>

            <h2 className="login-heading">Login</h2>

            <form className="login-form" onSubmit={submitForm}>
              <div className="input-container">
                <label htmlFor="username">USERNAME</label>

                <input
                  id="username"
                  type="text"
                  className="input"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                />
              </div>

              <div className="input-container">
                <label htmlFor="password">PASSWORD</label>

                <input
                  id="password"
                  type="password"
                  className="input"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="login-button">
                Login
              </button>

              {showError && <p className="error-message">*{errorMsg}</p>}
            </form>
          </div>

          <div className="login-image-container">
            <img
              src="https://res.cloudinary.com/dqmmxqwiq/image/upload/v1679850742/Tasty%20Kitchen%20React%20mini%20Project/Rectangle_1456_ymkaxu.png"
              alt="website login"
              className="login-image"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginForm
