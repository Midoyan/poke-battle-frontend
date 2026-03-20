import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink className="brand" to="/home">
          Poké Battle Frontend
        </NavLink>

        <nav className="nav-links">
          {isAuthenticated ? (
            <>
              <NavLink className="nav-link" to="/home">
                Home
              </NavLink>
              <NavLink className="nav-link" to="/roster">
                My Roster
              </NavLink>
              <NavLink className="nav-link" to="/battle">
                Battle
              </NavLink>
              <NavLink className="nav-link" to="/leaderboard">
                Leaderboard
              </NavLink>
              <span className="pill">{user?.email}</span>
              <button className="nav-button" onClick={handleLogout} type="button">
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink className="nav-link" to="/register">
                Register
              </NavLink>
              <NavLink className="nav-link" to="/login">
                Login
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
