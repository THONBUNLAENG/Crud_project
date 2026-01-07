import React, { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSubmit = () => {
    
    if (!firstName || !lastName || !email) {
      alert("Please fill in all fields!");
      return;
    }

    if (editId) {
      setStudents(
        students.map((s) =>
          s.id === editId
            ? { ...s, firstName, lastName, email }
            : s
        )
      );
      setEditId(null);
    } else {
      setStudents([
        ...students,
        { id: Date.now(), firstName, lastName, email },
      ]);
    }

    setFirstName("");
    setLastName("");
    setEmail("");
  };

  const handleEdit = (s) => {
    setFirstName(s.firstName);
    setLastName(s.lastName);
    setEmail(s.email);
    setEditId(s.id);
  };

  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div className="container">
      <h2>🎓 Student Register</h2>

      {/* ===== FORM TABLE ===== */}
      <div className="section">
        <h3>📝 Register Student</h3>
        <table>
          <tbody>
            <tr>
              <td>First Name</td>
              <td>
                <input
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </td>
            </tr>
            <tr>
              <td>Last Name</td>
              <td>
                <input
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </td>
            </tr>
            <tr>
              <td>Email</td>
              <td>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </td>
            </tr>
            <tr>
              <td colSpan="2">
                <button onClick={handleSubmit}>
                  {editId ? "Update Student" : "Add Student"}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ===== LIST TABLE ===== */}
      <div className="section">
        <h3>📋 Student List</h3>
        <table>
          <thead>
            <tr>
              <th>No.</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="5">No data</td>
              </tr>
            ) : (
              students.map((s, i) => (
                <tr key={s.id}>
                  <td>{i + 1}</td>
                  <td>{s.firstName}</td>
                  <td>{s.lastName}</td>
                  <td>{s.email}</td>
                  <td>
                    <button className="edit" onClick={() => handleEdit(s)}>
                      Edit
                    </button>
                    <button
                      className="delete"
                      onClick={() => handleDelete(s.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
