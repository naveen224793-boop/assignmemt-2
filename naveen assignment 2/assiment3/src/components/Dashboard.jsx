import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Dashboard({ customEmployees = [], onDeleteEmployee }) {
  const [apiUsers, setApiUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [employeeToDelete, setEmployeeToDelete] = useState(null)

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        if (!response.ok) {
          throw new Error('Failed to fetch users')
        }
        const data = await response.json()
        setApiUsers(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  // Combine custom employees with API users
  const allEmployees = [...customEmployees, ...apiUsers]

  const handleDeleteClick = (employee) => {
    setEmployeeToDelete(employee)
    setShowDeleteModal(true)
  }

  const confirmDelete = () => {
    if (employeeToDelete && onDeleteEmployee) {
      onDeleteEmployee(employeeToDelete.id)
    }
    setShowDeleteModal(false)
    setEmployeeToDelete(null)
  }

  if (loading) {
    return (
      <div className="text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading employee data...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        <h4 className="alert-heading">Error!</h4>
        <p>Failed to load employee data: {error}</p>
      </div>
    )
  }

  return (
    <div>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="text-primary">Employee Dashboard</h2>
          <div>
            <Link to="/form" className="btn btn-success me-3">
              <i className="bi bi-plus-lg me-1"></i>
              Add Employee
            </Link>
            <span className="badge bg-secondary fs-6">{allEmployees.length} Total</span>
          </div>
        </div>      {/* Show message when no employees added yet */}
      {customEmployees.length === 0 && (
        <div className="alert alert-info" role="alert">
          <i className="bi bi-info-circle me-2"></i>
          <strong>Manage Employees:</strong> You can edit any employee below or add new ones using the form.
        </div>
      )}

      {/* Card View */}
      <div className="row">
        {allEmployees.map((user, index) => (
          <div key={user.id} className="col-md-6 col-lg-4 mb-4">
            <div className={`card h-100 shadow-sm ${customEmployees.some(emp => emp.id === user.id) ? 'border-success' : ''}`}>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <h5 className="card-title text-primary mb-0">{user.name}</h5>
                  <div>
                    <span className="badge bg-primary">{index + 1}</span>
                  </div>
                </div>
                <div className="mb-2">
                  <i className="bi bi-envelope me-2"></i>
                  <span className="text-muted">{user.email}</span>
                </div>
                <div className="mb-2">
                  <i className="bi bi-phone me-2"></i>
                  <span className="text-muted">{user.phone}</span>
                </div>
                <div className="mb-2">
                  <i className="bi bi-building me-2"></i>
                  <span className="text-muted">{user.company?.name || 'N/A'}</span>
                </div>
                <div className="mb-2">
                  <i className="bi bi-geo-alt me-2"></i>
                  <span className="text-muted">{user.address?.city || 'N/A'}</span>
                </div>
                {user.salary && (
                  <div className="mb-3">
                    <span className="badge bg-info">Salary: ${parseFloat(user.salary).toLocaleString()}</span>
                  </div>
                )}
                
                {/* Action buttons for all employees */}
                <div className="mt-3 d-flex gap-2">
                  <Link 
                    to={`/form/${user.id}`} 
                    className="btn btn-outline-primary btn-sm flex-fill"
                  >
                    <i className="bi bi-pencil me-1"></i>
                    Edit
                  </Link>
                  {/* Only allow delete for custom employees */}
                  {customEmployees.some(emp => emp.id === user.id) && (
                    <button 
                      className="btn btn-outline-danger btn-sm flex-fill"
                      onClick={() => handleDeleteClick(user)}
                    >
                      <i className="bi bi-trash me-1"></i>
                      Delete
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal show d-block" tabIndex="-1" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Delete</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setShowDeleteModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to delete <strong>{employeeToDelete?.name}</strong>?</p>
                <p className="text-muted">This action cannot be undone.</p>
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => setShowDeleteModal(false)}
                >
                  Cancel
                </button>
                <button 
                  type="button" 
                  className="btn btn-danger" 
                  onClick={confirmDelete}
                >
                  <i className="bi bi-trash me-1"></i>
                  Delete Employee
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Table View Alternative (commented out) */}
      {/*
      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Company</th>
              <th>City</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>{user.company.name}</td>
                <td>{user.address.city}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      */}
    </div>
  )
}

export default Dashboard