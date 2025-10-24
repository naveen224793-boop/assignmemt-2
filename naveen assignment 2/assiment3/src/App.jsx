import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import EmployeeForm from './components/EmployeeForm'

function App() {
  const [employees, setEmployees] = useState([])

  const addEmployee = (newEmployee) => {
    // Generate a unique ID for the new employee
    const employeeWithId = {
      ...newEmployee,
      id: Date.now(), // Simple ID generation using timestamp
      email: `${newEmployee.name.toLowerCase().replace(/\s+/g, '.')}@company.com`,
      phone: '(555) 123-4567', // Default phone
      company: { name: newEmployee.designation }, // Use designation as company role
      address: { city: newEmployee.location },
      isCustom: true // Flag to identify custom employees
    }
    
    setEmployees(prevEmployees => [employeeWithId, ...prevEmployees])
  }

  const updateEmployee = (updatedEmployee) => {
    // Check if it's a custom employee or API employee
    const isCustomEmployee = employees.some(emp => emp.id === updatedEmployee.id)
    
    if (isCustomEmployee) {
      // Update custom employee
      setEmployees(prevEmployees => 
        prevEmployees.map(emp => 
          emp.id === updatedEmployee.id ? {
            ...updatedEmployee,
            email: `${updatedEmployee.name.toLowerCase().replace(/\s+/g, '.')}@company.com`,
            phone: updatedEmployee.phone || '(555) 123-4567',
            company: { name: updatedEmployee.designation },
            address: { city: updatedEmployee.location },
            isCustom: true
          } : emp
        )
      )
    } else {
      // Convert API employee to custom employee
      const convertedEmployee = {
        ...updatedEmployee,
        email: `${updatedEmployee.name.toLowerCase().replace(/\s+/g, '.')}@company.com`,
        phone: '(555) 123-4567',
        company: { name: updatedEmployee.designation },
        address: { city: updatedEmployee.location },
        isCustom: true
      }
      setEmployees(prevEmployees => [convertedEmployee, ...prevEmployees])
    }
  }

  const deleteEmployee = (employeeId) => {
    setEmployees(prevEmployees => 
      prevEmployees.filter(emp => emp.id !== employeeId)
    )
  }

  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="container mt-4">
          <Routes>
            <Route 
              path="/" 
              element={
                <Dashboard 
                  customEmployees={employees} 
                  onDeleteEmployee={deleteEmployee}
                />
              } 
            />
            <Route 
              path="/form" 
              element={
                <EmployeeForm 
                  onAddEmployee={addEmployee} 
                  onUpdateEmployee={updateEmployee}
                  employees={employees}
                />
              } 
            />
            <Route 
              path="/form/:id" 
              element={
                <EmployeeForm 
                  onAddEmployee={addEmployee} 
                  onUpdateEmployee={updateEmployee}
                  employees={employees}
                />
              } 
            />
          </Routes>
        </div>
      </div>
    </Router>
  )
}

export default App