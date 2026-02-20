import { Link } from "react-router-dom";

function StudentError() {
  return (
    <section className="not-found">
      <h2>Student not found</h2>
      <p>The student you are looking for does not exist.</p>
      <Link to="/students">Back to Students</Link>
    </section>
  );
}

export default StudentError;