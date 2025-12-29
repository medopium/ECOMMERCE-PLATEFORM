export interface User {
    id: number;
    username: string;
    email: string;
    roles: string[];
}

export interface LoginRequest {
    username: string;
    password: string;
}

export interface RegisterRequest {
    username: string;
    email: string;
    password: string;
}

export interface AuthResponse {
    token: string;
    type: string;
    id: number;
    username: string;
    email: string;
    roles: string[];
}

export interface Category {
    id: number;
    name: string;
    description: string;
    imageUrl: string;
}

export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    stock: number;
    active: boolean;
    categoryId: number;
    categoryName: string;
}

export interface CartItem {
    id: number;
    productId: number;
    productName: string;
    productImage: string;
    productPrice: number;
    quantity: number;
    subtotal: number;
}

export interface Cart {
    id: number;
    items: CartItem[];
    totalPrice: number;
    totalItems: number;
}

export interface OrderItem {
    id: number;
    productId: number;
    productName: string;
    productImage: string;
    quantity: number;
    price: number;
    subtotal: number;
}

export interface Order {
    id: number;
    orderDate: string;
    status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
    totalPrice: number;
    customerName: string;
    customerAddress: string;
    customerPhone: string;
    customerEmail: string;
    items: OrderItem[];
}

export interface OrderRequest {
    customerName: string;
    customerAddress: string;
    customerPhone: string;
    customerEmail: string;
    items: { productId: number; quantity: number }[];
    sessionId?: string;
}

export interface Message {
    id: number;
    content: string;
    sender: 'USER' | 'BOT';
    timestamp: string;
}

export interface Conversation {
    id: number;
    createdAt: string;
    sessionId: string;
    username: string;
    messages: Message[];
}

export interface ChatRequest {
    message: string;
    sessionId: string;
}

export interface ChatResponse {
    message: string;
    sender: 'USER' | 'BOT';
    timestamp: string;
    sessionId: string;
    suggestedProducts: Product[];
}

export interface DashboardStats {
    totalProducts: number;
    totalOrders: number;
    pendingOrders: number;
    totalUsers: number;
    totalCategories: number;
    totalConversations: number;
}
