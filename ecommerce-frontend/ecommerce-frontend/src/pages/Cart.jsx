import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import CartItem from '../components/CartItem';
import { changeCartQuantity, removeItemFromCart, resetCart } from '../redux/thunks/cartThunks';
import { placeOrder } from '../redux/thunks/orderThunks';

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { items } = useSelector((state) => state.cart);
  const { token, user } = useSelector((state) => state.auth);
  const { loading, error } = useSelector((state) => state.orders);

  const [shippingAddress, setShippingAddress] = useState(user?.address || '');
  const [addressError, setAddressError] = useState('');

  const subtotal = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  const shipping = subtotal > 0 ? (subtotal >= 100 ? 0 : 7.5) : 0;
  const total = subtotal + shipping;

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!token) {
      navigate('/login', { state: { from: { pathname: '/cart' } } });
      return;
    }

    if (!shippingAddress.trim() || shippingAddress.trim().length < 5) {
      setAddressError('Please enter a valid shipping address.');
      return;
    }
    setAddressError('');

    const payload = {
      items: items.map((item) => ({
        product: item.product,
        title: item.title,
        price: item.price,
        quantity: item.quantity
      })),
      totalAmount: Number(total.toFixed(2)),
      shippingAddress: shippingAddress.trim()
    };

    const result = await dispatch(placeOrder(payload));
    if (placeOrder.fulfilled.match(result)) {
      dispatch(resetCart());
      navigate('/orders');
    }
  };

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">Shopping Cart</h2>

      {items.length === 0 ? (
        <div className="bg-white p-5 rounded shadow-sm text-center">
          <h5 className="mb-2">Your cart is empty</h5>
          <p className="text-muted mb-3">Explore the catalog and add items to get started.</p>
          <Link to="/" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            {items.map((item) => (
              <CartItem
                key={item.product}
                item={item}
                onQuantityChange={(id, qty) => dispatch(changeCartQuantity(id, qty))}
                onRemove={(id) => dispatch(removeItemFromCart(id))}
              />
            ))}
          </div>

          <div className="col-lg-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <h5 className="card-title fw-bold mb-3">Order Summary</h5>

                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between fw-bold fs-5 mb-3">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <form onSubmit={handleCheckout}>
                  <div className="mb-3">
                    <label htmlFor="shipping-address" className="form-label fw-semibold">
                      Shipping Address
                    </label>
                    <textarea
                      id="shipping-address"
                      rows="2"
                      className="form-control"
                      placeholder="Street, City, Postal Code"
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                    />
                    {addressError && <div className="text-danger small mt-1">{addressError}</div>}
                  </div>

                  {error && <div className="alert alert-danger py-2">{error}</div>}

                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={loading}
                  >
                    {loading
                      ? 'Placing Order...'
                      : token
                        ? 'Place Order'
                        : 'Login to Checkout'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
