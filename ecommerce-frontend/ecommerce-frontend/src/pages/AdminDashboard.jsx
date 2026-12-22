import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct
} from '../redux/thunks/productThunks';
import { fetchAllOrders, updateOrderStatus } from '../redux/thunks/orderThunks';

const CATEGORIES = ['Electronics', 'Accessories', 'Fashion', 'Footwear', 'Home', 'Books', 'Stationery'];
const ORDER_STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered'];

const emptyProduct = {
  title: '',
  description: '',
  price: '',
  category: 'Electronics',
  image: '',
  stock: 10
};

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { items: products } = useSelector((state) => state.products);
  const { allOrders } = useSelector((state) => state.orders);

  const [form, setForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchAllOrders());
  }, [dispatch]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock)
    };

    if (editingId) {
      await dispatch(updateProduct({ id: editingId, updates: payload }));
      setStatusMessage('Product updated.');
    } else {
      await dispatch(createProduct(payload));
      setStatusMessage('Product created.');
    }

    setForm(emptyProduct);
    setEditingId(null);
    setTimeout(() => setStatusMessage(''), 2500);
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setForm({
      title: product.title,
      description: product.description,
      price: product.price,
      category: product.category,
      image: product.image,
      stock: product.stock
    });
  };

  const handleDelete = (id) => {
    dispatch(deleteProduct(id));
  };

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">Admin Dashboard</h2>

      <div className="row g-4 mb-5">
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h5>

              {statusMessage && (
                <div className="alert alert-success py-2">{statusMessage}</div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-2">
                  <label className="form-label small">Title</label>
                  <input
                    name="title"
                    type="text"
                    required
                    className="form-control form-control-sm"
                    value={form.title}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-2">
                  <label className="form-label small">Category</label>
                  <select
                    name="category"
                    className="form-select form-select-sm"
                    value={form.category}
                    onChange={handleChange}
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="row g-2 mb-2">
                  <div className="col">
                    <label className="form-label small">Price ($)</label>
                    <input
                      name="price"
                      type="number"
                      step="0.01"
                      required
                      className="form-control form-control-sm"
                      value={form.price}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col">
                    <label className="form-label small">Stock</label>
                    <input
                      name="stock"
                      type="number"
                      required
                      className="form-control form-control-sm"
                      value={form.stock}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="mb-2">
                  <label className="form-label small">Image URL</label>
                  <input
                    name="image"
                    type="url"
                    required
                    className="form-control form-control-sm"
                    value={form.image}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label small">Description</label>
                  <textarea
                    name="description"
                    rows="2"
                    required
                    className="form-control form-control-sm"
                    value={form.description}
                    onChange={handleChange}
                  />
                </div>
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary btn-sm flex-grow-1">
                    {editingId ? 'Update Product' : 'Create Product'}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => {
                        setEditingId(null);
                        setForm(emptyProduct);
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Catalog ({products.length})</h5>
              <div className="table-responsive">
                <table className="table table-hover align-middle small mb-0">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product._id}>
                        <td className="fw-semibold">{product.title}</td>
                        <td>{product.category}</td>
                        <td>${Number(product.price).toFixed(2)}</td>
                        <td>{product.stock}</td>
                        <td className="text-end">
                          <button
                            type="button"
                            className="btn btn-outline-primary btn-sm me-2"
                            onClick={() => handleEdit(product)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleDelete(product._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <h5 className="fw-bold mb-3">Customer Orders ({allOrders.length})</h5>
          <div className="table-responsive">
            <table className="table table-hover align-middle small mb-0">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {allOrders.map((order) => (
                  <tr key={order._id}>
                    <td>{order._id}</td>
                    <td>{order.user?.name || 'Customer'}</td>
                    <td>${Number(order.totalAmount).toFixed(2)}</td>
                    <td>
                      <select
                        className="form-select form-select-sm"
                        style={{ maxWidth: '150px' }}
                        value={order.status}
                        onChange={(e) =>
                          dispatch(updateOrderStatus({ id: order._id, status: e.target.value }))
                        }
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
