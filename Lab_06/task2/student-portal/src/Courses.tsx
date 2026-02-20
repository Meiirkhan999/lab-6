import { Link, useSearchParams } from "react-router-dom";
import { courses } from "./data.ts";
import { useState, useMemo } from "react";

function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const sortOrder = searchParams.get("sort") ?? "asc";

  const filteredAndSorted = useMemo(() => {
    const filtered = courses.filter(course =>
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return filtered.sort((a, b) =>
      sortOrder === "desc"
        ? b.title.localeCompare(a.title)
        : a.title.localeCompare(b.title)
    );
  }, [searchTerm, sortOrder]);

  const toggleSort = () => {
    setSearchParams({
      sort: sortOrder === "asc" ? "desc" : "asc",
    });
  };

  return (
    <section>
      <h2>Courses</h2>
      <div className="controls">
        <input
          type="text"
          placeholder="Search courses or instructors..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button type="button" onClick={toggleSort} className="sort-btn">
          Sort: {sortOrder.toUpperCase()}
        </button>
      </div>
      <ul className="course-list">
        {filteredAndSorted.map((c) => (
          <li key={c.id}>
            <Link to={`/courses/${c.id}`}>
              <strong>{c.title}</strong> — {c.instructor}
            </Link>
          </li>
        ))}
      </ul>
      {filteredAndSorted.length === 0 && searchTerm && (
        <p className="no-results">No courses found matching "{searchTerm}"</p>
      )}
    </section>
  );
}

export default Courses;
