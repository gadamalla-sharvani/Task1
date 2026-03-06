import React, { useState, useEffect } from "react";
import { addEmployee, updateEmployee, getEmployees } from "../services/EmployeeService";

function EmployeeForm({ selectedEmployee, refresh }) {

  const [employee, setEmployee] = useState({
    id: "",
    name: "",
    sal: "",
    deptId: "",
    dateOfJoining: ""
  });

  const [departments, setDepartments] = useState([]);
  const [deptNameToIdMap, setDeptNameToIdMap] = useState({});
  const [selectedDeptName, setSelectedDeptName] = useState("");

  useEffect(() => {
    // Load departments from employees (same as EmployeeList)
    getEmployees().then((res) => {
      // Extract unique departments and create mapping
      const deptMap = {};
      const uniqueDepts = [...new Set(res.data.map(emp => emp.department?.deptName).filter(Boolean))];
      
      // Map department names to their deptIds
      res.data.forEach(emp => {
        if (emp.department?.deptName && emp.department?.deptId) {
          deptMap[emp.department.deptName] = emp.department.deptId;
        }
      });
      
      setDepartments(uniqueDepts);
      setDeptNameToIdMap(deptMap);
    }).catch((error) => {
      console.error("Error loading departments:", error);
    });
  }, []);

  useEffect(() => {
    if (selectedEmployee) {
      setEmployee(selectedEmployee);
      // Set selected department name from the employee's department
      if (selectedEmployee.department) {
        setSelectedDeptName(selectedEmployee.department.deptName);
      }
    }
  }, [selectedEmployee]);

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const handleDepartmentChange = (e) => {
    const deptName = e.target.value;
    setSelectedDeptName(deptName);
    
    // Get the deptId from the mapping
    const deptId = deptNameToIdMap[deptName];
    if (deptId) {
      setEmployee({
        ...employee,
        deptId: deptId
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!employee.name || !employee.sal || !employee.deptId) {
      alert("Please fill in all required fields!");
      return;
    }

    // Check if this is an update (has non-empty id) or add (empty id)
    const isUpdate = employee.id && String(employee.id).trim() !== "";

    if (isUpdate) {
      // For UPDATE: include all fields including id
      const updateData = {
        id: parseInt(employee.id),
        name: String(employee.name).trim(),
        sal: parseFloat(employee.sal),
        deptId: parseInt(employee.deptId),
        dateOfJoining: employee.dateOfJoining ? new Date(employee.dateOfJoining).toISOString() : new Date().toISOString()
      };

      console.log("Updating employee (ID: " + updateData.id + "):", JSON.stringify(updateData));

      updateEmployee(employee.id, updateData).then((response) => {
        alert("Employee updated successfully!");
        setEmployee({
          id: "",
          name: "",
          sal: "",
          deptId: "",
          dateOfJoining: ""
        });
        setSelectedDeptName("");
        refresh();
      }).catch((error) => {
        console.error("Error updating employee:", error);
        alert("Error updating employee: " + (error.response?.data?.message || error.message));
      });
    } else {
      // For ADD: Create fresh object with ONLY these fields - NO ID FIELD AT ALL
      const addData = {};
      addData.name = String(employee.name).trim();
      addData.sal = parseFloat(employee.sal);
      addData.deptId = parseInt(employee.deptId);
      
      // Only add date if user explicitly provided one
      if (employee.dateOfJoining && String(employee.dateOfJoining).trim() !== "") {
        addData.dateOfJoining = new Date(employee.dateOfJoining).toISOString();
      }

      console.log("Adding new employee (NO ID):", JSON.stringify(addData));

      addEmployee(addData).then((response) => {
        alert("Employee added successfully!");
        setEmployee({
          id: "",
          name: "",
          sal: "",
          deptId: "",
          dateOfJoining: ""
        });
        setSelectedDeptName("");
        refresh();
      }).catch((error) => {
        console.error("Error adding employee:", error);
        console.error("Response status:", error.response?.status);
        console.error("Response data:", error.response?.data);
        console.error("Error message:", error.response?.data?.message || error.response?.data?.['']?.join('\n') || error.message);
        
        // Try to extract detailed error info
        let errorMsg = "Error adding employee";
        if (error.response?.data?.errors) {
          const errors = Object.values(error.response.data.errors).flat();
          errorMsg += ": " + errors.join(", ");
        } else if (error.response?.data?.message) {
          errorMsg += ": " + error.response.data.message;
        } else if (error.response?.data) {
          errorMsg += ": " + JSON.stringify(error.response.data);
        }
        
        alert(errorMsg);
      });
    }
  };

  return (
    <div>

      <h2>➕ Employee Form</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={employee.name}
          onChange={handleChange}
          required
        />

        <br />

        <input
          type="number"
          name="sal"
          placeholder="Salary"
          value={employee.sal}
          onChange={handleChange}
          required
        />

        <br />

        <select
          value={selectedDeptName}
          onChange={handleDepartmentChange}
          required
        >
          <option value="">-- Select Department --</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>

        <br />

        <input
          type="date"
          name="dateOfJoining"
          placeholder="Date of Joining"
          value={employee.dateOfJoining}
          onChange={handleChange}
        />

        <br />

        <button type="submit">
          {employee.id ? "✏️ Update" : "➕ Add"} Employee
        </button>

      </form>
    </div>
  );
}

export default EmployeeForm;
