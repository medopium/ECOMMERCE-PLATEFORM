import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';
import { agentGuard } from './core/guards/agent.guard';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
    },
    {
        path: 'product/:id',
        loadComponent: () => import('./pages/product-detail/product-detail.component').then(m => m.ProductDetailComponent)
    },
    {
        path: 'cart',
        loadComponent: () => import('./pages/cart/cart.component').then(m => m.CartComponent)
    },
    {
        path: 'checkout',
        loadComponent: () => import('./pages/checkout/checkout.component').then(m => m.CheckoutComponent)
    },
    {
        path: 'login',
        loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
    },
    {
        path: 'register',
        loadComponent: () => import('./pages/register/register.component').then(m => m.RegisterComponent)
    },
    {
        path: 'orders',
        loadComponent: () => import('./pages/my-orders/my-orders.component').then(m => m.MyOrdersComponent)
    },
    // Agent routes
    {
        path: 'agent',
        canActivate: [agentGuard],
        children: [
            {
                path: 'orders',
                loadComponent: () => import('./pages/agent/pending-orders/pending-orders.component').then(m => m.PendingOrdersComponent)
            },
            {
                path: 'orders/:id',
                loadComponent: () => import('./pages/agent/order-detail/order-detail.component').then(m => m.OrderDetailComponent)
            }
        ]
    },
    // Admin routes
    {
        path: 'admin',
        canActivate: [adminGuard],
        children: [
            {
                path: '',
                loadComponent: () => import('./pages/admin/dashboard/dashboard.component').then(m => m.DashboardComponent)
            },
            {
                path: 'products',
                loadComponent: () => import('./pages/admin/products/products.component').then(m => m.ProductsComponent)
            },
            {
                path: 'categories',
                loadComponent: () => import('./pages/admin/categories/categories.component').then(m => m.CategoriesComponent)
            },
            {
                path: 'orders',
                loadComponent: () => import('./pages/admin/orders/orders.component').then(m => m.OrdersComponent)
            },
            {
                path: 'users',
                loadComponent: () => import('./pages/admin/users/users.component').then(m => m.UsersComponent)
            },
            {
                path: 'conversations',
                loadComponent: () => import('./pages/admin/conversations/conversations.component').then(m => m.ConversationsComponent)
            }
        ]
    },
    {
        path: '**',
        redirectTo: ''
    }
];
