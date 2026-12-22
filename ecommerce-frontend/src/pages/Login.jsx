import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { loginUser, registerUser } from '../redux/thunks/authThunks';
import { clearAuthError } from '../redux/slices/authSlice';

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user'
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error, token } = useSelector((state) => state.auth);

  const from = location.state?.from?.pathname || '/';

  useEffect(() => {
    if (token) {
      navigate(from, { replace: true });
    }
  }, [token, navigate, from]);

  const toggleMode = () => {
    dispatch(clearAuthError());
    setIsRegister((prev) => !prev);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegister) {
      dispatch(registerUser(form));
    } else {
      dispatch(loginUser({ email: form.email, password: form.password }));
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-sm-10 col-md-7 col-lg-5">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h3 className="fw-bold mb-1">
                {isRegister ? 'Create Account' : 'Welcome Back'}
              </h3>
              <p className="text-muted small mb-4">
                {isRegister
                  ? 'Register to place orders and track your purchases.'
                  : 'Sign in with your email and password.'}
              </p>

              {error && <div className="alert alert-danger py-2">{error}</div>}

              <form onSubmit={handleSubmit}>
                {isRegister && (
                  <div className="mb-3">
                    <label htmlFor="auth-name" className="form-label">
                      Name
                    </label>
                    <input
                      id="auth-name"
                      name="name"
                      type="text"
                      required
                      className="form-control"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>
                )}

                <div className="mb-3">
                  <label htmlFor="auth-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="auth-email"
                    name="email"
                    type="email"
                    required
                    className="form-control"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="auth-password" className="form-label">
                    Password
                  </label>
                  <input
                    id="auth-password"
                    name="password"
                    type="password"
                    required
                    minLength={6}
                    className="form-control"
                    value={form.password}
                    onChange={handleChange}
                  />
                </div>

                {isRegister && (
                  <div className="mb-3">
                    <label htmlFor="auth-role" className="form-label">
                      Account Role
                    </label>
                    <select
                      id="auth-role"
                      name="role"
                      className="form-select"
                      value={form.role}
                      onChange={handleChange}
                    >
                      <option value="user">Customer</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary w-100 mb-3"
                  disabled={loading}
                >
                  {loading
                    ? 'Please wait...'
                    : isRegister
                      ? 'Register'
                      : 'Sign In'}
                </button>
              </form>

              <div className="text-center small">
                {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button
                  type="button"
                  className="btn btn-link btn-sm p-0 align-baseline"
                  onClick={toggleMode}
                >
                  {isRegister ? 'Sign In' : 'Create one'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
