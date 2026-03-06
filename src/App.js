
import React, { useState } from "react";
import EmployeeList from "./components/EmployeeList";
import EmployeeForm from "./components/EmployeeForm";
import "./App.css";

function App() {

  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const editEmployee = (emp) => {
    setSelectedEmployee(emp);
  };

  const reload = () => {
    setRefresh(!refresh);
    setSelectedEmployee(null);
  };

  return (
    <div className="App">

      <h1> Employee Management System</h1>

      <div className="container">
        <div className="form-container">
          <EmployeeForm
            selectedEmployee={selectedEmployee}
            refresh={reload}
          />
        </div>

        <div className="list-container">
          <EmployeeList editEmployee={editEmployee} refreshTrigger={refresh} />
        </div>
      </div>

    </div>
  );
}

export default App;