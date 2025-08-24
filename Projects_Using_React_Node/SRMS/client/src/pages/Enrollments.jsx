import React, { useEffect, useState } from 'react'
import { Enrollments as API, Students, Courses } from '../services/api'

export default function Enrollments(){
  const [list, setList] = useState([])
  const [students, setStudents] = useState([])
  const [courses, setCourses] = useState([])
  const [form, setForm] = useState({ studentId:'', courseId:'' })

  const load = ()=> Promise.all([API.list(), Students.list(), Courses.list()])
    .then(([e,s,c])=>{ setList(e); setStudents(s); setCourses(c) })

  useEffect(()=>{ load() }, [])

  const submit = async (e)=>{
    e.preventDefault()
    await API.create(form).catch(err=>alert(err.message))
    setForm({ studentId:'', courseId:'' })
    load()
  }

  const remove = async (id)=>{
    await API.remove(id)
    load()
  }

  const nameOf = (id)=> students.find(s=>s.id===id)?.name || id
  const titleOf = (id)=> courses.find(c=>c.id===id)?.title || id

  return (
    <div className="card">
      <h2>Enrollments</h2>
      <form onSubmit={submit} className="card" style={{margin:'16px 0'}}>
        <div className="form-row">
          <select value={form.studentId} onChange={e=>setForm({...form, studentId:e.target.value})} required>
            <option value="">Select Student</option>
            {students.map(s=> <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <select value={form.courseId} onChange={e=>setForm({...form, courseId:e.target.value})} required>
            <option value="">Select Course</option>
            {courses.map(c=> <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
        </div>
        <div className="actions" style={{marginTop:10}}>
          <button type="submit">Enroll</button>
        </div>
      </form>

      <table>
        <thead><tr><th>Student</th><th>Course</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {list.map(e=>(
            <tr key={e.id}>
              <td>{nameOf(e.studentId)}</td><td>{titleOf(e.courseId)}</td><td>{e.status}</td>
              <td className="actions">
                <button onClick={()=>remove(e.id)}>Unenroll</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
