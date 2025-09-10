// src/components/EmployeeTable.jsx
export default function EmployeeTable({ data, onEdit, onDelete }) {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title mb-3">Employees List</h5>
        <table className="table table-striped align-middle">
          <thead>
            <tr>
              <th>Emp Id</th>
              <th>Emp Name</th>
              <th>Designation</th>
              <th>Department</th>
              <th>Date of Joining</th>
              <th>Contact Details</th>
              <th>Is Active</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data && data.length > 0 ? (
              data.map((emp, idx) => (
                <tr key={emp.EmployeeId ?? idx}>
                  <td>{emp.EmployeeId ?? idx + 1}</td>
                  <td>{emp.EmployeeName}</td>
                  <td>{emp.Designation}</td>
                  <td>{emp.departments?.DepartmentName || "N/A"}</td>
                  <td>{emp.DateOfJoining || "N/A"}</td>
                  <td>{emp.Contact}</td>
                  <td>{emp.IsActive ? "Yes" : "No"}</td>
                  <td>
                    <div className="d-flex justify-content-end gap-2">
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => onEdit(emp)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => {
                          if (confirm("Do you really want to delete?")) {
                            onDelete(emp.EmployeeId);
                          }
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="text-center py-4">
                  No Records!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
