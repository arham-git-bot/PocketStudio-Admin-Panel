import apiService from './api.js';

class AuthAPI {
  async login(credentials) {
    try {
      const response = await apiService.post('/auth/login', credentials);

      if (response.token) {
        apiService.setToken(response.token);
      }

      return response;
    } catch (error) {
      throw new Error(error.message || 'Login failed');
    }
  }

  async logout() {
    try {
      await apiService.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      apiService.setToken(null);
    }
  }

  async refreshToken() {
    try {
      const response = await apiService.post('/auth/refresh');

      if (response.token) {
        apiService.setToken(response.token);
      }

      return response;
    } catch (error) {
      apiService.handleUnauthorized();
      throw error;
    }
  }

  async forgotPassword(email) {
    return apiService.post('/auth/forgot-password', { email });
  }

  async resetPassword(token, newPassword) {
    return apiService.post('/auth/reset-password', {
      token,
      password: newPassword,
    });
  }

  async changePassword(currentPassword, newPassword) {
    return apiService.post('/auth/change-password', {
      currentPassword,
      newPassword,
    });
  }

  async verifyEmail(token) {
    return apiService.post('/auth/verify-email', { token });
  }

  async resendVerification(email) {
    return apiService.post('/auth/resend-verification', { email });
  }

  getCurrentUser() {
    return apiService.get('/auth/me');
  }

  isLoggedIn() {
    return !!apiService.getToken();
  }
}

export default new AuthAPI();