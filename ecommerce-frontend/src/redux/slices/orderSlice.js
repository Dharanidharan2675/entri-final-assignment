import { createSlice } from '@reduxjs/toolkit';
import {
  placeOrder,
  fetchMyOrders,
  fetchAllOrders,
  updateOrderStatus
} from '../thunks/orderThunks';

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    orders: [],
    allOrders: [],
    loading: false,
    error: null,
    lastOrder: null
  },
  reducers: {
    clearOrderState: (state) => {
      state.error = null;
      state.lastOrder = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.lastOrder = action.payload;
        state.orders.unshift(action.payload);
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchMyOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchMyOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchAllOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.allOrders = action.payload;
      })
      .addCase(fetchAllOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const idx = state.allOrders.findIndex((o) => o._id === action.payload._id);
        if (idx !== -1) {
          state.allOrders[idx].status = action.payload.status;
        }
      });
  }
});

export const { clearOrderState } = orderSlice.actions;
export default orderSlice.reducer;
