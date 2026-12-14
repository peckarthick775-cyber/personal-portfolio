
function StudentList({
  students,
  search,
  setSearch,
  onEdit,
  onDelete
}) {
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.rollNo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="panel">
      <h2>Student Records</h2>

      <input
        className="search"
        placeholder="Search by name or roll number..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Roll No</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Department</th>
              <th>Year</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map(student => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.rollNo}</td>
                <td>{student.email}</td>
                <td>{student.phone}</td>
                <td>{student.department}</td>
                <td>{student.year}</td>
                <td>
                  <button
                    className="edit"
                    onClick={() => onEdit(student)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete"
                    onClick={() => {
                      if (window.confirm("Delete this student?")) {
                        onDelete(student.id);
                      }
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan="7">No students found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default StudentList;
