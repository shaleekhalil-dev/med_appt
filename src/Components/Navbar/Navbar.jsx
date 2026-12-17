import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const storedEmail = sessionStorage.getItem("email");
    if (storedEmail) {
      setIsLoggedIn(true);
      setUsername(storedEmail.split("@")[0]);
    }
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("auth-token");
    sessionStorage.removeItem("name");
    sessionStorage.removeItem("email");
    sessionStorage.removeItem("phone");
    localStorage.removeItem("doctorData");
    setIsLoggedIn(false);
    setUsername("");
    window.location.reload();
  };

  return (
    <header>
      <nav className="navbar">
        <div className="nav__logo">
          <Link to="/">StayHealthy</Link>
        </div>
        <ul className="nav__links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/appointments">Appointments</Link></li>
          <li><Link to="/instant-consultation">Instant Consultation</Link></li>
          <li><Link to="/reviews">Reviews</Link></li>
          {isLoggedIn ? (
            <>
              <li className="welcome-user" onClick={() => setShowDropdown(!showDropdown)}>
                Welcome, {username}
                {showDropdown && (
                  <div className="dropdown-menu">
                    <Link to="/profile">Your Profile</Link>
                    <Link to="/reports">Your Reports</Link>
                  </div>
                )}
              </li>
              <li>
                <button className="btn2" onClick={handleLogout}>Logout</button>
              </li>
            </>
          ) : (
            <>
              <li><Link to="/signup"><button className="btn1">Sign Up</button></Link></li>
              <li><Link to="/login"><button className="btn1">Login</button></Link></li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
