import type { AuthResponse, LoginRequest, RegisterRequest } from '@/types';

// Mock users database
const mockUsers = [
  {
    id: '1',
    username: 'Test User',
    email: 'test@example.com',
    password: 'password123',
  },
  {
    id: '2',
    username: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
  },
  {
    id: '3',
    username: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
  },
];

// Mock tokens storage
const generateToken = (userId: string): string => {
  return `mock_token_${userId}_${Date.now()}`;
};

export const mockAuthService = {
  login: async (credentials: LoginRequest): Promise<{ data: AuthResponse }> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const user = mockUsers.find(u => u.email === credentials.email);

    if (!user) {
      throw {
        response: {
          status: 401,
          data: {
            message: 'Email không tồn tại',
          },
        },
      };
    }

    if (user.password !== credentials.password) {
      throw {
        response: {
          status: 401,
          data: {
            message: 'Mật khẩu không chính xác',
          },
        },
      };
    }

    const token = generateToken(user.id);

    return {
      data: {
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
        },
      },
    };
  },

  register: async (data: RegisterRequest): Promise<{ data: AuthResponse }> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    if (data.password !== data.confirmPassword) {
      throw {
        response: {
          status: 400,
          data: {
            message: 'Mật khẩu không khớp',
          },
        },
      };
    }

    const existingUser = mockUsers.find(u => u.email === data.email);
    if (existingUser) {
      throw {
        response: {
          status: 400,
          data: {
            message: 'Email đã được đăng ký',
          },
        },
      };
    }

    const newUser = {
      id: String(mockUsers.length + 1),
      username: data.username,
      email: data.email,
      password: data.password,
    };

    mockUsers.push(newUser);
    const token = generateToken(newUser.id);

    return {
      data: {
        token,
        user: {
          id: newUser.id,
          username: newUser.username,
          email: newUser.email,
        },
      },
    };
  },

  getCurrentUser: async () => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));

    const token = sessionStorage.getItem('token');
    if (!token) {
      throw new Error('No token found');
    }

    // Mock: extract userId from token
    const userIdMatch = token.match(/mock_token_(\d+)_/);
    const userId = userIdMatch ? userIdMatch[1] : null;

    if (!userId) {
      throw new Error('Invalid token');
    }

    const user = mockUsers.find(u => u.id === userId);
    if (!user) {
      throw new Error('User not found');
    }

    return {
      data: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    };
  },
};
