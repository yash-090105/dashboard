import { useEffect, useState } from "react";

function EmployeeTable() {
  const [employees, setEmployees] = useState([]);

useEffect(() => {
  fetch("http://127.0.0.1:8000/employees")
    .then((res) => res.json())
    .then((data) => setEmployees(data))
    .catch((err) => console.error(err));
}, []);


  return (
    <div className="table-container">
      <h2>Employee Onboarding Status</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Role</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp, index) => (
            <tr key={index}>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.role}</td>
              <td>
                <span
                  className={
                    emp.status === "Active"
                      ? "status active"
                      : "status leave"
                  }
                >
                  {emp.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;