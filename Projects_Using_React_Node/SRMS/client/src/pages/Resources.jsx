import React, { useEffect, useState } from 'react'
import { Resources as API, Courses } from '../services/api'

export default function Resources(){
  const [list, setList] = useState([])
  const [courses, setCourses] = useState([])
  const [form, setForm] = useState({ title:'', url:'', courseId:'' })
  const [editing, setEditing] = useState(null)

  const load = ()=> Promise.all([API.list(), Courses.list()]).then(([r,c])=>{ setList(r); setCourses(c) })
  useEffect(()=>{ load() }, [])

  const submit = async (e)=>{
    e.preventDefault()
    if(editing){
      await API.update(editing.id, form)
    } else {
      await API.create(form)
    }
    setForm({ title:'', url:'', courseId:'' })
    setEditing(null)
    load()
  }

  const edit = (item)=>{
    setEditing(item)
    setForm({ title:item.title, url:item.url, courseId:item.courseId||'' })
  }

  const remove = async (id)=>{
    await API.remove(id)
    load()
  }

  const courseTitle = (id)=> courses.find(c=>c.id===id)?.title || '—'

  return (
    <div className="card">
      <h2>Resources</h2>
      <form onSubmit={submit} className="card" style={{margin:'16px 0'}}>
        <div className="form-row">
          <input placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} required/>
          <input placeholder="URL" value={form.url} onChange={e=>setForm({...form, url:e.target.value})} required/>
        </div>
        <div className="form-row">
          <select value={form.courseId} onChange={e=>setForm({...form, courseId:e.target.value})}>
            <option value="">(Optional) Link to Course</option>
            {courses.map(c=> <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
        </div>
        <div className="actions" style={{marginTop:10}}>
          <button type="submit">{editing? 'Update' : 'Add'} Resource</button>
          {editing && <button type="button" onClick={()=>{ setEditing(null); setForm({ title:'', url:'', courseId:'' }); }}>Cancel</button>}
        </div>
      </form>

      <table>
        <thead><tr><th>Title</th><th>URL</th><th>Course</th><th>Actions</th></tr></thead>
        <tbody>
          {list.map(r=>(
            <tr key={r.id}>
              <td>{r.title}</td><td><a href={r.url} target="_blank" rel="noreferrer">{r.url}</a></td><td>{courseTitle(r.courseId)}</td>
              <td className="actions">
                <button onClick={()=>edit(r)}>Edit</button>
                <button onClick={()=>remove(r.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
