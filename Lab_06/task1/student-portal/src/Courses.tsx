interface Course {
  id: number;
  title: string;
  instructor: string;
}

const courses: Course[] = [
  { id: 1, title: "Introduction to Programming", instructor: "Dr. Smith" },
  { id: 2, title: "Data Structures", instructor: "Prof. Johnson" },
  { id: 3, title: "Web Development", instructor: "Dr. Williams" },
  { id: 4, title: "Database Systems", instructor: "Prof. Brown" },
  { id: 5, title: "Software Engineering", instructor: "Dr. Davis" },
];

function Courses() {
  return (
    <section>
      <h2>Courses</h2>
      <ul className="course-list">
        {courses.map((c) => (
          <li key={c.id}>
            <strong>{c.title}</strong> — {c.instructor}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Courses;
