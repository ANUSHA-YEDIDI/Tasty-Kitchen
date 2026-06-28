import {Link} from 'react-router-dom'
import './index.css'

const PaymentSuccessView = () => (
  <div className="success-container">
    <img
      src="https://res.cloudinary.com/digwhjt1m/image/upload/v1641786579/MKay/Vector_1_m1fztc.png"
      alt="success"
      className="success-img"
    />

    <h1 className="payment-info">Payment Successful</h1>

    <p className="payment-description">Thank you for ordering. Your payment is successfully completed.</p>

    <Link to="/">
      <button type="button" className="home-btn">
        Go To Home Page
      </button>
    </Link>
  </div>
)

export default PaymentSuccessView
