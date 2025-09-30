class ApiClient {
  private baseURL = 'http://localhost:3001/api';
  private token = '';

  setToken(token: string) {
    this.token = token;
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
      },
      ...options,
    };

    const response = await fetch(url, config);
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'API request failed');
    }

    return response.json();
  }

  // Dashboard
  getDashboardStats() {
    return this.request('/dashboard/stats');
  }

  getRecentOrders() {
    return this.request('/dashboard/recent-orders');
  }

  // Orders
  getOrders(filters?: { status?: string; search?: string }) {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.search) params.append('search', filters.search);
    
    return this.request(`/orders?${params.toString()}`);
  }

  createOrder(order: any) {
    return this.request('/orders', {
      method: 'POST',
      body: JSON.stringify(order),
    });
  }

  updateOrder(id: string, updates: any) {
    return this.request(`/orders/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  deleteOrder(id: string) {
    return this.request(`/orders/${id}`, {
      method: 'DELETE',
    });
  }

  // Staff
  getStaff() {
    return this.request('/staff');
  }

  createStaff(staff: any) {
    return this.request('/staff', {
      method: 'POST',
      body: JSON.stringify(staff),
    });
  }

  updateStaff(id: string, updates: any) {
    return this.request(`/staff/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  deleteStaff(id: string) {
    return this.request(`/staff/${id}`, {
      method: 'DELETE',
    });
  }

  // File upload
  async uploadReport(orderId: string, file: File) {
    const formData = new FormData();
    formData.append('report', file);

    const response = await fetch(`${this.baseURL}/upload/report/${orderId}`, {
      method: 'POST',
      headers: {
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
      },
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Upload failed');
    }

    return response.json();
  }

  // Analytics
  getAnalytics() {
    return this.request('/analytics');
  }
}

export const api = new ApiClient();