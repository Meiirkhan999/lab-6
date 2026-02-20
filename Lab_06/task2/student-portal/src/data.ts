export interface Course {
  id: number;
  title: string;
  instructor: string;
  description: string;
  credits: number;
  semester: string;
  rating: number;
  capacity: number;
  enrolled: number;
  department: string;
}

export interface Student {
  id: number;
  name: string;
  email: string;
  major: string;
  gpa: number;
  enrolledCourses: number[];
  graduationYear: number;
  department: string;
  phone: string;
}

export interface Grade {
  studentId: number;
  courseId: number;
  grade: string;
  score: number;
  semester: string;
}

export interface Department {
  id: number;
  name: string;
  description: string;
  head: string;
  students: number;
  courses: number;
  icon: string;
}

export const courses: Course[] = [
  {
    id: 1,
    title: "Introduction to Programming",
    instructor: "Dr. Smith",
    description: "Fundamentals of programming with a modern language.",
    credits: 3,
    semester: "Fall 2024",
    rating: 4.8,
    capacity: 30,
    enrolled: 28,
    department: "Computer Science",
  },
  {
    id: 2,
    title: "Data Structures",
    instructor: "Prof. Johnson",
    description: "Arrays, lists, trees, graphs, and algorithm analysis.",
    credits: 4,
    semester: "Spring 2025",
    rating: 4.6,
    capacity: 25,
    enrolled: 24,
    department: "Computer Science",
  },
  {
    id: 3,
    title: "Web Development",
    instructor: "Dr. Williams",
    description: "Front-end and back-end web technologies.",
    credits: 3,
    semester: "Fall 2024",
    rating: 4.9,
    capacity: 35,
    enrolled: 33,
    department: "Information Technology",
  },
  {
    id: 4,
    title: "Database Systems",
    instructor: "Prof. Brown",
    description: "Relational databases, SQL, and data modeling.",
    credits: 3,
    semester: "Spring 2025",
    rating: 4.5,
    capacity: 20,
    enrolled: 19,
    department: "Computer Science",
  },
  {
    id: 5,
    title: "Software Engineering",
    instructor: "Dr. Davis",
    description: "Design patterns, testing, and project lifecycle.",
    credits: 4,
    semester: "Fall 2024",
    rating: 4.7,
    capacity: 25,
    enrolled: 23,
    department: "Software Engineering",
  },
  {
    id: 6,
    title: "Machine Learning Basics",
    instructor: "Prof. Chen",
    description: "Introduction to ML algorithms and neural networks.",
    credits: 4,
    semester: "Spring 2025",
    rating: 4.8,
    capacity: 20,
    enrolled: 18,
    department: "Data Science",
  },
  {
    id: 7,
    title: "Cloud Computing",
    instructor: "Dr. Kumar",
    description: "AWS, Azure, and cloud infrastructure.",
    credits: 3,
    semester: "Fall 2024",
    rating: 4.6,
    capacity: 25,
    enrolled: 22,
    department: "Information Technology",
  },
];

export const students: Student[] = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice.johnson@university.edu",
    major: "Computer Science",
    gpa: 3.8,
    enrolledCourses: [1, 2, 4],
    graduationYear: 2024,
    department: "Computer Science",
    phone: "+1 (555) 123-4567",
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob.smith@university.edu",
    major: "Information Technology",
    gpa: 3.6,
    enrolledCourses: [3, 7],
    graduationYear: 2025,
    department: "Information Technology",
    phone: "+1 (555) 234-5678",
  },
  {
    id: 3,
    name: "Carol Williams",
    email: "carol.williams@university.edu",
    major: "Software Engineering",
    gpa: 4.0,
    enrolledCourses: [1, 5, 3],
    graduationYear: 2024,
    department: "Software Engineering",
    phone: "+1 (555) 345-6789",
  },
  {
    id: 4,
    name: "David Brown",
    email: "david.brown@university.edu",
    major: "Data Science",
    gpa: 3.9,
    enrolledCourses: [2, 6, 4],
    graduationYear: 2025,
    department: "Data Science",
    phone: "+1 (555) 456-7890",
  },
  {
    id: 5,
    name: "Eva Davis",
    email: "eva.davis@university.edu",
    major: "Computer Science",
    gpa: 3.7,
    enrolledCourses: [1, 3, 5],
    graduationYear: 2026,
    department: "Computer Science",
    phone: "+1 (555) 567-8901",
  },
  {
    id: 6,
    name: "Frank Miller",
    email: "frank.miller@university.edu",
    major: "Information Technology",
    gpa: 3.5,
    enrolledCourses: [3, 7],
    graduationYear: 2026,
    department: "Information Technology",
    phone: "+1 (555) 678-9012",
  },
  {
    id: 7,
    name: "Grace Lee",
    email: "grace.lee@university.edu",
    major: "Data Science",
    gpa: 3.9,
    enrolledCourses: [2, 6],
    graduationYear: 2025,
    department: "Data Science",
    phone: "+1 (555) 789-0123",
  },
];

export const grades: Grade[] = [
  { studentId: 1, courseId: 1, grade: "A", score: 95, semester: "Fall 2024" },
  { studentId: 1, courseId: 2, grade: "A-", score: 90, semester: "Spring 2025" },
  { studentId: 2, courseId: 3, grade: "B+", score: 87, semester: "Fall 2024" },
  { studentId: 3, courseId: 1, grade: "A", score: 98, semester: "Fall 2024" },
  { studentId: 3, courseId: 5, grade: "A", score: 96, semester: "Fall 2024" },
  { studentId: 4, courseId: 2, grade: "A", score: 93, semester: "Spring 2025" },
  { studentId: 4, courseId: 6, grade: "A-", score: 91, semester: "Spring 2025" },
  { studentId: 5, courseId: 1, grade: "B+", score: 88, semester: "Fall 2024" },
  { studentId: 5, courseId: 3, grade: "A-", score: 89, semester: "Fall 2024" },
];

export const departments: Department[] = [
  {
    id: 1,
    name: "Computer Science",
    description: "Study of computation, algorithms, and software systems.",
    head: "Dr. Sarah Chen",
    students: 150,
    courses: 15,
    icon: "💻",
  },
  {
    id: 2,
    name: "Information Technology",
    description: "Practical IT solutions, networks, and infrastructure.",
    head: "Prof. James Wilson",
    students: 120,
    courses: 12,
    icon: "🖥️",
  },
  {
    id: 3,
    name: "Software Engineering",
    description: "Software development methodologies and best practices.",
    head: "Dr. Michael Zhang",
    students: 100,
    courses: 10,
    icon: "⚙️",
  },
  {
    id: 4,
    name: "Data Science",
    description: "Data analysis, machine learning, and AI.",
    head: "Prof. Emily Rodriguez",
    students: 80,
    courses: 8,
    icon: "📊",
  },
];

export function getCourseById(id: number): Course | undefined {
  return courses.find((c) => c.id === id);
}

export function getStudentById(id: number): Student | undefined {
  return students.find((s) => s.id === id);
}

export function getDepartmentById(id: number): Department | undefined {
  return departments.find((d) => d.id === id);
}

export function getStudentGrades(studentId: number): Grade[] {
  return grades.filter((g) => g.studentId === studentId);
}

export function getCoursesByDepartment(deptName: string): Course[] {
  return courses.filter((c) => c.department === deptName);
}

export function getStudentsByDepartment(deptName: string): Student[] {
  return students.filter((s) => s.department === deptName);
}
