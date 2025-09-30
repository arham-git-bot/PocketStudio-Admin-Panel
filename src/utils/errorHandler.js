export class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

export const handleApiError = (error) => {
  if (error instanceof ApiError) {
    return {
      message: error.message,
      status: error.status,
      data: error.data,
    };
  }

  if (error.message.includes('Failed to fetch')) {
    return {
      message: 'Network error. Please check your internet connection.',
      status: 0,
      data: null,
    };
  }

  return {
    message: error.message || 'An unexpected error occurred',
    status: 500,
    data: null,
  };
};

export const getErrorMessage = (error) => {
  const errorInfo = handleApiError(error);

  switch (errorInfo.status) {
    case 400:
      return 'Invalid request. Please check your input.';
    case 401:
      return 'Authentication required. Please log in.';
    case 403:
      return 'Access denied. You do not have permission.';
    case 404:
      return 'Resource not found.';
    case 422:
      return 'Validation error. Please check your input.';
    case 429:
      return 'Too many requests. Please try again later.';
    case 500:
      return 'Server error. Please try again later.';
    case 0:
      return 'Network error. Please check your connection.';
    default:
      return errorInfo.message;
  }
};