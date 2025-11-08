# EZZY International Open University - Student Portal

**Your Future... Our Mission**

A modern, responsive web application for EZZY International Open University students in Abuja, Nigeria. Built with React, TypeScript, and Tailwind CSS.

## 🌟 Features

- **Secure Authentication** - Student ID and password-based login
- **Responsive Dashboard** - Overview of academic status and quick access to services
- **Modern UI Components** - Consistent, accessible design system
- **Mobile-First Design** - Optimized for all device sizes
- **Service Integration** - Access to school fees, accommodation, library, and more

## 🚀 Technology Stack

- **Frontend**: React 19 with TypeScript
- **Styling**: Tailwind CSS with custom theme
- **Routing**: React Router v7
- **Icons**: Lucide React
- **Build Tool**: Vite 7
- **State Management**: React Context API

## 📦 Installation

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone <your-repository-url>
cd ezzy-student-portal
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Design System

### Colors

- **Primary**: Green (#5FAE45) - Main brand color
- **Success**: Green (#10B981) - Success states
- **Warning**: Orange (#F59E0B) - Warning states
- **Error**: Red (#EF4444) - Error states
- **Info**: Blue (#3B82F6) - Information states

### Typography

- **Font Family**: Lato (Google Fonts)
- **Sizes**: 12px to 30px with responsive scaling
- **Weights**: 300, 400, 500, 600, 700, 900

### Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 📱 Features Overview

### Current Features
- ✅ Authentication System
- ✅ Dashboard Overview
- ✅ Student Information Display
- ✅ Academic Stats (School Fees, Accommodation, Course Registration)
- ✅ Notice Board
- ✅ Responsive Navigation
- ✅ Profile Management
- ✅ Logout Functionality

### Upcoming Features
- 🔄 School Fees Management
- 🔄 Accommodation Booking
- 🔄 Library Services
- 🔄 Course Registration
- 🔄 Document Management
- 🔄 Help & Support System

## 🔐 Demo Credentials

For development/demo purposes:
- **Student ID**: `UISVM1074`
- **Password**: `password123`

## 🌐 Deployment

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your GitHub repository to Netlify
3. Netlify will automatically detect the build settings from `netlify.toml`
4. Deploy!

Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## 📂 Project Structure

```
src/
├── components/
│   ├── ui/              # Reusable UI components
│   ├── layout/          # Layout components
│   ├── features/        # Feature-specific components
│   └── forms/           # Form components
├── pages/               # Page components
├── contexts/            # React contexts
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
├── types/               # TypeScript type definitions
└── styles/              # Global styles
```

## 🤝 Contributing

1. Follow the established code style
2. Write tests for new components
3. Update documentation
4. Ensure responsive design
5. Test accessibility compliance

## 📄 License

This project is developed for EZZY International Open University, Abuja, Nigeria.

## 📞 Support

For technical support or questions, contact the development team or refer to the Help & Support section in the portal.

---

**EZZY International Open University** - *Your Future... Our Mission*
