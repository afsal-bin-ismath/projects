import React, { useEffect, useState } from 'react'
import { Courses as API } from '../services/api'

export default function Courses(){
  const [list, setList] = useState([])
  const [form, setForm] = useState({ code:'', title:'', credits:3 })
  const [editing, setEditing] = useState(null)

  const load = ()=> API.list().then(setList)
  useEffect(()=>{ load() }, [])

  const submit = async (e)=>{
    e.preventDefault()
    if(editing){
      await API.update(editing.id, form)
    } else {
      await API.create(form)
    }
    setForm({ code:'', title:'', credits:3 })
    setEditing(null)
    load()
  }

  const edit = (item)=>{
    setEditing(item)
    setForm({ code:item.code, title:item.title, credits:item.credits })
  }

  const remove = async (id)=>{
    await API.remove(id)
    load()
  }

  return (
    <div className="card">
      <h2>Courses</h2>
      <form onSubmit={submit} className="card" style={{margin:'16px 0'}}>
        <div className="form-row">
          <input placeholder="Code (e.g., CS101)" value={form.code} onChange={e=>setForm({...form, code:e.target.value})} required/>
          <input placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} required/>
        </div>
        <div className="form-row">
          <input type="number" placeholder="Credits" value={form.credits} onChange={e=>setForm({...form, credits:Number(e.target.value)})}/>
        </div>
        <div className="actions" style={{marginTop:10}}>
          <button type="submit">{editing? 'Update' : 'Add'} Course</button>
          {editing && <button type="button" onClick={()=>{ setEditing(null); setForm({ code:'', title:'', credits:3 }); }}>Cancel</button>}
        </div>
      </form>

      <table>
        <thead><tr><th>Code</th><th>Title</th><th>Credits</th><th>Actions</th></tr></thead>
        <tbody>
          {list.map(c=>(
            <tr key={c.id}>
              <td>{c.code}</td><td>{c.title}</td><td>{c.credits}</td>
              <td className="actions">
                <button onClick={()=>edit(c)}>Edit</button>
                <button onClick={()=>remove(c.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
