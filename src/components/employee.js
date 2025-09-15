import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function EmployeeCRUD() {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({ id: "", name: "", age: "", email: "" });
  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const fetchEmployees = async () => {
    const res = await fetch("http://localhost:3000/employees");
    const data = await res.json();
    setEmployees(data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId !== null) {
      if (!window.confirm("Are you sure you want to update this employee?")) return;

      const numericId = Number(editId);

      await fetch(`http://localhost:3000/employees/${numericId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          id: String(editId),
          age: Number(formData.age),
        }),
      });

      setEditId(null);
    } else {
      const nextId =
        employees.length > 0
          ? Math.max(...employees.map((e) => Number(e.id))) + 1
          : 1;

      await fetch("http://localhost:3000/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          id: String(nextId),
          age: Number(formData.age),
        }),
      });
    }

    setFormData({ name: "", age: "", email: "" });
    setShowModal(false);
    fetchEmployees();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;

    await fetch(`http://localhost:3000/employees/${id}`, { method: "DELETE" });
    fetchEmployees();
  };

  const handleEdit = (emp) => {
    setFormData(emp);
    setEditId(emp.id);
    setShowModal(true);
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4 text-dark">Employee Management</h2>

      <div className="d-flex justify-content-end mb-4">
        <button className="btn btn-success" onClick={() => setShowModal(true)}>
          Add Employee
        </button>
      </div>

      {showModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title">{editId ? "Edit Employee" : "Add New Employee"}</h5>
                <button type="button" className="btn-close" onClick={() => { setShowModal(false); setEditId(null); setFormData({ name: "", age: "", email: "" }); }}></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Age</label>
                    <input type="number" name="age" className="form-control" value={formData.age} onChange={handleChange} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
                  </div>
                  <div className="d-flex justify-content-end">
                    <button type="button" className="btn btn-secondary me-2" onClick={() => { setShowModal(false); setEditId(null); setFormData({ name: "", age: "", email: "" }); }}>
                      Cancel
                    </button>
                    <button type="submit" className={`btn ${editId ? "btn-warning" : "btn-primary"}`}>
                      {editId ? "Update Employee" : "Add Employee"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="card shadow-sm">
       
        <div className="card-body p-0">
          <table className="table table-striped mb-0">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Email</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.age}</td>
                  <td>{emp.email}</td>
                  <td className="text-center">
                    <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(emp)}>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(emp.id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {employees.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center p-3">No Employees Found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default EmployeeCRUD;
