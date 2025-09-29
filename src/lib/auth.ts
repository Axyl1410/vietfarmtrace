// Authentication types and utilities
export type UserRole = 'farmer' | 'enterprise';

export interface User {
    id: string;
    email: string;
    name: string;
    role: UserRole;
    avatar?: string;
    createdAt: string;
    farmInfo?: {
        name: string;
        area: number;
        crops: string[];
        location: string;
    };
    companyInfo?: {
        name: string;
        industry: string;
        size: string;
    };
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
}

// Mock authentication functions  
export const mockLogin = async (email: string, password: string): Promise<User> => {
    // In a real app, you would validate the password here
    console.log('Login attempt with password length:', password.length);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock user data based on email
    const isFarmer = email.includes('farmer') || email.includes('nongdan');

    const user: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name: isFarmer ? 'Nguyễn Văn A' : 'Công ty ABC',
        role: isFarmer ? 'farmer' : 'enterprise',
        avatar: '/logo.png',
        createdAt: new Date().toISOString(),
        ...(isFarmer ? {
            farmInfo: {
                name: 'Nông trại Xanh',
                area: 5.2,
                crops: ['Lúa', 'Rau cải', 'Cà chua'],
                location: 'Đồng Tháp, Việt Nam'
            }
        } : {
            companyInfo: {
                name: 'Công ty TNHH Nông sản Việt',
                industry: 'Nông nghiệp',
                size: '50-100 nhân viên'
            }
        })
    };

    return user;
};

export const mockRegister = async (userData: {
    email: string;
    password: string;
    name: string;
    role: UserRole;
    farmInfo?: {
        name: string;
        area: number;
        crops: string[];
        location: string;
    };
    companyInfo?: {
        name: string;
        industry: string;
        size: string;
    };
}): Promise<User> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    const user: User = {
        id: Math.random().toString(36).substr(2, 9),
        email: userData.email,
        name: userData.name,
        role: userData.role,
        avatar: '/logo.png',
        createdAt: new Date().toISOString(),
        ...(userData.role === 'farmer' ? { farmInfo: userData.farmInfo } : { companyInfo: userData.companyInfo })
    };

    return user;
};

export const mockLogout = async (): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500));
};

// Local storage helpers
export const saveUserToStorage = (user: User) => {
    if (typeof window !== 'undefined') {
        localStorage.setItem('vietfarmtrace_user', JSON.stringify(user));
    }
};

export const getUserFromStorage = (): User | null => {
    if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('vietfarmtrace_user');
        return stored ? JSON.parse(stored) : null;
    }
    return null;
};

export const removeUserFromStorage = () => {
    if (typeof window !== 'undefined') {
        localStorage.removeItem('vietfarmtrace_user');
    }
};
