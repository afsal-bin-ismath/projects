import React, { useEffect, useState } from 'react'
import { Students as API } from '../services/api'

export default function Students(){
  const [list, setList] = useState([])
  const [form, setForm] = useState({ name:'', email:'', phone:'', year:'' })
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
    setForm({ name:'', email:'', phone:'', year:'' })
    setEditing(null)
    load()
  }

  const edit = (item)=>{
    setEditing(item)
    setForm({ name:item.name, email:item.email, phone:item.phone||'', year:item.year||'' })
  }

  const remove = async (id)=>{
    await API.remove(id)
    load()
  }

  return (
    <div className="card">
      <h2>Students</h2>
      <form onSubmit={submit} className="card" style={{margin:'16px 0'}}>
        <div className="form-row">
          <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required/>
          <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required/>
        </div>
        <div className="form-row">
          <input placeholder="Phone" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})}/>
          <input placeholder="Year (e.g., I, II, III)" value={form.year} onChange={e=>setForm({...form, year:e.target.value})}/>
        </div>
        <div className="actions" style={{marginTop:10}}>
          <button type="submit">{editing? 'Update' : 'Add'} Student</button>
          {editing && <button type="button" onClick={()=>{ setEditing(null); setForm({ name:'', email:'', phone:'', year:'' }); }}>Cancel</button>}
        </div>
      </form>

      <table>
        <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Year</th><th>Actions</th></tr></thead>
        <tbody>
          {list.map(s=>(
            <tr key={s.id}>
              <td>{s.name}</td><td>{s.email}</td><td>{s.phone}</td><td>{s.year}</td>
              <td className="actions">
                <button onClick={()=>edit(s)}>Edit</button>
                <button onClick={()=>remove(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
