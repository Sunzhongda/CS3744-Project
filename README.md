# Student Achievement Management System

## App Description and Purpose
The Student Achievement Management System is a web-based application designed to streamline the management of student academic records, exams, and grades. It supports role-based access control, enabling administrators, teachers, students, and conserje (janitorial/staff) to interact with the system based on their specific permissions. The platform aims to simplify educational data management, enhance transparency in academic progress, and provide data visualization for better insights into student performance.


## Installation and Setup Instructions

### Prerequisites
- Node.js (v14+) and npm (v6+)
- MySQL database
- Git

### Backend Setup
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd czxczxc/backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables (create a `.env` file in the backend directory):
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=your_mysql_username
   DB_PASS=your_mysql_password
   DB_NAME=student_achievement_db
   JWT_SECRET=your_jwt_secret_key
   ```

4. Initialize the database (using Knex migrations - adjust based on your schema):
   ```bash
   npx knex migrate:latest
   ```

5. Start the backend server (with auto-reload via nodemon):
   ```bash
   npm start
   ```
   The backend will run on `http://localhost:5000`.


### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd ../fontend  # Note: Correct directory name if "fontend" is a typo for "frontend"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure the backend URL (update `back_url` in `src/commpont/util.js` to match your backend server):
   ```javascript
   export const back_url = "http://localhost:5000";
   ```

4. Start the frontend development server:
   ```bash
   npm start
   ```
   The frontend will run on `http://localhost:3000`.


## Feature List with Screenshots

### 1. User Authentication
- **Login/Register**: Secure user authentication with JWT-based session management.
- **Role-Based Access**: Dedicated interfaces for students, teachers, administrators, and conserje.

  *Screenshot Placeholder: Login page with fields for username/password and role selection.*


### 2. Student Dashboard
- **Grade Tracking**: View grades for past and current exams.
- **Performance Visualization**: Interactive charts (using D3.js) to visualize exam score distribution.

  *Screenshot Placeholder: Student dashboard showing a bar chart of exam scores.*
![Examination Score Distribution](img/exam.png)
![Exam Grades](img/grades.png)


### 3. Teacher Tools
- **Exam Management**: Create and edit exam details (dates, subjects).
- **Grade Entry**: Input and update student grades for assigned exams.

  *Screenshot Placeholder: Teacher grade entry form with exam and student dropdowns.*
![Exam Management](img/teacher_01.png)
![Grade Entry](img/teacher_02.png)

### 4. Administrator Features
- **User Management**: Create/edit/delete student, teacher, and staff accounts.
- **Subject & Exam Oversight**: Manage academic subjects and exam schedules.
- **Grade Monitoring**: View aggregated grade data across all students/classes.

  *Screenshot Placeholder: Admin dashboard with tabs for managing users, subjects, and exams.*
![User Management-Student](img/ad_01.png)
![User Management-Teacher](img/ad_02.png)
![Subject Management](img/ad_03.png)
![Classroom Management](img/ad_04.png)
![Exam Management](img/ad_05.png)
![Grades Management](img/ad_06.png)

### 5. Conserje Acces
- **Limited View**: Restricted access to relevant facility or non-academic student data (customizable based on requirements).


## Technology Stack Used

### Frontend
- **Framework**: React.js (v17+)
- **Routing**: React Router (v6)
- **UI Library**: Ant Design
- **Data Visualization**: D3.js, Recharts
- **HTTP Client**: Axios
- **Build Tool**: Create React App


### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **ORM**: Knex.js
- **Authentication**: JSON Web Tokens (JWT), bcrypt
- **Dev Tools**: Nodemon (auto-reload), dotenv (environment variables)
- **Middleware**: CORS, body-parser, formidable (file handling)


## Demo Video
*Note: A 1–2 minute demo video would showcase the following:*
1. User login for different roles (student, teacher, admin).
2. Student workflow: Viewing grades and interacting with the performance chart.
3. Teacher workflow: Creating an exam and entering student grades.
4. Admin workflow: Adding a new student and assigning a subject.

*Host the video on YouTube/Vimeo and embed the link here:*
![Demo Video](img/video.mp4)


## Future Development Roadmap
1. **Mobile Responsiveness**: Optimize the UI for mobile devices.
2. **Advanced Analytics**: Add predictive analytics for student performance trends.
3. **File Uploads**: Allow bulk grade import/export via CSV/Excel.
4. **Notifications**: Email/SMS alerts for exam deadlines and grade updates.
5. **Parent Portal**: A dedicated interface for parents to view their child’s progress.
6. **Integration**: Connect with school management systems (e.g., attendance tracking).


