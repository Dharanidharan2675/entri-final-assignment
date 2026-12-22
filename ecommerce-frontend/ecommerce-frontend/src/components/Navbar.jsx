import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiShoppingCart, FiUser, FiLogOut, FiLogIn, FiMenu } from 'react-icons/fi';
import { logout } from '../redux/slices/authSlice';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, token } = useSelector((state) => state.auth);
  const cartItems = useSelector((state) => state.cart.items);
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    dispatch(logout());
    setMenuOpen(false);
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold tracking-tight" to="/" onClick={() => setMenuOpen(false)}>
          UrbanCart
        </Link>

        <button
          className="navbar-toggler border-0"
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <FiMenu size={22} />
        </button>

        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" onClick={() => setMenuOpen(false)}>
                Shop
              </NavLink>
            </li>
            {token && (
              <li className="nav-item">
                <NavLink className="nav-link" to="/orders" onClick={() => setMenuOpen(false)}>
                  My Orders
                </NavLink>
              </li>
            )}
            {token && user?.role === 'admin' && (
              <li className="nav-item">
                <NavLink className="nav-link" to="/admin" onClick={() => setMenuOpen(false)}>
                  Admin Panel
                </NavLink>
              </li>
            )}
            <li className="nav-item">
              <NavLink className="nav-link" to="/contact" onClick={() => setMenuOpen(false)}>
                Contact
              </NavLink>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-3">
            <Link
              to="/cart"
              className="btn btn-outline-light btn-sm position-relative d-flex align-items-center gap-1"
              onClick={() => setMenuOpen(false)}
            >
              <FiShoppingCart size={16} />
              <span>Cart</span>
              {totalCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary">
                  {totalCount}
                </span>
              )}
            </Link>

            {token && user ? (
              <div className="d-flex align-items-center gap-2">
                <Link
                  to="/profile"
                  className="btn btn-outline-secondary btn-sm text-light border-secondary d-flex align-items-center gap-1"
                  onClick={() => setMenuOpen(false)}
                >
                  <FiUser size={15} />
                  <span>{user.name?.split(' ')[0]}</span>
                </Link>
                <button
                  type="button"
                  className="btn btn-danger btn-sm d-flex align-items-center gap-1"
                  onClick={handleLogout}
                >
                  <FiLogOut size={15} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="btn btn-primary btn-sm d-flex align-items-center gap-1"
                onClick={() => setMenuOpen(false)}
              >
                <FiLogIn size={15} />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
