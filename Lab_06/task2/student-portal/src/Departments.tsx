import { Link } from "react-router-dom";
import { departments, getCoursesByDepartment, getStudentsByDepartment } from "./data.ts";

function Departments() {
  return (
    <section className="departments-section">
      <h2>Academic Departments</h2>
      <p className="section-intro">
        Explore our diverse departments and their offerings
      </p>

      <div className="departments-grid">
        {departments.map((dept) => {
          const deptCourses = getCoursesByDepartment(dept.name);
          const deptStudents = getStudentsByDepartment(dept.name);

          return (
            <Link
              key={dept.id}
              to={`/departments/${dept.id}`}
              className="dept-card"
            >
              <div className="dept-icon">{dept.icon}</div>
              <h3>{dept.name}</h3>
              <p className="dept-desc">{dept.description}</p>
              <div className="dept-stats">
                <div className="dept-stat">
                  <span className="stat-num">{deptCourses.length}</span>
                  <span className="stat-name">Courses</span>
                </div>
                <div className="dept-stat">
                  <span className="stat-num">{deptStudents.length}</span>
                  <span className="stat-name">Students</span>
                </div>
              </div>
              <p className="dept-head">Head: {dept.head}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default Departments;