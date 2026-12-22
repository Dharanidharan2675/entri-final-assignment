import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';

const CartItem = ({ item, onQuantityChange, onRemove }) => {
  return (
    <div className="card border-0 shadow-sm mb-3">
      <div className="card-body">
        <div className="row align-items-center g-3">
          <div className="col-3 col-sm-2">
            <img
              src={item.image || 'https://via.placeholder.com/120?text=Item'}
              alt={item.title}
              className="img-fluid rounded cart-item-img"
            />
          </div>

          <div className="col-9 col-sm-4">
            <h6 className="mb-1 fw-semibold">{item.title}</h6>
            <span className="text-muted small">${Number(item.price).toFixed(2)} each</span>
          </div>

          <div className="col-6 col-sm-3">
            <div className="input-group input-group-sm" style={{ maxWidth: '120px' }}>
              <button
                type="button"
                className="btn btn-outline-secondary"
                aria-label="Decrease quantity"
                onClick={() => onQuantityChange(item.product, item.quantity - 1)}
                disabled={item.quantity <= 1}
              >
                <FiMinus size={12} />
              </button>
              <input
                type="text"
                readOnly
                className="form-control text-center bg-white"
                value={item.quantity}
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                aria-label="Increase quantity"
                onClick={() => onQuantityChange(item.product, item.quantity + 1)}
              >
                <FiPlus size={12} />
              </button>
            </div>
          </div>

          <div className="col-4 col-sm-2 text-sm-end">
            <span className="fw-bold">
              ${(Number(item.price) * item.quantity).toFixed(2)}
            </span>
          </div>

          <div className="col-2 col-sm-1 text-end">
            <button
              type="button"
              className="btn btn-outline-danger btn-sm"
              aria-label="Remove item"
              onClick={() => onRemove(item.product)}
            >
              <FiTrash2 size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
