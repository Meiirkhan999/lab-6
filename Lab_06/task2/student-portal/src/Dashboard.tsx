import { courses, students, departments } from "./data.ts";

function Dashboard() {
  const totalCourses = courses.length;
  const totalStudents = students.length;
  const totalDepartments = departments.length;
  const avgGPA =
    (students.reduce((sum, s) => sum + s.gpa, 0) / students.length).toFixed(2);
  const totalEnrolled = courses.reduce((sum, c) => sum + c.enrolled, 0);

  const stats = [
    { label: "Total Courses", value: totalCourses, icon: "📚", color: "#646cff" },
    {
      label: "Total Students",
      value: totalStudents,
      icon: "👨‍🎓",
      color: "#ff6b6b",
    },
    {
      label: "Departments",
      value: totalDepartments,
      icon: "🏢",
      color: "#51cf66",
    },
    {
      label: "Avg. Student GPA",
      value: avgGPA,
      icon: "⭐",
      color: "#ffd166",
    },
    {
      label: "Total Enrollments",
      value: totalEnrolled,
      icon: "✅",
      color: "#a78bfa",
    },
  ];

  const topCourses = [...courses]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);
  const topStudents = [...students]
    .sort((a, b) => b.gpa - a.gpa)
    .slice(0, 3);

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>

      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="stat-card"
            style={{ borderTopColor: stat.color }}
          >
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-section">
        <h3>📊 Top Rated Courses</h3>
        <div className="courses-showcase">
          {topCourses.map((course) => (
            <div key={course.id} className="showcase-card">
              <h4>{course.title}</h4>
              <p className="instructor">{course.instructor}</p>
              <div className="rating">
                {"⭐".repeat(Math.floor(course.rating))}
                <span className="rating-text">{course.rating}/5</span>
              </div>
              <p className="capacity">
                {course.enrolled}/{course.capacity} enrolled
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="dashboard-section">
        <h3>🌟 Top Students</h3>
        <div className="students-showcase">
          {topStudents.map((student) => (
            <div key={student.id} className="showcase-card">
              <h4>{student.name}</h4>
              <p className="major">{student.major}</p>
              <div className="gpa-badge">GPA: {student.gpa.toFixed(2)}</div>
              <p className="department">{student.department}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;