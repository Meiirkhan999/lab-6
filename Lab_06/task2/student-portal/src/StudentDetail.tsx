import { useParams, useLoaderData } from "react-router-dom";
import type { Student } from "./data.ts";

interface LoaderData {
  student: Student;
}

function StudentDetail() {
  const { id } = useParams();
  const { student } = useLoaderData() as LoaderData;

  return (
    <div className="student-detail">
      <h2>{student.name}</h2>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Major:</strong> {student.major}</p>
      <p><strong>GPA:</strong> {student.gpa}</p>
      <p className="route-id">Route ID parameter: {id}</p>
    </div>
  );
}

export default StudentDetail;