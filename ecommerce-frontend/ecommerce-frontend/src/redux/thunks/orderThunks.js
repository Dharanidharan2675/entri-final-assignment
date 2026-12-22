import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../api/axiosInstance';

export const placeOrder = createAsyncThunk(
  'orders/place',
  async (orderPayload, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post('/orders', orderPayload);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Order placement failed');
    }
  }
);

export const fetchMyOrders = createAsyncThunk(
  'orders/fetchMyOrders',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get('/orders/my-orders');
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to load your orders');
    }
  }
);

export const fetchAllOrders = createAsyncThunk(
  'orders/fetchAllOrders',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get('/orders/all');
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to load orders');
    }
  }
);

export const updateOrderStatus = createAsyncThunk(
  'orders/updateStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.put(`/orders/${id}/status`, { status });
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update order status');
    }
  }
);
