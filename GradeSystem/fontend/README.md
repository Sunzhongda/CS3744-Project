# Student Achievement Management System

A React-based web application for managing student exam achievements, supporting role-based access (Student, Teacher, Administrator) with different functionalities.

## Features

- **Role-based Access Control**: Different interfaces and permissions for Student, Teacher, Administrator roles
- **Exam Management**: Create, edit, delete exams (Administrator)
- **Grade Tracking**: View and manage exam grades (Student, Teacher)
- **Reservation System**: Students can register for available exams
- **Data Visualization**: Grade distribution charts using D3.js
- **User Management**: Manage teacher accounts (Administrator)

## Tech Stack

- **Frontend**:
  - React 17
  - Ant Design (antd) for UI components
  - D3.js for data visualization
  - React Router v6 for navigation
  - Moment.js for date handling

- **Package Management**:
  - npm

## Project Structure

```
src/
├── commpont/          # Common components
│   ├── Header.js      # Role-specific headers
│   ├── Menu.js        # Role-specific menus
│   └── Footer.js      # Common footer
├── page/              # Page components
│   ├── Home.js        # Student home/reservation page
│   ├── Reserved.js    # Student grade management
│   ├── Teacher/       # Teacher pages
│   └── Administrator/ # Administrator pages
├── style.css          # Global styles
└── commpont/util.js   # Utility functions (e.g., backend URL)
```

## Key Components

1. **Headers**: Role-specific headers (`Header.js`, `AdministratorHeader.js`, etc.) with authentication checks
2. **Exam Management**: CRUD operations for exams in `Administrator/Exam.js`
3. **Grade Visualization**: D3.js-based chart in `Reserved.js`
4. **User Management**: Teacher account management in `Administrator/Teacher.js`
5. **Exam Reservation**: Student exam registration system in `Home.js`

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```

## Usage

1. Login with appropriate credentials for your role
2. Depending on your role, you'll have access to different features:
   - **Student**: View available exams, register for exams, view grades, see grade distribution charts
   - **Teacher**: Modify personal information
   - **Administrator**: Manage exams, manage teacher accounts

## Notes

- The application uses local storage for authentication state
- Backend API URL is configured in `commpont/util.js`
- Date formatting and validation are handled with custom functions and Moment.js
- Form validation is implemented for all data entry operations

## Available Scripts

In the project directory, you can run:

- `npm start`: Runs the app in development mode
- `npm build`: Builds the app for production
- `npm test`: Launches the test runner
- `npm eject`: Exposes configuration files
```