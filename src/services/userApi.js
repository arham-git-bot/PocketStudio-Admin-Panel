import apiService from './api.js';

class UserAPI {
  async getUsers(params = {}) {
    return apiService.get('/users', params);
  }

  async getUserById(id) {
    return apiService.get(`/users/${id}`);
  }

  async createUser(userData) {
    return apiService.post('/users', userData);
  }

  async updateUser(id, userData) {
    return apiService.put(`/users/${id}`, userData);
  }

  async deleteUser(id) {
    return apiService.delete(`/users/${id}`);
  }

  async updateUserStatus(id, status) {
    return apiService.patch(`/users/${id}/status`, { status });
  }

  async getUserPermissions(id) {
    return apiService.get(`/users/${id}/permissions`);
  }

  async updateUserPermissions(id, permissions) {
    return apiService.put(`/users/${id}/permissions`, { permissions });
  }
}

export default new UserAPI();