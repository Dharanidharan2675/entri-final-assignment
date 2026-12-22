import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <div className="container">
        <div className="row gy-3 align-items-center">
          <div className="col-md-6">
            <h6 className="mb-1 fw-semibold">UrbanCart</h6>
            <p className="text-secondary small mb-0">
              Full-stack MERN e-commerce store with personalized recommendations.
            </p>
          </div>
          <div className="col-md-6 text-md-end">
            <div className="d-flex justify-content-md-end gap-3 small">
              <Link className="text-secondary text-decoration-none" to="/">
                Shop
              </Link>
              <Link className="text-secondary text-decoration-none" to="/cart">
                Cart
              </Link>
              <Link className="text-secondary text-decoration-none" to="/contact">
                Contact
              </Link>
            </div>
            <p className="text-secondary small mt-2 mb-0">
              &copy; {new Date().getFullYear()} UrbanCart. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
