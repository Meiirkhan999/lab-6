import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { getCourseById, getStudentById } from "./data.ts";
import "./index.css";
import Layout from "./Layout.tsx";
import Dashboard from "./Dashboard.tsx";
import Home from "./Home.tsx";
import Courses from "./Courses.tsx";
import About from "./About.tsx";
import NotFound from "./NotFound.tsx";
import CourseDetail from "./CourseDetail.tsx";
import CourseError from "./CourseError.tsx";
import Students from "./Students.tsx";
import StudentDetail from "./StudentDetail.tsx";
import StudentError from "./StudentError.tsx";
import Departments from "./Departments.tsx";
import DepartmentDetail from "./DepartmentDetail.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "home", element: <Home /> },
      { path: "courses", element: <Courses /> },
      {
        path: "courses/:id",
        element: <CourseDetail />,
        errorElement: <CourseError />,
        loader: async ({ params }) => {
          const id = params.id;
          const course = id != null ? getCourseById(Number(id)) : undefined;
          if (!course) {
            throw new Error("Course not found");
          }
          return { course };
        },
      },
      { path: "students", element: <Students /> },
      {
        path: "students/:id",
        element: <StudentDetail />,
        errorElement: <StudentError />,
        loader: async ({ params }) => {
          const id = params.id;
          const student = id != null ? getStudentById(Number(id)) : undefined;
          if (!student) {
            throw new Error("Student not found");
          }
          return { student };
        },
      },
      { path: "departments", element: <Departments /> },
      {
        path: "departments/:id",
        element: <DepartmentDetail />,
      },
      { path: "about", element: <About /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
