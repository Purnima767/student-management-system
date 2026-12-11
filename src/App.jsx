import React, { useEffect, useMemo, useState } from "react";
import "./App.css";
const initialForm = {
  name: "",
  mobile: "",
  rollnumber: "",
  email: "",
  backlogs: "",
  department: "",
  year: "",
  cgpa: ""
};
const departments = ["CSE", "IT", "ECE", "EEE"];
function App() {
  const [form, setForm] = useState(initialForm);
  const [students, setStudents] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("students")) || [];
    } catch {
      return [];
    }
  });
  const [search, setSearch] = useState("");
  const [course, setCourse] = useState("ALL");
  const [sortBy, setSortBy] = useState("name");
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  // Save students in localStorage
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);
  // Capture form values
  const Capture = (key, value) => {
    setForm(prev => ({
      ...prev,
      [key]: value
    }));
    setErrors(prev => ({
      ...prev,
      [key]: ""
    }));
  };
  // Form validation
  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!/^\d{10}$/.test(form.mobile)) {
      newErrors.mobile = "Enter a valid 10-digit mobile number";
    }

    if (!form.rollnumber.trim()) {
      newErrors.rollnumber = "Roll number is required";
    }

    if (
      form.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (form.backlogs === "" ||
        !Number.isInteger(Number(form.backlogs)) ||
        Number(form.backlogs) < 0) {
      newErrors.backlogs = "Enter a valid backlog count";
    }

    if (!departments.includes(form.department)) {
      newErrors.department = "Select a department";
    }

    if (!form.year) {
      newErrors.year = "Select academic year";
    }

    if (
      form.cgpa === "" ||
      Number(form.cgpa) < 0 ||
      Number(form.cgpa) > 10
    ) {
      newErrors.cgpa = "CGPA must be between 0 and 10";
    }

    // Duplicate validation
    const duplicateRoll = students.some(student =>
      student.rollnumber.toLowerCase() ===
        form.rollnumber.trim().toLowerCase() &&
      student.id !== editingId
    );

    const duplicateMobile = students.some(student =>
      student.mobile === form.mobile &&
      student.id !== editingId
    );

    if (duplicateRoll) {
      newErrors.rollnumber = "Roll number already exists";
    }

    if (duplicateMobile) {
      newErrors.mobile = "Mobile number already exists";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Add or update student
  const SubmitForm = (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    const studentData = {
      ...form,
      name: form.name.trim(),
      rollnumber: form.rollnumber.trim(),
      backlogs: Number(form.backlogs),
      cgpa: Number(form.cgpa)
    };

    if (editingId) {
      setStudents(prev =>
        prev.map(student =>
          student.id === editingId
            ? { ...student, ...studentData }
            : student
        )
      );

      alert("Student updated successfully!");
    } else {
      const newStudent = {
        ...studentData,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString()
      };

      setStudents(prev => [...prev, newStudent]);

      alert("Student added successfully!");
    }

    setForm(initialForm);
    setEditingId(null);
    setErrors({});
  };

  // Edit student
  const EditStudent = (student) => {
    setForm({
      name: student.name,
      mobile: student.mobile,
      rollnumber: student.rollnumber,
      email: student.email,
      backlogs: String(student.backlogs),
      department: student.department,
      year: student.year,
      cgpa: String(student.cgpa)
    });

    setEditingId(student.id);
    setErrors({});

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Delete student
  const DeleteStudent = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    setStudents(prev =>
      prev.filter(student => student.id !== id)
    );

    if (editingId === id) {
      ResetForm();
    }
  };

  // Reset form
  const ResetForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setErrors({});
  };

  // Search and department filter
  const filteredStudents = useMemo(() => {
    let result = students.filter(student => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(searchValue) ||
        student.rollnumber.toLowerCase().includes(searchValue) ||
        student.mobile.includes(searchValue);

      const matchesCourse =
        course === "ALL" || student.department === course;

      return matchesSearch && matchesCourse;
    });

    result.sort((a, b) => {
      if (sortBy === "cgpa") return b.cgpa - a.cgpa;
      if (sortBy === "backlogs") return a.backlogs - b.backlogs;

      return a.name.localeCompare(b.name);
    });

    return result;
  }, [students, search, course, sortBy]);

  // Dashboard statistics
  const totalStudents = students.length;

  const eligibleStudents = students.filter(
    student => student.backlogs <= 4
  ).length;

  const averageCGPA = totalStudents
    ? (
        students.reduce((total, student) =>
          total + student.cgpa, 0
        ) / totalStudents
      ).toFixed(2)
    : "0.00";

  const departmentCount = departments.map(department => ({
    name: department,
    count: students.filter(
      student => student.department === department
    ).length
  }));

  // Export CSV
  const ExportCSV = () => {
    if (students.length === 0) {
      alert("No student records to export");
      return;
    }

    const headers = [
      "Name", "Roll Number", "Mobile", "Email",
      "Department", "Year", "CGPA", "Backlogs"
    ];

    const rows = students.map(student => [
      student.name,
      student.rollnumber,
      student.mobile,
      student.email,
      student.department,
      student.year,
      student.cgpa,
      student.backlogs
    ]);

    const csv = [headers, ...rows]
      .map(row =>
        row.map(value =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob(
      ["\uFEFF" + csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "students.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>🎓 EduManage</h2>

        <p className="sidebar-label">MAIN MENU</p>

        <a href="#dashboard" className="active">▦ Dashboard</a>
        <a href="#registration">＋ Add Student</a>
        <a href="#students">♙ Students</a>

        <div className="sidebar-bottom">
          <p>Student Management</p>
          <small>Version 2.0</small>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Header */}
        <header className="topbar">
          <div>
            <h1>Student Management</h1>
            <p>Manage student information and academic records.</p>
          </div>

          <button className="export-btn" onClick={ExportCSV}>
            ↓ Export CSV
          </button>
        </header>

        {/* Dashboard */}
        <section id="dashboard" className="stats-grid">

          <div className="stat-card">
            <span>Total Students</span>
            <h2>{totalStudents}</h2>
            <small>Registered students</small>
          </div>

          <div className="stat-card">
            <span>Placement Eligible</span>
            <h2>{eligibleStudents}</h2>
            <small>Maximum 4 backlogs</small>
          </div>

          <div className="stat-card">
            <span>Average CGPA</span>
            <h2>{averageCGPA}</h2>
            <small>Academic performance</small>
          </div>

          <div className="stat-card">
            <span>Departments</span>
            <h2>
              {departments.filter(d =>
                students.some(s => s.department === d)
              ).length}
            </h2>
            <small>Active departments</small>
          </div>

        </section>

        {/* Department Statistics */}
        <section className="department-section">
          <h2>Department Overview</h2>

          <div className="department-grid">
            {departmentCount.map(dept => (
              <div className="department-card" key={dept.name}>
                <h3>{dept.name}</h3>
                <p>{dept.count} Students</p>
                <div className="progress">
                  <div
                    style={{
                      width: totalStudents
                        ? `${(dept.count / totalStudents) * 100}%`
                        : "0%"
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Registration Form */}
        <section id="registration" className="form-section">

          <div className="section-heading">
            <div>
              <h2>{editingId ? "Update Student" : "Register New Student"}</h2>
              <p>Enter student academic and personal details.</p>
            </div>
          </div>

          <form onSubmit={SubmitForm} noValidate>

            <div className="form-grid">

              <div className="form-item">
                <label>Full Name *</label>
                <input
                  type="text"
                  placeholder="Enter student name"
                  value={form.name}
                  onChange={e => Capture("name", e.target.value)}
                />
                <small className="error">{errors.name}</small>
              </div>

              <div className="form-item">
                <label>Roll Number *</label>
                <input
                  type="text"
                  placeholder="Enter roll number"
                  value={form.rollnumber}
                  onChange={e => Capture("rollnumber", e.target.value)}
                />
                <small className="error">{errors.rollnumber}</small>
              </div>

              <div className="form-item">
                <label>Mobile Number *</label>
                <input
                  type="tel"
                  maxLength="10"
                  placeholder="10 digit mobile number"
                  value={form.mobile}
                  onChange={e => Capture("mobile", e.target.value)}
                />
                <small className="error">{errors.mobile}</small>
              </div>

              <div className="form-item">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="student@gmail.com"
                  value={form.email}
                  onChange={e => Capture("email", e.target.value)}
                />
                <small className="error">{errors.email}</small>
              </div>

              <div className="form-item">
                <label>Department *</label>
                <select
                  value={form.department}
                  onChange={e => Capture("department", e.target.value)}
                >
                  <option value="">Choose Department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
                <small className="error">{errors.department}</small>
              </div>

              <div className="form-item">
                <label>Academic Year *</label>
                <select
                  value={form.year}
                  onChange={e => Capture("year", e.target.value)}
                >
                  <option value="">Choose Year</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
                <small className="error">{errors.year}</small>
              </div>

              <div className="form-item">
                <label>CGPA *</label>
                <input
                  type="number"
                  min="0"
                  max="10"
                  step="0.01"
                  placeholder="Example: 8.5"
                  value={form.cgpa}
                  onChange={e => Capture("cgpa", e.target.value)}
                />
                <small className="error">{errors.cgpa}</small>
              </div>

              <div className="form-item">
                <label>Backlogs *</label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  placeholder="Enter number of backlogs"
                  value={form.backlogs}
                  onChange={e => Capture("backlogs", e.target.value)}
                />
                <small className="error">{errors.backlogs}</small>
              </div>

            </div>

            <div className="form-actions">
              <button type="button" className="cancel-btn" onClick={ResetForm}>
                Reset
              </button>

              <button type="submit" className="submit-btn">
                {editingId ? "Update Student" : "Add Student"}
              </button>
            </div>

          </form>
        </section>

        {/* Student Table */}
        <section id="students" className="table-section">

          <div className="section-heading">
            <div>
              <h2>Student Records</h2>
              <p>View and manage all registered students.</p>
            </div>

            <span className="record-count">
              {filteredStudents.length} Records
            </span>
          </div>

          {/* Search and Filters */}
          <div className="filters">

            <input
              type="search"
              placeholder="Search name, roll number or mobile..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            <select
              value={course}
              onChange={e => setCourse(e.target.value)}
            >
              <option value="ALL">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="name">Sort by Name</option>
              <option value="cgpa">Sort by CGPA</option>
              <option value="backlogs">Sort by Backlogs</option>
            </select>

          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Roll Number</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th>CGPA</th>
                  <th>Backlogs</th>
                  <th>Placement</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.length > 0 ? (
                  filteredStudents.map(student => (
                    <tr key={student.id}>

                      <td>
                        <strong>{student.name}</strong>
                        <small className="student-email">{student.email}</small>
                      </td>

                      <td>{student.rollnumber}</td>
                      <td>{student.department}</td>
                      <td>{student.year}</td>
                      <td>{student.cgpa.toFixed(2)}</td>
                      <td>{student.backlogs}</td>

                      <td>
                        <span className={
                          student.backlogs <= 4
                            ? "eligible"
                            : "not-eligible"
                        }>
                          {student.backlogs <= 4
                            ? "Eligible"
                            : "Not Eligible"}
                        </span>
                      </td>

                      <td className="actions">
                        <button
                          className="edit-btn"
                          onClick={() => EditStudent(student)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => DeleteStudent(student.id)}
                        >
                          Delete
                        </button>
                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="empty">
                      No student records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </section>

        <footer>
          EduManage © 2026 | Student Management System
        </footer>

      </main>
    </div>
  );
}

export default App;
