import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiArrowLeft, FiShoppingCart } from 'react-icons/fi';
import { fetchProductById, fetchRecommendations } from '../redux/thunks/productThunks';
import { clearSelectedProduct } from '../redux/slices/productSlice';
import { addItemToCart } from '../redux/thunks/cartThunks';
import ProductCard from '../components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedProduct, recommendations, loading, recLoading, error } = useSelector(
    (state) => state.products
  );

  const [quantity, setQuantity] = useState(1);
  const [addedNotice, setAddedNotice] = useState(false);

  useEffect(() => {
    dispatch(fetchProductById(id));
    dispatch(fetchRecommendations(id));
    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [dispatch, id]);

  const handleAddToCart = () => {
    if (!selectedProduct) return;
    dispatch(addItemToCart({ ...selectedProduct, quantity }));
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2000);
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error || !selectedProduct) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">{error || 'Product not found'}</div>
        <Link to="/" className="btn btn-outline-secondary">
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <Link to="/" className="btn btn-link text-decoration-none ps-0 mb-3 d-inline-flex align-items-center gap-1">
        <FiArrowLeft /> Back to Products
      </Link>

      <div className="row g-4 bg-white p-3 p-md-4 rounded shadow-sm mb-5">
        <div className="col-md-6">
          <img
            src={selectedProduct.image}
            alt={selectedProduct.title}
            className="img-fluid rounded detail-img w-100"
          />
        </div>

        <div className="col-md-6 d-flex flex-column">
          <span className="badge bg-secondary align-self-start mb-2">
            {selectedProduct.category}
          </span>
          <h2 className="fw-bold mb-2">{selectedProduct.title}</h2>
          <h3 className="text-primary fw-bold mb-3">
            ${Number(selectedProduct.price).toFixed(2)}
          </h3>
          <p className="text-muted mb-4">{selectedProduct.description}</p>

          <p className="small mb-3">
            Availability:{' '}
            <strong className={selectedProduct.stock > 0 ? 'text-success' : 'text-danger'}>
              {selectedProduct.stock > 0 ? `${selectedProduct.stock} in stock` : 'Out of stock'}
            </strong>
          </p>

          <div className="d-flex align-items-center gap-3 mb-3">
            <label htmlFor="qty-input" className="form-label mb-0 fw-semibold">
              Qty:
            </label>
            <input
              id="qty-input"
              type="number"
              min="1"
              max={selectedProduct.stock || 99}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
              className="form-control"
              style={{ width: '90px' }}
            />
          </div>

          <button
            type="button"
            className="btn btn-primary btn-lg d-inline-flex align-items-center justify-content-center gap-2"
            onClick={handleAddToCart}
            disabled={selectedProduct.stock <= 0}
          >
            <FiShoppingCart />
            <span>Add to Cart</span>
          </button>

          {addedNotice && (
            <div className="alert alert-success mt-3 mb-0 py-2">
              Added to your cart.
            </div>
          )}
        </div>
      </div>

      <section>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="fw-bold mb-0">Recommended For You</h4>
          <span className="text-muted small">Based on product association rules</span>
        </div>

        {recLoading ? (
          <p className="text-muted">Loading recommendations...</p>
        ) : recommendations.length === 0 ? (
          <p className="text-muted">No related recommendations available yet.</p>
        ) : (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-4">
            {recommendations.map((rec) => (
              <div className="col" key={rec._id}>
                <ProductCard product={rec} />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ProductDetail;
