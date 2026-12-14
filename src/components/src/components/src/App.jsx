
import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);

  function saveStudent(form) {
    const duplicate = students.some(student =>
      student.id !== editingStudent?.id &&
      (
        student.rollNo.toLowerCase() === form.rollNo.trim().toLowerCase() ||
        student.email.toLowerCase() === form.email.trim().toLowerCase()
      )
    );

    if (duplicate) {
      return "Roll number or email already exists.";
    }

    if (editingStudent) {
      setStudents(previous =>
        previous.map(student =>
          student.id === editingStudent.id
            ? { ...form, id: editingStudent.id }
            : student
        )
      );

      setEditingStudent(null);
    } else {
      const newStudent = {
        ...form,
        id: Date.now()
      };

      setStudents(previous => [...previous, newStudent]);
    }

    return true;
  }

  function editStudent(student) {
    setEditingStudent(student);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function deleteStudent(id) {
    setStudents(previous =>
      previous.filter(student => student.id !== id)
    );

    if (editingStudent?.id === id) {
      setEditingStudent(null);
    }
  }

  const cseCount = students.filter(
    student => student.department === "CSE"
  ).length;

  return (
    <div className="app">
      <header className="header">
        <h1>Student Management System</h1>
        <p>Student Registration and Records Dashboard</p>
      </header>

      <main className="container">
        <div className="stats">
          <div className="stat-card">
            <h3>Total Students</h3>
            <p>{students.length}</p>
          </div>

          <div className="stat-card">
            <h3>CSE Students</h3>
            <p>{cseCount}</p>
          </div>

          <div className="stat-card">
            <h3>Other Departments</h3>
            <p>{students.length - cseCount}</p>
          </div>
        </div>

        <StudentForm
          editingStudent={editingStudent}
          onSave={saveStudent}
          onCancel={() => setEditingStudent(null)}
        />

        <StudentList
          students={students}
          search={search}
          setSearch={setSearch}
          onEdit={editStudent}
          onDelete={deleteStudent}
        />
      </main>

      <footer>
        <p>Student Management System | React.js Project</p>
      </footer>
    </div>
  );
}

export default App;
