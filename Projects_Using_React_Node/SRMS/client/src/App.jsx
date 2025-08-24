import React from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import Students from './pages/Students.jsx'
import Courses from './pages/Courses.jsx'
import Enrollments from './pages/Enrollments.jsx'
import Resources from './pages/Resources.jsx'
import Login from './pages/Login.jsx'

export default function App(){
  return (
    <>
      <header>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <strong>🎓 SRMS</strong>
          <span className="small">JSON-backed demo</span>
        </div>
        <nav>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/students">Students</NavLink>
          <NavLink to="/courses">Courses</NavLink>
          <NavLink to="/enrollments">Enrollments</NavLink>
          <NavLink to="/resources">Resources</NavLink>
          <NavLink to="/login">Login</NavLink>
        </nav>
      </header>
      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard/>} />
          <Route path="/students" element={<Students/>} />
          <Route path="/courses" element={<Courses/>} />
          <Route path="/enrollments" element={<Enrollments/>} />
          <Route path="/resources" element={<Resources/>} />
          <Route path="/login" element={<Login/>} />
        </Routes>
      </div>
    </>
  )
}
