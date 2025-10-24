import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function EmployeeForm({ onAddEmployee, onUpdateEmployee, employees = [] }) {
  const navigate = useNavigate()
  const { id } = useParams()
  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    location: '',
    salary: ''
  })
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)
  const [allEmployees, setAllEmployees] = useState([])

  // Fetch API employees and combine with custom employees
  useEffect(() => {
    const fetchApiEmployees = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const apiEmployees = await response.json()
        setAllEmployees([...employees, ...apiEmployees])
      } catch (error) {
        console.error('Error fetching API employees:', error)
        setAllEmployees(employees)
      }
    }
    
    fetchApiEmployees()
  }, [employees])

  // Load employee data for editing
  useEffect(() => {
    if (id && allEmployees.length > 0) {
      const employeeToEdit = allEmployees.find(emp => emp.id === parseInt(id))
      if (employeeToEdit) {
        setFormData({
          name: employeeToEdit.name || '',
          designation: employeeToEdit.company?.name || employeeToEdit.designation || '',
          location: employeeToEdit.address?.city || employeeToEdit.location || '',
          salary: employeeToEdit.salary || ''
        })
        setIsEditMode(true)
      } else {
        // Employee not found, redirect to form
        navigate('/form')
      }
    } else if (!id) {
      setIsEditMode(false)
      setFormData({
        name: '',
        designation: '',
        location: '',
        salary: ''
      })
    }
  }, [id, allEmployees, navigate])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    
    if (!formData.designation.trim()) {
      newErrors.designation = 'Designation is required'
    }
    
    if (!formData.location.trim()) {
      newErrors.location = 'Location is required'
    }
    
    if (!formData.salary.trim()) {
      newErrors.salary = 'Salary is required'
    } else if (isNaN(formData.salary) || parseFloat(formData.salary) <= 0) {
      newErrors.salary = 'Please enter a valid salary amount'
    }
    
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const formErrors = validateForm()
    
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors)
      return
    }
    
    if (isEditMode) {
      // Update existing employee
      const updatedEmployee = {
        ...formData,
        id: parseInt(id)
      }
      onUpdateEmployee(updatedEmployee)
      console.log('Updated Employee Data:', updatedEmployee)
    } else {
      // Add new employee
      onAddEmployee(formData)
      console.log('New Employee Data:', formData)
    }
    
    // Show success message
    setIsSubmitted(true)
    
    // Reset form and redirect after delay
    setTimeout(() => {
      setFormData({
        name: '',
        designation: '',
        location: '',
        salary: ''
      })
      setIsSubmitted(false)
      // Navigate to dashboard to see the updated/new employee
      navigate('/')
    }, 2000)
  }

  const handleReset = () => {
    setFormData({
      name: '',
      designation: '',
      location: '',
      salary: ''
    })
    setErrors({})
    setIsSubmitted(false)
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-8 col-lg-6">
        <div className="card shadow">
          <div className="card-header bg-primary text-white">
            <h3 className="card-title mb-0">
              <i className={`bi ${isEditMode ? 'bi-pencil-square' : 'bi-person-plus'} me-2`}></i>
              {isEditMode ? 'Edit Employee' : 'Add New Employee'}
            </h3>
          </div>
          <div className="card-body">
            {isSubmitted && (
              <div className="alert alert-success alert-dismissible fade show" role="alert">
                <i className="bi bi-check-circle me-2"></i>
                Employee {isEditMode ? 'updated' : 'added'} successfully! Redirecting to dashboard...
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setIsSubmitted(false)}
                ></button>
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Name <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter employee name"
                />
                {errors.name && (
                  <div className="invalid-feedback">{errors.name}</div>
                )}
              </div>

              <div className="mb-3">
                <label htmlFor="designation" className="form-label">
                  Designation <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className={`form-control ${errors.designation ? 'is-invalid' : ''}`}
                  id="designation"
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                  placeholder="Enter job designation"
                />
                {errors.designation && (
                  <div className="invalid-feedback">{errors.designation}</div>
                )}
              </div>

              <div className="mb-3">
                <label htmlFor="location" className="form-label">
                  Location <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className={`form-control ${errors.location ? 'is-invalid' : ''}`}
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Enter work location"
                />
                {errors.location && (
                  <div className="invalid-feedback">{errors.location}</div>
                )}
              </div>

              <div className="mb-4">
                <label htmlFor="salary" className="form-label">
                  Salary <span className="text-danger">*</span>
                </label>
                <div className="input-group">
                  <span className="input-group-text">$</span>
                  <input
                    type="number"
                    className={`form-control ${errors.salary ? 'is-invalid' : ''}`}
                    id="salary"
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    placeholder="Enter salary amount"
                    min="0"
                    step="0.01"
                  />
                  {errors.salary && (
                    <div className="invalid-feedback">{errors.salary}</div>
                  )}
                </div>
              </div>

              <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                <button
                  type="button"
                  className="btn btn-outline-secondary me-md-2"
                  onClick={() => navigate('/')}
                >
                  <i className="bi bi-arrow-left me-1"></i>
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary me-md-2"
                  onClick={handleReset}
                >
                  <i className="bi bi-arrow-clockwise me-1"></i>
                  Reset
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  <i className={`bi ${isEditMode ? 'bi-check-lg' : 'bi-plus-lg'} me-1`}></i>
                  {isEditMode ? 'Update Employee' : 'Add Employee'}
                </button>
              </div>
            </form>
          </div>
        </div>
        
        <div className="mt-4">
          <div className="card">
            <div className="card-body">
              <h6 className="card-title">✨ Employee Management:</h6>
              <ul className="mb-0 text-muted">
                <li><strong>Edit Any Employee:</strong> All employees can be edited</li>
                <li><strong>Add New Employees:</strong> Use this form to add employees</li>
                <li><strong>Delete Employees:</strong> Only custom employees can be deleted</li>
                <li><strong>Real-time Updates:</strong> Changes are applied immediately</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmployeeForm