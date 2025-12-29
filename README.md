# AI-Assisted E-commerce Platform

A complete full-stack e-commerce platform with an integrated AI chatbot, built with Spring Boot and Angular.

## 🚀 Features

### Client Features
- Browse products by category
- Search products
- Add to cart (no login required)
- Guest checkout
- AI-powered chatbot for product recommendations

### Agent Features
- View pending orders
- Confirm or cancel orders
- View order details

### Admin Features
- Dashboard with statistics
- Product management (CRUD)
- Category management (CRUD)
- Order management
- User management (role assignment)
- View chatbot conversations

## 🛠️ Technology Stack

### Backend
- Java 17
- Spring Boot 3.2.1
- Spring Security + JWT
- Spring Data JPA
- MySQL
- Maven

### Frontend
- Angular 19 (Standalone Components)
- TypeScript
- CSS3 with modern design system

## 📋 Prerequisites

- Java 17+
- Node.js 18+
- MySQL 8.0+
- Maven 3.8+

## 🔧 Setup Instructions

### 1. Database Setup

```sql
CREATE DATABASE ecommerce_db;
```

### 2. Backend Setup

```bash
cd ecommerce-backend

# Update database credentials in src/main/resources/application.yml if needed

# Run the application
mvn spring-boot:run
```

The backend will start at `http://localhost:8080`

### 3. Frontend Setup

```bash
cd ecommerce-frontend

# Install dependencies
npm install

# Run the application
ng serve
```

The frontend will start at `http://localhost:4200`

## 👤 Demo Accounts

| Username | Password | Role |
|----------|----------|------|
| admin | admin123 | ADMIN |
| agent | agent123 | AGENT |
| client | client123 | CLIENT |

## 📡 API Endpoints

### Public Endpoints
- `GET /api/products` - List all products
- `GET /api/products/{id}` - Get product by ID
- `GET /api/categories` - List all categories
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/orders/create` - Create order (guest allowed)
- `POST /api/chat` - Send message to chatbot
- `GET /api/cart` - Get cart

### Protected Endpoints (Agent/Admin)
- `GET /api/orders/pending` - Get pending orders
- `PUT /api/orders/{id}/confirm` - Confirm order
- `PUT /api/orders/{id}/cancel` - Cancel order

### Admin Only
- `GET /api/admin/dashboard` - Get statistics
- `GET /api/admin/users` - List users
- `POST /api/products` - Create product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product

## 💬 Chatbot Features

The AI chatbot can:
- Greet users and provide help
- Answer product-related questions
- Suggest products by category
- Guide users through ordering
- Provide friendly responses

Example queries:
- "Hello" - Get a greeting
- "Show me electronics" - Get electronics products
- "Recommend something" - Get popular recommendations
- "Help" - Get assistance

## 📁 Project Structure

```
ecommerce-platform/
├── ecommerce-backend/
│   ├── src/main/java/com/example/ecommerce/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── dto/
│   │   ├── entities/
│   │   ├── repository/
│   │   ├── security/
│   │   └── service/
│   └── src/main/resources/
│       └── application.yml
│
└── ecommerce-frontend/
    └── src/app/
        ├── core/
        │   ├── guards/
        │   ├── interceptors/
        │   └── services/
        ├── models/
        ├── pages/
        │   ├── admin/
        │   ├── agent/
        │   └── [client pages]
        └── shared/
            ├── chatbot/
            ├── header/
            └── footer/
```

## 🎨 Design Features

- Modern gradient-based design
- Responsive layout
- Floating chatbot widget
- Animated transitions
- CSS custom properties for theming

## 📝 Notes

- This is a university module project
- No real payment gateway (simulated)
- AI chatbot uses keyword-based logic (not real AI)
- Guest checkout is supported

## 📄 License

This project is for educational purposes.
