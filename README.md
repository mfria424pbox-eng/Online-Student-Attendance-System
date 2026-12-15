# 🎓 Online Student Attendance System

**Partido State University**

A web-based application designed to manage, monitor, and organize student attendance records efficiently.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-blue?style=for-the-badge&logo=vercel)](https://online-student-attendance-system-zeta.vercel.app/)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github)](https://github.com/mfria424pbox-eng/Online-Student-Attendance-System)

---

## 📌 Table of Contents

1. [Project Overview](#-project-overview)
2. [Project Objectives](#-project-objectives)
3. [Features and Functionalities](#-features-and-functionalities)
4. [Technology Stack](#-technology-stack)
5. [System Architecture](#-system-architecture)
6. [Project Structure](#-project-structure)
7. [Database Design](#-database-design)
8. [Database Tables](#-database-tables)
9. [Installation Requirements](#-installation-requirements)
10. [Installation and Setup](#-installation-and-setup)
11. [Environment Variables](#-environment-variables)
12. [API Documentation](#-api-documentation)
13. [Security and Validation](#-security-and-validation)
14. [Deployment](#-deployment)
15. [System Screenshots](#-system-screenshots)
16. [Testing](#-testing)
17. [Changes from the Original Database Project](#-changes-from-the-original-database-project)
18. [Future Improvements](#-future-improvements)
19. [Developers](#-developers)
20. [Acknowledgment](#-acknowledgment)
21. [License](#-license)

---

## 📖 Project Overview

The **Online Student Attendance System** is a web-based application developed for Partido State University to improve the management and monitoring of student attendance records.

The system provides a centralized platform where authorized users can manage attendance information, monitor student attendance statuses, organize class schedules, and view attendance reports.

Instead of relying entirely on manual attendance recording, the application provides a more organized and accessible way to handle attendance-related information.

The project uses a full-stack architecture consisting of a React frontend, an Express backend API, and a PostgreSQL database hosted through Supabase.

## 🎯 Project Objectives

The main objectives of the project are:

- To develop an online platform for student attendance management.
- To organize and centralize student attendance records.
- To make attendance monitoring easier and more efficient.
- To provide different attendance status categories.
- To allow users to search, filter, and manage attendance information.
- To reduce the difficulties associated with manual attendance management.
- To apply full-stack web development and database management concepts.

## ✨ Features and Functionalities

### 1. Dashboard
- Provides access to the attendance management system.
- Displays attendance-related information and summaries.

### 2. Today
- Provides access to daily attendance information.

### 3. Class Management
- Provides navigation to class-related information.

### 4. Attendance Records
- Displays recorded student attendance.
- Provides attendance record filtering.
- Allows users to refresh attendance information.
- Provides an option to add attendance records.

### 5. Attendance Status
The system uses the following attendance categories:

- Present
- Late
- Absent
- Excused

### 6. Reports
- Provides access to attendance reports and summaries.

### 7. My Week
- Provides access to weekly attendance information.

### 8. Schedules
- Provides access to class scheduling information.

### 9. Admin
- Provides access to administrative functions.

### 10. Appearance Settings
- Light Mode
- Dark Mode
- Automatic Theme

---

## 💻 Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Vite | Frontend development and build tool |
| JavaScript | Application programming |
| HTML5 | Web page structure |
| CSS3 | Styling and layout |
| Node.js | Backend runtime environment |
| Express.js | REST API development |
| PostgreSQL | Relational database |
| Supabase | Hosted PostgreSQL database |
| Git | Version control |
| GitHub | Source code repository |
| Vercel | Web application hosting |

---

## 🏗️ System Architecture

The application follows a three-tier architecture.

### 1. Presentation Layer
The React frontend handles the user interface and user interactions.

### 2. Application Layer
The Node.js and Express backend processes requests, validates submitted information, and communicates with the database.

### 3. Database Layer
PostgreSQL, hosted through Supabase, stores student, class, instructor, schedule, and attendance information.

### System Request Flow

```text
       USER
         |
         v
   REACT FRONTEND
      (CLIENT)
         |
         | HTTP Requests
         v
   EXPRESS REST API
      (SERVER)
         |
         | SQL Queries
         v
   POSTGRESQL DATABASE
      (SUPABASE)
         |
         | Query Results
         v
   EXPRESS REST API
         |
         v
   REACT FRONTEND
         |
         v
   DISPLAY RESULTS
```

**Important:** The frontend communicates with the database through the Express API. Database credentials remain on the server and are not exposed in the React application.

---

## 📁 Project Structure

```text
Online-Student-Attendance-System/
│
├── client/
│   ├── public/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── server/
│   ├── index.js
│   ├── package.json
│   ├── package-lock.json
│   ├── .env.example
│   └── .gitignore
│
├── database/
│   ├── db_project.sql
│   ├── schema.sql
│   ├── seed.sql
│   └── supabase_schema.sql
│
├── docs/
│   └── screenshots/
│       ├── dashboard.png
│       ├── attendance-records.png
│       ├── add-attendance.png
│       ├── reports.png
│       └── mobile-view.png
│
├── .gitignore
└── README.md
```

*The folder structure above is the recommended documentation structure. Keep only files and folders that actually exist in your repository.*

---

## 🗄️ Database Design

The database is designed to organize student information, instructors, subjects, class offerings, schedules, and attendance records.

The original database uses MySQL. The deployed application uses PostgreSQL through Supabase.

### Database Name

`online_student_attendance`

### Database Tables

The database schema contains the following ten tables:

| No. | Table Name | Description |
|---|---|---|
| 1 | sections | Stores section information and year levels. |
| 2 | students | Stores student numbers, names, and section assignments. |
| 3 | instructors | Stores instructor information. |
| 4 | administrators | Stores administrator account information. |
| 5 | subjects | Stores subject codes, names, and units. |
| 6 | rooms | Stores classroom and building information. |
| 7 | class_offerings | Connects sections, subjects, instructors, school years, and semesters. |
| 8 | class_schedules | Stores class days, times, and room assignments. |
| 9 | attendance_sessions | Stores attendance sessions and dates. |
| 10 | attendance_records | Stores individual student attendance statuses and remarks. |

### Important Database Relationships

- Each section can have multiple students.
- Each section can have multiple class offerings.
- Each class offering is associated with a subject and instructor.
- Each class offering can have multiple schedules.
- Each schedule can have attendance sessions.
- Each attendance session can contain multiple attendance records.
- Each attendance record is associated with a student and an attendance session.

### Main Attendance Record Fields

| Field | Data Type | Description |
|---|---|---|
| attendance_id | INT | Primary key |
| session_id | INT | Attendance session reference |
| section_id | INT | Section reference |
| student_id | INT | Student reference |
| attendance_status | ENUM / VARCHAR with CHECK | Attendance status |
| remarks | VARCHAR(255) | Additional remarks |
| recorded_at | TIMESTAMP | Date and time recorded |

The attendance status is restricted to:

- Present
- Late
- Absent
- Excused

### Database Constraints

The database uses:

- Primary keys
- Foreign keys
- Unique constraints
- Indexes
- NOT NULL constraints
- CHECK constraints

These constraints help maintain data consistency and prevent invalid or duplicate records.

---

## ⚙️ Installation Requirements

Before running the application locally, make sure you have the following:

- Node.js
- npm (Node Package Manager)
- Git
- A code editor such as Visual Studio Code
- Access to the Supabase PostgreSQL database
- A modern web browser

---

## 🚀 Installation and Setup

### Step 1: Clone the Repository

Open your terminal and run:

```bash
git clone https://github.com/mfria424pbox-eng/Online-Student-Attendance-System.git
```

Navigate to the project:

```bash
cd Online-Student-Attendance-System
```

### Step 2: Install Frontend Dependencies

```bash
cd client
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Vite will display the local development URL in your terminal, usually:

```text
http://localhost:5173
```

### Step 3: Install Backend Dependencies

Open another terminal:

```bash
cd Online-Student-Attendance-System/server
npm install
```

### Step 4: Configure the Environment Variables

Create a `.env` file inside the `server` directory.

Use the `.env.example` file as a guide.

Add the required database connection information using your own Supabase credentials.

### Step 5: Configure the Database

1. Open your Supabase project.
2. Navigate to the SQL Editor.
3. Open `database/supabase_schema.sql`.
4. Execute the SQL statements.
5. Confirm that the required database tables exist.
6. Import the sample data if needed.

### Step 6: Start the Backend

Use the start command configured in `server/package.json`.

If the entry point is `index.js` and there is no start script, use:

```bash
node index.js
```

The local API port is determined by the server configuration, commonly port 5000.

### Step 7: Open the Application

Visit the frontend development URL in your browser.

```text
http://localhost:5173
```

Make sure the frontend API URL points to the running backend.

---

## 🔐 Environment Variables

The backend requires environment variables to connect securely to the database.

Example `server/.env.example`:

```env
PORT=5000
DATABASE_URL=your_supabase_database_connection_string
CLIENT_URL=http://localhost:5173
```

Example frontend environment configuration:

```env
VITE_API_URL=http://localhost:5000
```

For production, configure the frontend and backend environment variables in their respective Vercel projects.

**Security Notice:** Never upload actual passwords, database URLs, private keys, or other sensitive credentials to GitHub.

---

## 🔗 API Documentation

The Express backend provides REST API endpoints for communication between the frontend and database.

The following is the expected CRUD documentation format. Confirm the actual paths in `server/index.js` before treating these as the final API routes.

| HTTP Method | Example Endpoint | Purpose |
|---|---|---|
| GET | `/api/attendance-records` | Retrieve attendance records |
| GET | `/api/attendance-records/:id` | Retrieve one attendance record |
| POST | `/api/attendance-records` | Add an attendance record |
| PUT | `/api/attendance-records/:id` | Update an attendance record |
| DELETE | `/api/attendance-records/:id` | Delete an attendance record |

### HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Record successfully created |
| 204 | Record successfully deleted |
| 400 | Invalid request or validation error |
| 404 | Requested record not found |
| 500 | Internal server error |

---

## 🛡️ Security and Validation

The system follows important security and data management practices:

- Database credentials are stored in environment variables.
- SQL queries use parameterized values.
- Server-side validation is applied to submitted information.
- Record IDs are validated before database operations.
- Error messages shown to users are kept understandable.
- Sensitive database credentials are not stored in frontend code.
- User-submitted information is handled safely.

---

## 🌐 Deployment

The application uses Vercel for hosting and Supabase for its PostgreSQL database.

### Live Application

https://online-student-attendance-system-zeta.vercel.app/

### GitHub Repository

https://github.com/mfria424pbox-eng/Online-Student-Attendance-System

### Deployment Components

| Component | Platform | Purpose |
|---|---|---|
| Frontend | Vercel | Hosts the React application |
| Backend | Vercel | Hosts the Express API |
| Database | Supabase | Stores PostgreSQL data |
| Source Code | GitHub | Stores project files |

The frontend and backend must have correctly configured API and CORS settings to communicate successfully.

---

## 🖼️ System Screenshots

Screenshots of the actual application should be placed inside `docs/screenshots/`.

### Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### Attendance Records

![Attendance Records](docs/screenshots/attendance-records.png)

### Add Attendance

![Add Attendance](docs/screenshots/add-attendance.png)

### Reports

![Reports](docs/screenshots/reports.png)

### Mobile View

![Mobile View](docs/screenshots/mobile-view.png)

---

## 🧪 Testing

The application should be tested to ensure that its main functionalities work correctly.

| Test | Expected Result |
|---|---|
| Open the application | Dashboard loads successfully |
| View attendance records | Records are displayed |
| Search records | Matching records are displayed |
| Filter attendance status | Records match the selected status |
| Add attendance | New record is saved |
| Edit attendance | Updated information is saved |
| Delete attendance | Selected record is removed after confirmation |
| Invalid input | Validation message is displayed |
| Database connection | Backend successfully retrieves and saves data |
| Mobile display | Interface remains usable on smaller screens |

Only mark a test as passed after confirming it works in the deployed application.

---

## 🔄 Changes from the Original Database Project

The original database project was designed using MySQL. For deployment through Supabase, the database structure was converted to PostgreSQL.

The changes include:

- Converting MySQL auto-increment columns to PostgreSQL identity or serial columns.
- Converting MySQL ENUM definitions to suitable PostgreSQL constraints where needed.
- Adjusting SQL syntax to PostgreSQL.
- Updating database queries to use PostgreSQL parameter placeholders.
- Configuring the Express backend to connect to Supabase.
- Keeping the original database export for reference.

| Original Database | Updated Database |
|---|---|
| MySQL | PostgreSQL |
| MySQL auto-increment | PostgreSQL identity/serial |
| MySQL query placeholders | PostgreSQL `$1`, `$2`, etc. |
| Local database | Supabase-hosted database |

Document any additional table or column changes made during conversion and explain their reasons.

---

## 🔮 Future Improvements

Possible future enhancements include:

- More detailed attendance analytics.
- Export attendance reports to PDF or Excel.
- Improved student and instructor management.
- Advanced attendance search and filtering.
- Additional dashboard statistics.
- Improved mobile responsiveness.
- Additional user access controls.

---

## 👩‍💻 Developers

**Project Name:** Online Student Attendance System

**Institution:** Partido State University

**Course:** Web Systems / Full-Stack Development

**Development Team:**

| Name | Role | Contribution |
|---|---|---|
| [Developer 1] | Frontend Developer | [Actual contribution] |
| [Developer 2] | Backend Developer | [Actual contribution] |
| [Developer 3] | Database Developer | [Actual contribution] |

Replace the sample entries with the actual names and responsibilities of your group members.

---

## 🙏 Acknowledgment

We would like to express our appreciation to our instructor and Partido State University for providing the opportunity to develop this project.

We also acknowledge the tools and technologies used in developing the application, including React, Vite, Node.js, Express.js, PostgreSQL, Supabase, GitHub, and Vercel.

This project serves as an application of our knowledge and skills in web development, database management, and software engineering.

---

## 📄 License

This project was developed for academic and educational purposes as part of a full-stack web development project at Partido State University.

Unless a separate license is added to this repository, all rights remain with the project authors.
