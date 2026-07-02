import { Link } from "react-router-dom";
import "../styles/Login.css";

function Login() {
  return (
    <div className="login-page">
      <div className="login-mobile-container">

        <div className="login-content">

          <h1>Signin to your PopX account</h1>

          <p>
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit.
          </p>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter email address"
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
            />
          </div>

          <Link to="/profile">
            <button className="login-button">
              Login
            </button>
          </Link>

        </div>

      </div>
    </div>
  );
}

export default Login;