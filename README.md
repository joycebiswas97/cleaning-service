# Cleaning Service Web Application

A modern, responsive landing page for a professional cleaning service company, built with React, Vite, and Tailwind CSS.

## 🚀 Features

- **Modern UI:** Clean, trustworthy, and aesthetic design using Tailwind CSS.
- **Responsive Layout:** fully functional across mobile, tablet, and desktop devices.
- **Dynamic Hero Section:** Engaging landing area with overlapping text, service statistics, and call-to-action buttons.
- **Fast Performance:** Powered by Vite for lightning-fast development, hot module replacement (HMR), and optimized production builds.

## 🛠️ Technology Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) & Vanilla CSS Modules
- **Icons:** [React Icons](https://react-icons.github.io/react-icons/)

## 🏃‍♂️ Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need Node.js and npm (Node Package Manager) installed on your system.

### Installation

1. Clone the repository to your local machine.
2. Navigate to the project directory:
   ```bash
   cd Cleaning_Service
   ```
3. Install the project dependencies:
   ```bash
   npm install
   ```

### Running the Development Server

To start the local development server:

```bash
npm run dev
```

The application will typically be accessible at `http://localhost:5173`. The server features Hot Module Replacement (HMR), meaning your browser will automatically update when you save changes.

### Building for Production

To create an optimized production build:

```bash
npm run build
```

This will generate a `dist` directory with your minified and optimized application, ready to be deployed.
To test the production build locally, you can run:

```bash
npm run preview
```

## 📁 Project Structure

- `src/components/`: Contains reusable React components (e.g., `Hero.jsx`, `Navbar.jsx`).
- `src/assets/`: Static assets such as images and icons used in the application.
- `src/index.css`: Global CSS and Tailwind CSS directives.
- `src/App.jsx`: The root component that renders the application structure.

## 📝 Scripts

- `npm run dev`: Starts the Vite development server.
- `npm run build`: Bundles the app for production.
- `npm run preview`: Previews the production build locally.
- `npm run lint`: Runs ESLint to find and fix problems in the code.
