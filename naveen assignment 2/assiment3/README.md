# Employee Dashboard React Application

A modern React application for managing employee data with dashboard view and employee form functionality.

## 🚀 Features

- **Dashboard**: Displays employee/user data fetched from external API
- **Employee Form**: Form for adding new employee information
- **Responsive Design**: Built with Bootstrap for mobile-first responsive design
- **React Router**: Navigation between pages
- **API Integration**: Fetches data from JSONPlaceholder API
- **Form Validation**: Client-side validation with error handling

## 📁 Project Structure

```
employee-dashboard/
├── public/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx      # Main dashboard with API data
│   │   ├── EmployeeForm.jsx   # Employee form component
│   │   └── Navbar.jsx         # Navigation component
│   ├── App.jsx                # Main app with routing
│   └── main.jsx              # App entry point
├── index.html
├── package.json
└── vite.config.js
```

## 🛠️ Technologies Used

- **React 18**: Modern React with functional components and hooks
- **React Router Dom 6**: Client-side routing
- **Bootstrap 5**: CSS framework for styling
- **Vite**: Fast build tool and development server
- **JavaScript ES6+**: Modern JavaScript features

## 📋 Components Overview

### Dashboard Component
- Fetches user data from `https://jsonplaceholder.typicode.com/users`
- Displays data in responsive card layout
- Shows loading spinner and error handling
- Includes user ID, name, email, phone, company, and city

### Employee Form Component
- Form fields: Name, Designation, Location, Salary
- Client-side validation with error messages
- Form data logged to console on submission

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher) - Download from https://nodejs.org/
- npm (comes with Node.js)

### Installation Steps

1. **Install Node.js** (if not already installed):
   - Go to https://nodejs.org/
   - Download and install the LTS version
   - Restart your terminal after installation

2. **Install project dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   - Navigate to `http://localhost:5173`
   - The app will automatically reload when you make changes

## 📝 Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Builds the app for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint for code quality

## 🔗 API Integration

The dashboard fetches employee data from:
```
https://jsonplaceholder.typicode.com/users
```

## 💡 Usage Notes

- Employee form submissions are logged to browser console (F12 > Console)
- All components use modern React hooks (useState, useEffect)
- Bootstrap classes provide responsive styling
- Error handling and loading states are implemented
- Success notification after submission
- Reset functionality

### Navbar Component
- Responsive navigation bar
- Links to Home (Dashboard) and Employee Form
- Bootstrap styling with mobile hamburger menu

## 🚦 Routes

- `/` - Dashboard (Home) page
- `/form` - Employee Form page

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. **Clone/Download the project**
   ```bash
   cd employee-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎯 Usage

1. **Dashboard Page**: 
   - View employee data fetched from external API
   - Browse through employee cards with contact information

2. **Employee Form Page**:
   - Fill out the form with employee details
   - Submit form (data will be logged to browser console)
   - View form validation messages

## 🔍 Development Notes

- Form submissions are logged to the browser console (F12 to view)
- API data is fetched from JSONPlaceholder (demo API)
- Bootstrap icons are referenced but not included (can be added if needed)
- Responsive design works on desktop, tablet, and mobile devices

## 🚀 Deployment

Build the project for production:

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.