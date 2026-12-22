import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProfile, updateProfile } from '../redux/thunks/authThunks';
import { clearAuthError } from '../redux/slices/authSlice';

const Profile = () => {
  const dispatch = useDispatch();
  const { profile, user, loading, error, profileMessage } = useSelector((state) => state.auth);

  const [edits, setEdits] = useState({});

  useEffect(() => {
    dispatch(clearAuthError());
    dispatch(fetchProfile());
  }, [dispatch]);

  const form = {
    name: edits.name ?? profile?.name ?? user?.name ?? '',
    address: edits.address ?? profile?.address ?? user?.address ?? '',
    phone: edits.phone ?? profile?.phone ?? user?.phone ?? '',
    password: edits.password ?? ''
  };

  const handleChange = (e) => {
    setEdits((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      address: form.address,
      phone: form.phone
    };
    if (form.password.trim().length >= 6) {
      payload.password = form.password.trim();
    }
    dispatch(updateProfile(payload));
    setEdits((prev) => ({ ...prev, password: '' }));
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="fw-bold mb-0">My Profile</h3>
                <span className="badge bg-secondary text-uppercase">
                  {profile?.role || user?.role}
                </span>
              </div>

              {error && <div className="alert alert-danger py-2">{error}</div>}
              {profileMessage && <div className="alert alert-success py-2">{profileMessage}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control bg-light"
                    value={profile?.email || user?.email || ''}
                    disabled
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="profile-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="profile-name"
                    name="name"
                    type="text"
                    required
                    className="form-control"
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="profile-phone" className="form-label">
                    Phone
                  </label>
                  <input
                    id="profile-phone"
                    name="phone"
                    type="text"
                    className="form-control"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="profile-address" className="form-label">
                    Default Shipping Address
                  </label>
                  <textarea
                    id="profile-address"
                    name="address"
                    rows="2"
                    className="form-control"
                    value={form.address}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="profile-password" className="form-label">
                    New Password <span className="text-muted small">(leave blank to keep current)</span>
                  </label>
                  <input
                    id="profile-password"
                    name="password"
                    type="password"
                    minLength={6}
                    className="form-control"
                    value={form.password}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
