import './Header.css';
import { Link } from 'react-router-dom';
import { useState } from 'react';

function Header() {

  const [isAdmin, setIsAdmin] = useState(
    localStorage.getItem("admin") === "true"
  );

  const [showLogin, setShowLogin] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ADMIN LOGIN
  const adminLogin = () => {

    if (
      email === "admin@gmail.com" &&
      password === "1234"
    ) {

      localStorage.setItem("admin", "true");

      setIsAdmin(true);

      setShowLogin(false);

      alert("Admin Login Success");

      window.location.reload();
    }
    else {
      alert("Wrong Admin Details");
    }
  };

  // LOGOUT
  const logout = () => {

    localStorage.removeItem("admin");

    setIsAdmin(false);

    alert("Logout Success");

    window.location.reload();
  };

  return (
    <div className="header">

      <h2>🛍️ FakeStore</h2>

      <nav>

        <Link className="nav-btn" to="/">
          Home
        </Link>

        <Link className="nav-btn" to="/products">
          Products
        </Link>

        <Link className="nav-btn" to="/about">
          About
        </Link>

        {
          !isAdmin ? (

            <button
              className="admin-btn"
              onClick={() => setShowLogin(!showLogin)}
            >
              Admin Login
            </button>

          ) : (

            <button
              className="logout-btn"
              onClick={logout}
            >
              Logout
            </button>

          )
        }

      </nav>

      {/* LOGIN POPUP */}
      {
        showLogin && !isAdmin && (

          <div className="login-popup">

            <h3>Admin Login</h3>

            <input
              type="email"
              placeholder="Admin Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={adminLogin}>
              Login
            </button>

          </div>

        )
      }

    </div>
  );
}

export default Header;