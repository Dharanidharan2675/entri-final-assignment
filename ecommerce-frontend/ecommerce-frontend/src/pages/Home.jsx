import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FiSearch } from 'react-icons/fi';
import { fetchProducts } from '../redux/thunks/productThunks';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['All', 'Electronics', 'Accessories', 'Fashion', 'Footwear', 'Home', 'Books', 'Stationery'];

const Home = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.products);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(fetchProducts({ search, category, sort }));
    }, 250);
    return () => clearTimeout(timer);
  }, [dispatch, search, category, sort]);

  return (
    <div className="container py-4">
      <div className="p-4 p-md-5 mb-4 rounded-3 bg-dark text-white hero-banner">
        <div className="col-lg-8">
          <h1 className="display-6 fw-bold mb-2">Everyday Essentials, Curated for You</h1>
          <p className="lead text-light opacity-75 mb-0">
            Browse electronics, apparel, home goods, and books with smart product recommendations.
          </p>
        </div>
      </div>

      <div className="row g-3 align-items-center mb-4">
        <div className="col-md-5">
          <div className="input-group">
            <span className="input-group-text bg-white">
              <FiSearch />
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search products by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="col-sm-6 col-md-4">
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter by category"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>

        <div className="col-sm-6 col-md-3">
          <select
            className="form-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort products"
          >
            <option value="">Newest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading products...</span>
          </div>
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-5 bg-white rounded shadow-sm">
          <h5 className="mb-1">No products found</h5>
          <p className="text-muted mb-0">Try adjusting your search or category filter.</p>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
          {items.map((product) => (
            <div className="col" key={product._id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
