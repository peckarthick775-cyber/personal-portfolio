
import { useEffect, useState } from "react";

function StudentForm({ editingStudent, onSave, onCancel }) {
  const emptyForm = {
    name: "",
    rollNo: "",
    email: "",
    phone: "",
    department: "",
    year: ""
  };

  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(editingStudent || emptyForm);
    setError("");
  }, [editingStudent]);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (Object.values(form).some(value => !String(value).trim())) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^\d{10}$/.test(form.phone)) {
      setError("Phone number must contain exactly 10 digits.");
      return;
    }

    const result = onSave(form);

    if (result !== true) {
      setError(result);
      return;
    }

    setForm(emptyForm);
    setError("");
  }

  return (
    <section className="panel">
      <h2>{editingStudent ? "Edit Student" : "Register Student"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="rollNo"
          placeholder="Roll Number"
          value={form.rollNo}
          onChange={handleChange}
        />

        <input
          name="email"
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="10-digit Phone Number"
          value={form.phone}
          onChange={handleChange}
        />

        <select
          name="department"
          value={form.department}
          onChange={handleChange}
        >
          <option value="">Select Department</option>
          <option value="CSE">Computer Science</option>
          <option value="ECE">Electronics</option>
          <option value="IT">Information Technology</option>
          <option value="EEE">Electrical</option>
          <option value="MECH">Mechanical</option>
        </select>

        <select
          name="year"
          value={form.year}
          onChange={handleChange}
        >
          <option value="">Select Year</option>
          <option value="1st Year">1st Year</option>
          <option value="2nd Year">2nd Year</option>
          <option value="3rd Year">3rd Year</option>
          <option value="4th Year">4th Year</option>
        </select>

        {error && <p className="error">{error}</p>}

        <div className="form-buttons">
          <button type="submit">
            {editingStudent ? "Update Student" : "Register Student"}
          </button>

          {editingStudent && (
            <button type="button" className="cancel"
              onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
