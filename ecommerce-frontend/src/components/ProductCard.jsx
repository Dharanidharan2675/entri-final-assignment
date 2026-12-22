import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { FiShoppingBag } from 'react-icons/fi';
import { addItemToCart } from '../redux/thunks/cartThunks';

const FALLBACK_IMAGE = 'https://via.placeholder.com/400x300?text=No+Image';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addItemToCart({ ...product, quantity: 1 }));
  };

  return (
    <div className="card h-100 border-0 shadow-sm product-card">
      <Link to={`/product/${product._id}`} className="text-decoration-none">
        <img
          src={product.image || FALLBACK_IMAGE}
          alt={product.title}
          className="card-img-top product-card-img"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
      </Link>
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="badge bg-light text-dark border">{product.category}</span>
          <span className="small text-muted">
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </span>
        </div>

        <Link
          to={`/product/${product._id}`}
          className="text-decoration-none text-dark fw-semibold mb-1"
        >
          {product.title}
        </Link>

        <p className="text-muted small mb-3 flex-grow-1 line-clamp-2">
          {product.description}
        </p>

        <div className="d-flex justify-content-between align-items-center mt-auto pt-2 border-top">
          <span className="fw-bold fs-5">${Number(product.price).toFixed(2)}</span>
          <button
            type="button"
            className="btn btn-primary btn-sm d-flex align-items-center gap-1"
            onClick={handleAdd}
            disabled={product.stock <= 0}
          >
            <FiShoppingBag size={14} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
