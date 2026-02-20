import { Link, useSearchParams } from "react-router-dom";
import { students } from "./data.ts";
import { useState, useMemo } from "react";

function Students() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const sortOrder = searchParams.get("sort") ?? "asc";

  const filteredAndSorted = useMemo(() => {
    let filtered = students.filter(student =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.major.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return filtered.sort((a, b) =>
      sortOrder === "desc"
        ? b.name.localeCompare(a.name)
        : a.name.localeCompare(b.name)
    );
  }, [searchTerm, sortOrder]);

  const toggleSort = () => {
    setSearchParams({
      sort: sortOrder === "asc" ? "desc" : "asc",
    });
  };

  return (
    <section>
      <h2>Students</h2>
      <div className="controls">
        <input
          type="text"
          placeholder="Search students by name, major, or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button type="button" onClick={toggleSort} className="sort-btn">
          Sort by Name: {sortOrder.toUpperCase()}
        </button>
      </div>
      <ul className="student-list">
        {filteredAndSorted.map((s) => (
          <li key={s.id}>
            <Link to={`/students/${s.id}`}>{s.name}</Link> - {s.major} (GPA: {s.gpa})
          </li>
        ))}
      </ul>
      {filteredAndSorted.length === 0 && searchTerm && (
        <p className="no-results">No students found matching "{searchTerm}"</p>
      )}
    </section>
  );
}

export default Students;