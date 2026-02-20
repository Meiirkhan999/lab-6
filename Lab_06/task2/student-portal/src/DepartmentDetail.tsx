import { useParams } from "react-router-dom";
import { getDepartmentById, getCoursesByDepartment, getStudentsByDepartment } from "./data.ts";

function DepartmentDetail() {
  const { id } = useParams();
  const dept = getDepartmentById(Number(id));
  const courses = dept ? getCoursesByDepartment(dept.name) : [];
  const students = dept ? getStudentsByDepartment(dept.name) : [];

  if (!dept) {
    return (
      <section className="not-found">
        <h2>Department not found</h2>
      </section>
    );
  }

  return (
    <div className="dept-detail">
      <div className="dept-header">
        <h2>{dept.icon} {dept.name}</h2>
        <p className="dept-description">{dept.description}</p>
      </div>

      <div className="dept-info">
        <div className="info-box">
          <h4>Department Head</h4>
          <p>{dept.head}</p>
        </div>
        <div className="info-box">
          <h4>Total Courses</h4>
          <p>{courses.length}</p>
        </div>
        <div className="info-box">
          <h4>Total Students</h4>
          <p>{students.length}</p>
        </div>
      </div>

      <div className="dept-content">
        <div className="content-section">
          <h3>Courses Offered</h3>
          <ul className="course-list">
            {courses.map((course) => (
              <li key={course.id}>
                <strong>{course.title}</strong>
                <div className="course-meta">
                  <span>Credits: {course.credits}</span>
                  <span>Rating: {"⭐".repeat(Math.floor(course.rating))}</span>
                </div>
                <p>{course.description}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="content-section">
          <h3>Students in Department</h3>
          <ul className="student-list">
            {students.map((student) => (
              <li key={student.id}>
                <strong>{student.name}</strong>
                <div className="student-meta">
                  <span>GPA: {student.gpa.toFixed(2)}</span>
                  <span>Grad Year: {student.graduationYear}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default DepartmentDetail;