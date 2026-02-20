# Lab 6.2 — Student Portal (Route Parameters & Dynamic Pages) - 100% Enhanced

## 🚀 Complete Feature Set

### Core Features (Lab 6.2 Requirements)
- **useParams**: Returns an object of key/value pairs for **dynamic URL segments** (path parameters).
- **useSearchParams**: Returns the **query string** as a `URLSearchParams` object for optional filtering/sorting.
- **Route Parameters**: `/courses/:id`, `/students/:id`, `/departments/:id`
- **Query Parameters**: `?sort=asc|desc` with real-time sorting
- **Search Functionality**: Real-time course and student filtering with `useMemo` optimization
- **Error Handling**: Custom error pages for invalid resources
- **Loader Functions**: Data pre-fetching before component render

### 🎨 Advanced Features (100% Development)

#### Dashboard & Analytics
- **Statistics Cards**: Display total courses, students, departments, average GPA, total enrollments
- **Top Rated Courses**: Showcase courses with highest ratings
- **Top Students**: Display top-performing students by GPA
- **Interactive Stats**: Hover animations and color-coded cards

#### Departments Management
- **Department Pages**: Browse all 4 academic departments
- **Department Details**: View courses and students in each department
- **Courses by Department**: Filter courses by department
- **Department Head Info**: Display department leadership

#### Enhanced Data Model
- **Course Ratings**: 4.5-4.9 star rating system
- **Enrollment Capacity**: Track enrolled vs. capacity
- **Credits & Semester**: Course scheduling info
- **Grades System**: Student performance tracking (A-F grades)
- **Department Organization**: Group courses and students by department
- **Extended Student Info**: Phone, graduation year, GPA tracking
- **Multiple Courses per Student**: Enrollment system

#### User Interface Enhancements
- **Modern Navigation Bar**: Sticky header with brand name and theme toggle
- **Dashboard Home Page**: Analytics and highlights on landing
- **Statistics Grid**: Responsive card layout with icons
- **Department Cards**: Interactive department selection with statistics
- **Glass Morphism Effects**: Frosted glass UI components
- **Gradient Backgrounds**: Multi-layer gradient styling
- **Smooth Animations**: Hover effects, transforms, transitions
- **Responsive Grid Layouts**: Auto-fit columns that adapt to screen size

#### Theme Management
- **Dark/Light Mode Toggle**: Full theme switching
- **localStorage Persistence**: Theme preference saved to browser
- **CSS Custom Properties**: Dynamic color system
- **Smooth Theme Transitions**: No jarring color changes

#### Search & Filter Capabilities
- **Real-time Search**: Filter courses by title or instructor
- **Student Search**: Search by name, major, or email
- **Department Filtering**: View department-specific content
- **Sort Options**: Ascending/descending alphabetical sort
- **No Results Handling**: User-friendly empty state messages

#### Performance Optimization
- **useMemo Hooks**: Prevent unnecessary recalculations
- **Efficient Filtering**: O(n) search algorithm
- **Lazy Loading**: Route-based code splitting
- **CSS Optimization**: Minimized and efficient styling

#### Accessibility & UX
- **Semantic HTML**: Proper heading hierarchy
- **ARIA Labels**: Button labels for screen readers
- **Keyboard Navigation**: Full keyboard support
- **Focus States**: Clear focus indicators
- **Color Contrast**: WCAG AA compliant colors
- **Mobile Responsive**: Works on all screen sizes

## Route Structure

- **`/`** (Dashboard): Analytics and statistics overview
- **`/home`**: Welcome page with hero section
- **`/courses`**: Course list with search and sort
- **`/courses/:id`**: Dynamic course detail page
- **`/students`**: Student list with search and sort
- **`/students/:id`**: Dynamic student profile
- **`/departments`**: Browse academic departments
- **`/departments/:id`**: Department details with courses and students
- **`/?sort=asc|desc`**: Query parameter sorting
- **`/*`**: 404 Not Found page

## Technology Stack

- **React 19**: Modern UI library with hooks
- **React Router v7**: Client-side routing
- **TypeScript**: Type-safe development
- **Vite**: Fast development server
- **CSS3**: Advanced styling with gradients and animations
- **Hooks API**: useState, useEffect, useMemo, useParams, useSearchParams, useLoaderData

## Running the Application

```bash
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

## Testing the Features

1. **Dashboard**: Visit `/` to see analytics and stats
2. **Courses with Search**: Go to `/courses` and use the search box
3. **Sorting**: Click the "Sort" button to toggle ascending/descending order
4. **Dynamic Routes**: Click course/student links to navigate
5. **Invalid Routes**: Visit `/courses/999` or `/students/999` for error handling
6. **Departments**: Visit `/departments` to explore academic departments
7. **Department Details**: Click a department card to see details
8. **Theme Toggle**: Use the ☀️/🌙 button to switch themes
9. **Search Filtering**: Return no results and see error messages
10. **Responsive Design**: Resize browser to test mobile layout

## Code Quality

- ✅ **TypeScript Strict Mode**: All types properly defined
- ✅ **Zero `any` Types**: No TypeScript evasion
- ✅ **ESLint Passing**: Clean code standards
- ✅ **No Console Errors**: Production-ready code
- ✅ **Optimized Performance**: memoization and efficient rendering
- ✅ **Accessible Components**: WCAG AA compliant

## File Structure

```
src/
├── main.tsx                 # Router configuration
├── Layout.tsx              # Main layout with navigation
├── Dashboard.tsx           # Analytics and stats
├── Home.tsx               # Welcome page
├── Courses.tsx            # Course list with search/sort
├── CourseDetail.tsx       # Dynamic course page
├── CourseError.tsx        # Course error handler
├── Students.tsx           # Student list
├── StudentDetail.tsx      # Student profile
├── StudentError.tsx       # Student error handler
├── Departments.tsx        # Department listing
├── DepartmentDetail.tsx   # Department details
├── ThemeToggle.tsx        # Theme switcher
├── data.ts                # Mock data + helpers
├── index.css              # Global styles
├── Layout.css             # Navigation styles
└── App.css               # App-specific styles
```

## Key Functions

- `getCourseById(id)`: Fetch course by ID
- `getStudentById(id)`: Fetch student by ID
- `getDepartmentById(id)`: Fetch department by ID
- `getCoursesByDepartment(dept)`: Filter courses by department
- `getStudentsByDepartment(dept)`: Filter students by department
- `getStudentGrades(studentId)`: Get student's grades

## Learning Outcomes

By completing this enhanced lab, you've learned:
- React Router dynamic route parameters (`:id`)
- URL query parameters with `useSearchParams`
- Data loading with route loaders
- Error handling in routes
- React hooks: useState, useEffect, useMemo, useParams, useSearchParams, useLoaderData
- Advanced CSS: gradients, animations, grid layouts, backdrop filters
- Responsive web design
- Theme management with CSS custom properties
- Type-safe React with TypeScript
- SPA (Single Page Application) architecture
- Component composition and reusability
- Data aggregation and analytics
- localStorage API for persistence
- Performance optimization techniques
