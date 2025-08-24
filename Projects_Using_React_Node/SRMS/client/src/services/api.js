const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';

async function req(path, options={}){
  const res = await fetch(`${API}${path}`, { headers:{'Content-Type':'application/json'}, ...options });
  if(!res.ok){
    const err = await res.json().catch(()=>({error:'Request failed'}));
    throw new Error(err.error || 'Request failed');
  }
  return res.json();
}

export const Students = {
  list: ()=> req('/api/students'),
  create: (data)=> req('/api/students', { method:'POST', body: JSON.stringify(data)}),
  update: (id, data)=> req(`/api/students/${id}`, { method:'PUT', body: JSON.stringify(data)}),
  remove: (id)=> req(`/api/students/${id}`, { method:'DELETE' }),
};

export const Courses = {
  list: ()=> req('/api/courses'),
  create: (data)=> req('/api/courses', { method:'POST', body: JSON.stringify(data)}),
  update: (id, data)=> req(`/api/courses/${id}`, { method:'PUT', body: JSON.stringify(data)}),
  remove: (id)=> req(`/api/courses/${id}`, { method:'DELETE' }),
};

export const Enrollments = {
  list: ()=> req('/api/enrollments'),
  create: (data)=> req('/api/enrollments', { method:'POST', body: JSON.stringify(data)}),
  remove: (id)=> req(`/api/enrollments/${id}`, { method:'DELETE' }),
};

export const Resources = {
  list: ()=> req('/api/resources'),
  create: (data)=> req('/api/resources', { method:'POST', body: JSON.stringify(data)}),
  update: (id, data)=> req(`/api/resources/${id}`, { method:'PUT', body: JSON.stringify(data)}),
  remove: (id)=> req(`/api/resources/${id}`, { method:'DELETE' }),
};

export const Auth = {
  register: (data)=> req('/api/auth/register', { method:'POST', body: JSON.stringify(data)}),
  login: (data)=> req('/api/auth/login', { method:'POST', body: JSON.stringify(data)}),
};
