import React, { useState } from 'react'
import { Auth } from '../services/api'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [mode, setMode] = useState('login')
  const [user, setUser] = useState(null)

  const submit = async (e)=>{
    e.preventDefault()
    try {
      let res
      if(mode==='register') res = await Auth.register({ name, email, password })
      else res = await Auth.login({ email, password })
      setUser(res)
    } catch(err){
      alert(err.message)
    }
  }

  return (
    <div className="card">
      <h2>{mode==='login' ? 'Login' : 'Register'}</h2>
      <form onSubmit={submit} className="card" style={{margin:'16px 0'}}>
        {mode==='register' && <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required/>}
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required/>
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required/>
        <div className="actions" style={{marginTop:10}}>
          <button type="submit">{mode==='login' ? 'Login' : 'Create Account'}</button>
          <button type="button" onClick={()=> setMode(mode==='login' ? 'register' : 'login')}>
            Switch to {mode==='login' ? 'Register' : 'Login'}
          </button>
        </div>
      </form>
      {user && <div className="card"><strong>Welcome, {user.name}</strong><div className="small">Role: {user.role}</div></div>}
    </div>
  )
}
