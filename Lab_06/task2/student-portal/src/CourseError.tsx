import { Link } from "react-router-dom";

function CourseError() {
  return (
    <section className="not-found">
      <h2>Course not found</h2>
      <p>The course you are looking for does not exist.</p>
      <Link to="/courses">Back to Courses</Link>
    </section>
  );
}

export default CourseError;
