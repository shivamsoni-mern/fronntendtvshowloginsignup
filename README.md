# TV Show Explorer

A modern, responsive web application for exploring television shows with detailed information, episode guides, and real-time search functionality. Built with Next.js, React, Tailwind CSS, and axios for REST API integration.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Project](#running-the-project)
- [Project Structure](#project-structure)
- [API Information](#api-information)
- [Authentication](#authentication)
- [Environment Variables](#environment-variables)

## 🎯 Project Overview

TV Show Explorer is a Proof of Concept (POC) demonstrating front-end development skills including:
- REST API integration with axios
- Dynamic data rendering and state management
- Responsive UI design with Tailwind CSS
- Authentication and authorization
- Error handling and loading states
- Modern development practices

## ✨ Features

### Phase 1: Authentication ✓
- User Login with credential validation
- User Signup with form validation
- JWT token-based authentication
- Protected routes and middleware
- Beautiful, responsive auth pages

### Phase 2: TV Show Explorer (Upcoming)
- Landing page with TV show grid
- Real-time search with debounce
- Detailed show information in modal
- Episode guide with accordion expansion
- Loading states and skeleton loaders
- Image fallback handling
- Fully responsive design

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14.2.4
- **UI Library**: React 18
- **Styling**: Tailwind CSS 4
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **Language**: TypeScript
- **Form Validation**: Custom validators

### API Integration
- **Auth API**: Local REST endpoint (http://localhost:5000/api)
- **TV Shows API**: TVmaze API (https://api.tvmaze.com)

## 📦 Prerequisites

Before you begin, ensure you have:
- Node.js (v18 or higher)
- npm or yarn package manager
- A local backend server running on `http://localhost:5000/api` with:
  - `POST /auth/login` endpoint
  - `POST /auth/signup` endpoint

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tv-show-explorer
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
   NEXT_PUBLIC_TVMAZE_API_URL=https://api.tvmaze.com
   ```

## 🏃 Running the Project

### Development Mode
```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:3000`

### Production Build
```bash
npm run build
npm start
# or
yarn build
yarn start
```

### Linting
```bash
npm run lint
```

## 📁 Project Structure

```
tv-show-explorer/
├── src/
│   ├── app/                          # Next.js app directory
│   │   ├── (unauthenticated)/        # Public routes
│   │   │   ├── login/                # Login page
│   │   │   ├── signup/               # Signup page
│   │   │   └── layout.tsx            # Unauthenticated layout
│   │   ├── (authenticated)/          # Protected routes
│   │   │   ├── home/                 # Home/Dashboard page
│   │   │   └── layout.tsx            # Authenticated layout with Header
│   │   ├── globals.css               # Global styles
│   │   ├── layout.tsx                # Root layout
│   │   └── providers.tsx             # Redux provider
│   ├── components/                   # Reusable React components
│   │   ├── ui/                       # UI components
│   │   │   ├── Button.tsx            # Button component
│   │   │   ├── Input.tsx             # Input component
│   │   │   ├── Card.tsx              # Card component
│   │   │   └── Spinner.tsx           # Loading spinner
│   │   └── Header.tsx                # Navigation header
│   ├── services/                     # API service functions
│   │   ├── authService.ts            # Authentication endpoints
│   │   └── tvShowService.ts          # TV show endpoints
│   ├── store/                        # Redux store
│   │   ├── slices/
│   │   │   └── authSlice.ts          # Auth reducer
│   │   ├── hooks.ts                  # Redux hooks
│   │   └── store.ts                  # Store configuration
│   ├── utils/                        # Utility functions
│   │   ├── axios/                    # Axios interceptors & handlers
│   │   │   ├── authInterceptor.ts    # Token injection interceptor
│   │   │   ├── successHandler.ts     # Response success handler
│   │   │   ├── serverErrorHandler.ts # Server-side error handler
│   │   │   └── clientErrorHandler.ts # Client-side error handler
│   │   ├── constant.ts               # Constants
│   │   ├── middleware-services.ts    # JWT utilities
│   │   └── CommonService.ts          # Common utilities
│   ├── lib/                          # Library functions
│   │   ├── types.ts                  # TypeScript type definitions
│   │   └── utils.ts                  # Helper utilities
│   └── middleware.ts                 # Next.js middleware
├── .env.local                        # Environment variables
├── .gitignore                        # Git ignore rules
├── package.json                      # Dependencies
├── tsconfig.json                     # TypeScript config
├── tailwind.config.ts                # Tailwind config
├── next.config.js                    # Next.js config
└── README.md                         # This file
```

## 📡 API Information

### Authentication Endpoints

**Base URL**: `http://localhost:5000/api`

#### Login
- **Endpoint**: `POST /auth/login`
- **Request Body**:
  ```json
  {
    "email": "shivam@gmail.com",
    "password": "123456"
  }
  ```
- **Response** (Success):
  ```json
  {
    "success": true,
    "token": "eyJhbGc...",
    "user": {
      "id": "6a34e603e44fbb88b8501d97",
      "name": "shivam",
      "email": "shivam@gmail.com",
      "createdAt": "2026-06-19T06:47:31.909Z"
    }
  }
  ```

#### Signup
- **Endpoint**: `POST /auth/signup`
- **Request Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securePassword123"
  }
  ```
- **Response**: Same as login

### TV Shows Endpoints

**Base URL**: `https://api.tvmaze.com`

#### Search Shows
- **Endpoint**: `GET /search/shows?q={query}`
- **Response**: Array of shows with search score

#### Get Show Details
- **Endpoint**: `GET /shows/{id}`
- **Response**: Show object with all details

#### Get Episodes
- **Endpoint**: `GET /shows/{id}/episodes`
- **Response**: Array of episodes organized by season

## 🔐 Authentication

### How It Works

1. User submits login/signup credentials
2. Server validates and returns JWT token
3. Token is automatically stored in HTTP-only cookies
4. Axios interceptor automatically adds token to all requests
5. Middleware protects routes that require authentication
6. Token expiration is checked and handled

### Demo Credentials

For testing purposes:
- **Email**: `shivam@gmail.com`
- **Password**: `123456`

## 🔧 Environment Variables

### `.env.local`

```env
# Local Auth API
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api

# TVmaze API (Public)
NEXT_PUBLIC_TVMAZE_API_URL=https://api.tvmaze.com
```

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🎨 Design Patterns

### UI Components
All components use Tailwind CSS for styling with consistent:
- Color scheme (gray-900 primary, orange-500 accent)
- Spacing and padding scales
- Border radius and shadows
- Hover and active states

### State Management
Redux Toolkit is used for:
- User authentication state
- Global error handling
- Loading states

### Error Handling
Comprehensive error handling with:
- Try-catch blocks
- Error boundary patterns
- User-friendly error messages
- Error logging

## 🚀 Next Steps

1. Implement TV show grid with pagination
2. Add real-time search with debounce
3. Create detailed show modal
4. Build episode accordion component
5. Add image optimization and fallbacks
6. Implement loading skeletons
7. Add analytics and logging

## 📄 License

This project is part of a technical assessment and demonstration.

## 👨‍💻 Author

Created as a production-level TV Show Explorer application.

---

**Note**: This application requires a backend server running locally with authentication endpoints. Make sure your local server is running on `http://localhost:5000/api` before starting the application.
