# 🎓 Student Management System

A modern, responsive Student Management System developed using **React.js**. This application helps manage student records, academic details, department information, and placement eligibility through an interactive dashboard.

## 🚀 Live Features

- **Dashboard:** View total students, placement eligibility, average CGPA, and department statistics.
- **Student Registration:** Add students with personal and academic details.
- **CRUD Operations:** Create, read, update, and delete student records.
- **Form Validation:** Validate required fields, email, mobile number, CGPA, and duplicate records.
- **Search:** Find students using name, roll number, or mobile number.
- **Department Filtering:** Filter students by CSE, IT, ECE, and EEE.
- **Sorting:** Sort records by name, CGPA, and backlogs.
- **Placement Eligibility:** Automatically identify eligible students based on backlog count.
- **Local Storage:** Preserve student records after browser refresh.
- **CSV Export:** Download student records as a CSV file.
- **Responsive UI:** Access the dashboard on desktop, tablet, and mobile devices.

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| React.js | Frontend development |
| JavaScript (ES6+) | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| React Hooks | State management |
| Local Storage | Browser-based data persistence |
| Vite | Development and build tool |
| Git & GitHub | Version control |

## 📸 Application Modules

### 1. Dashboard
- Total student count.
- Placement-eligible student count.
- Average CGPA.
- Department-wise student distribution.

### 2. Student Registration
Collects the following information:

- Full Name
- Roll Number
- Mobile Number
- Email Address
- Department
- Academic Year
- CGPA
- Number of Backlogs

### 3. Student Records
- View all registered students.
- Edit student information.
- Delete student records.
- Search and filter records.
- Sort student information.

### 4. Placement Eligibility

The application uses a configurable demonstration rule:

- 0–4 backlogs: Eligible.
- More than 4 backlogs: Not Eligible.

*Note: Actual placement eligibility depends on individual company and college requirements.*

## 📂 Project Structure

```text
student-management-system/
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── eslint.config.js
├── vite.config.js
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/Purnima767/student-management-system.git
```

### Step 2: Navigate to the project directory

```bash
cd student-management-system
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Start the development server

```bash
npm run dev
```

### Step 5: Open the application

Visit:

```text
http://localhost:5173
```

## 💾 Data Storage

This project currently uses browser Local Storage to store student information.

- Data persists after refreshing the browser.
- Records are stored locally in the user's browser.
- Data is not synchronized across different devices or users.
- Clearing browser storage may remove saved records.

## 🔮 Future Enhancements

- Admin and Faculty Authentication.
- Spring Boot REST API integration.
- MySQL database integration.
- Role-Based Access Control.
- Student profile management.
- Attendance management.
- Advanced placement analytics.
- Cloud deployment.

## 👩‍💻 Author

**Purnima Tatikonda**

B.Tech – Computer Science and Engineering

- GitHub: [Purnima767](https://github.com/Purnima767)
- LinkedIn: [Connect with me](https://www.linkedin.com/in/purnima-tatikonda-a8613733b/)

## 📌 Project Information

| Detail | Information |
|---|---|
| Project Name | Student Management System |
| Frontend | React.js |
| Build Tool | Vite |
| Project Type | Web Application |
| Status | Frontend Development Completed |
| Storage | Browser Local Storage |

---

⭐ If you find this project useful, consider giving the repository a star!

**Built with ❤️ using React.js**