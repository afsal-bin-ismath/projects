import React, { useEffect, useState } from 'react'
import { Students, Courses, Enrollments, Resources } from '../services/api'

export default function Dashboard(){
  const [stats, setStats] = useState({ students:0, courses:0, enrollments:0, resources:0 })
  useEffect(()=>{
    Promise.all([Students.list(), Courses.list(), Enrollments.list(), Resources.list()])
      .then(([s,c,e,r])=> setStats({ students:s.length, courses:c.length, enrollments:e.length, resources:r.length }))
      .catch(()=>{})
  },[])
  return (
    <div className="grid">
      <div className="card"><h3>Students</h3><div style={{fontSize:36}}>{stats.students}</div></div>
      <div className="card"><h3>Courses</h3><div style={{fontSize:36}}>{stats.courses}</div></div>
      <div className="card"><h3>Enrollments</h3><div style={{fontSize:36}}>{stats.enrollments}</div></div>
      <div className="card"><h3>Resources</h3><div style={{fontSize:36}}>{stats.resources}</div></div>
    </div>
  )
}
