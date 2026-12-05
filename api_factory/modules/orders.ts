import { GATEWAY_ENDPOINT_WITH_AUTH } from '../axios.config';

export const orders_api = {
  payoutAudit: (id: string) => {
    return GATEWAY_ENDPOINT_WITH_AUTH.get(`/orders/${id}/payout-audit`);
  },

  /** Remove items a shop could not supply: refunds the customer and reduces the vendor payout. */
  adjustUnavailable: (id: string, adjustments: Array<{ name: string; quantity: number }>, refundAmount?: number, vendorAmount?: number) => {
    return GATEWAY_ENDPOINT_WITH_AUTH.post(`/orders/${id}/adjust-unavailable`, { adjustments, refundAmount, vendorAmount });
  },

  getOrders: () => {
    return GATEWAY_ENDPOINT_WITH_AUTH.get('/orders/mine');
  },
  
  getOrder: (id: string) => {
    return GATEWAY_ENDPOINT_WITH_AUTH.get(`/orders/${id}`);
  },

  createOrder: (payload: any) => {
    return GATEWAY_ENDPOINT_WITH_AUTH.post('/orders', payload);
  },

  /** Places an order on a customer's behalf, from the support desk. */
  placeForCustomer: (payload: {
    customerId: string;
    type: string;
    pickupLocation?: string;
    dropoffLocation?: string;
    runnerFee?: number;
    description?: string;
    notes?: string;
    estimatedItemCost?: number;
    recipientName?: string;
    recipientPhone?: string;
    urgency?: string;
    intendsToCreatePool?: boolean;
    items?: any[];
  }) => {
    return GATEWAY_ENDPOINT_WITH_AUTH.post('/orders/admin/place', payload);
  },

  /** Places a vendor/store order on a customer's behalf */
  placeVendorForCustomer: (payload: {
    customerId: string;
    vendorId: string;
    items: Array<{ productId: string; quantity: number }>;
    deliveryAddress?: string;
    recipientName?: string;
    recipientPhone?: string;
    notes?: string;
  }) => {
    return GATEWAY_ENDPOINT_WITH_AUTH.post('/orders/admin/place-vendor', payload);
  },

  updateOrderStatus: (id: string, status: string) => {
    return GATEWAY_ENDPOINT_WITH_AUTH.put(`/orders/${id}/status`, { status });
  },

  cancelOrder: (id: string) => {
    return GATEWAY_ENDPOINT_WITH_AUTH.put(`/orders/${id}/cancel`);
  },

  getErranderOrders: () => {
    return GATEWAY_ENDPOINT_WITH_AUTH.get('/orders/errander/available');
  },

  assignOrder: (id: string) => {
    return GATEWAY_ENDPOINT_WITH_AUTH.put(`/orders/${id}/assign`);
  },

  getAdminRecurringOrders: (page = 1, limit = 20) => {
    return GATEWAY_ENDPOINT_WITH_AUTH.get(`/recurring-orders/admin?page=${page}&limit=${limit}`);
  }
};
