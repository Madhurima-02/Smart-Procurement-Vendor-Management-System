import React, { useEffect, useState } from "react";
import API from "./api";

function App() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [salary, setSalary] = useState("");

  // ✅ GET all employees
  const getEmployees = async () => {
    try {
      const res = await API.get("/getList");
      setEmployees(res.data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  // ✅ ADD employee
  const addEmployee = async () => {
    if (!name || !salary) {
      alert("Please enter all fields");
      return;
    }

    try {
      await API.post("/details", {
        name: name,
        salary: Number(salary),
      });

      // clear inputs after adding
      setName("");
      setSalary("");

      // refresh list
      getEmployees();
    } catch (error) {
      console.error("Error adding employee:", error);
      alert("Failed to add employee");
    }
  };

  // ✅ Load data on page load
  useEffect(() => {
    getEmployees();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Employee Management</h1>

      {/* INPUTS */}
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Enter Salary"
        value={salary}
        onChange={(e) => setSalary(e.target.value)}
      />
      <br /><br />

      <button onClick={addEmployee}>Add Employee</button>

      {/* LIST */}
      <ul>
        {employees.map((e) => (
          <li key={e.id}>
            {e.name} - {e.salary}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;