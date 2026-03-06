import React, { useEffect, useState } from "react";
import { getEmployees, deleteEmployee } from "../services/EmployeeService";

function EmployeeList({ editEmployee, refreshTrigger }) {
  const [employees, setEmployees] = useState([]);
  const [selectedDept, setSelectedDept] = useState("");
  const [departments, setDepartments] = useState([]);

  const loadEmployees = () => {
    getEmployees().then((res) => {
      setEmployees(res.data);
      // Extract unique departments
      const depts = [...new Set(res.data.map(emp => emp.department?.deptName).filter(Boolean))];
      setDepartments(depts);
    }).catch((error) => {
      console.error("Error loading employees:", error);
    });
  };

  useEffect(() => {
    loadEmployees();
  }, [refreshTrigger]);

  const filteredEmployees = selectedDept ? employees.filter(emp => emp.department?.deptName === selectedDept) : employees;

  const removeEmployee = (id) => {
    deleteEmployee(id).then(() => {
      loadEmployees();
    });
  };

  return (
    <div>
      <h2>📋 Employee List</h2>

      <div className="filter-section">
        <label>🔍 Filter by Department: </label>
        <select value={selectedDept} onChange={(e) => setSelectedDept(e.target.value)}>
          <option value="">All Departments</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
      </div>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Salary</th>
            <th>Department</th>
            <th>Date of Joining</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredEmployees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.sal}</td>
              <td>{emp.department?.deptName}</td>
              <td>{emp.dateOfJoining ? new Date(emp.dateOfJoining).toLocaleDateString() : "N/A"}</td>

              <td>
                <div className="action-buttons">
                  <button className="btn-edit" onClick={() => editEmployee(emp)}>✎ Edit</button>

                  <button className="btn-delete" onClick={() => removeEmployee(emp.id)}>
                    🗑 Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;