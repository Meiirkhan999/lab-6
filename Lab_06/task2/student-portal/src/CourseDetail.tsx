import { useParams, useLoaderData } from "react-router-dom";
import type { Course } from "./data.ts";

interface LoaderData {
  course: Course;
}

function CourseDetail() {
  const { id } = useParams();
  const { course } = useLoaderData() as LoaderData;

  return (
    <div className="course-detail">
      <h2>{course.title}</h2>
      <p><strong>Instructor:</strong> {course.instructor}</p>
      <p>{course.description}</p>
      <p className="route-id">Route ID parameter: {id}</p>
    </div>
  );
}

export default CourseDetail;
