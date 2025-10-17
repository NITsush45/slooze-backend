# Slooze - Food Ordering Platform

A full-stack food ordering application built with NestJS backend and Next.js frontend.

## 🚀 Features

### Backend (NestJS)
- **User Authentication** - JWT-based authentication with role-based access
- **Restaurant Management** - CRUD operations for restaurants and menu items
- **Order Management** - Complete order lifecycle with status tracking
- **Payment Integration** - Support for multiple payment methods
- **Role-Based Access Control** - Admin, Manager, and Member roles
- **Swagger API Documentation** - Interactive API documentation

### Frontend (Next.js)
- **Modern UI/UX** - Beautiful, responsive design with animations
- **Real-time Order Tracking** - Live order status updates
- **User Authentication** - Login/register with JWT tokens
- **Restaurant Browsing** - Browse menus and place orders
- **Order Management** - View and manage orders with role-based actions

## 🛠 Tech Stack

### Backend
- **Framework**: NestJS
- **Database**: PostgreSQL (Production) / SQLite (Development)
- **Authentication**: JWT with Passport
- **ORM**: TypeORM
- **API Documentation**: Swagger
- **Validation**: Class Validator

### Frontend
- **Framework**: Next.js 15.5.5
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **State Management**: React Context

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Git

## 🚀 Quick Start

### Backend Setup

```bash
# Clone the repository
git clone https://github.com/NITsush45/slooze-backend.git
cd slooze-backend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Start development server
npm run start:dev

# The backend will be available at http://localhost:3001
# API documentation: http://localhost:3001/api
```

### Frontend Setup

```bash
# Clone the frontend repository
git clone https://github.com/your-username/slooze-frontend.git
cd slooze-frontend

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your backend URL

# Start development server
npm run dev

# The frontend will be available at http://localhost:3000
```

## ⚙️ Environment Variables

### Backend (.env)
```env
NODE_ENV=development
DATABASE_URL=sqlite:database.sqlite
JWT_SECRET=your-jwt-secret-key
FRONTEND_URL=http://localhost:3000
ENABLE_SEEDING=true
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## 🗄 Database Setup

### Development (SQLite)
The application uses SQLite by default for development. The database file (`database.sqlite`) will be created automatically.

### Production (PostgreSQL)
For production, use PostgreSQL with the connection string in the `DATABASE_URL` environment variable.

## 🎯 API Endpoints

### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login

### Restaurants
- `GET /restaurants` - Get all restaurants
- `GET /restaurants/:id` - Get restaurant details
- `POST /restaurants` - Create restaurant (Admin/Manager)

### Orders
- `GET /orders` - Get user's orders
- `POST /orders` - Create new order
- `GET /orders/:id` - Get order details
- `PATCH /orders/:id/cancel` - Cancel order
- `PATCH /orders/:id/confirm` - Confirm order (Admin/Manager)
- `PATCH /orders/:id/complete` - Complete order (Admin/Manager)

### Payment Methods
- `GET /payment-methods` - Get available payment methods

## 👥 User Roles

- **Member**: Can place orders, view own orders, cancel own orders
- **Manager**: Can manage restaurants, confirm orders, complete orders
- **Admin**: Full system access

## 📱 Usage

1. **Register/Login** - Create an account or login
2. **Browse Restaurants** - View available restaurants and menus
3. **Place Order** - Add items to cart and place order
4. **Track Order** - View order status in real-time
5. **Manage Orders** - Cancel orders or manage as admin

## 🔧 Development Scripts

### Backend
```bash
npm run start          # Start development server
npm run start:dev      # Start in watch mode
npm run start:prod     # Start production server
npm run build          # Build project
npm run test           # Run tests
npm run test:e2e       # Run e2e tests
```

### Frontend
```bash
npm run dev            # Start development server
npm run build          # Build project
npm run start          # Start production server
npm run lint           # Run ESLint
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request