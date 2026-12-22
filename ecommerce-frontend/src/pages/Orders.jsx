import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchMyOrders } from '../redux/thunks/orderThunks';

const STATUS_BADGE = {
  Pending: 'bg-warning text-dark',
  Processing: 'bg-info text-dark',
  Shipped: 'bg-primary',
  Delivered: 'bg-success'
};

const Orders = () => {
  const dispatch = useDispatch();
  const { orders, loading, error } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">My Orders</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading orders...</span>
          </div>
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white p-5 rounded shadow-sm text-center">
          <h5 className="mb-2">No orders yet</h5>
          <p className="text-muted mb-3">Once you place an order, it will appear here.</p>
          <Link to="/" className="btn btn-primary">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {orders.map((order) => (
            <div className="card border-0 shadow-sm" key={order._id}>
              <div className="card-header bg-white d-flex flex-wrap justify-content-between align-items-center gap-2">
                <div>
                  <span className="text-muted small">Order ID: </span>
                  <span className="fw-semibold">{order._id}</span>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <span className="text-muted small">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </span>
                  <span className={`badge ${STATUS_BADGE[order.status] || 'bg-secondary'}`}>
                    {order.status}
                  </span>
                </div>
              </div>

              <div className="card-body">
                <ul className="list-group list-group-flush mb-3">
                  {order.items.map((item, idx) => (
                    <li
                      key={`${order._id}-${idx}`}
                      className="list-group-item px-0 d-flex justify-content-between align-items-center"
                    >
                      <span>
                        {item.title} <span className="text-muted">x{item.quantity}</span>
                      </span>
                      <span className="fw-semibold">
                        ${(Number(item.price) * item.quantity).toFixed(2)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                  <span className="text-muted small">
                    Ship to: <strong>{order.shippingAddress}</strong>
                  </span>
                  <span className="fs-5 fw-bold">
                    Total: ${Number(order.totalAmount).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
