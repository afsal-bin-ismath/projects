import { Router } from 'express';
import { readJSON, writeJSON, files } from '../utils/fileStore.js';
import bcrypt from 'bcryptjs';
import { nanoid } from 'nanoid';

const router = Router();

router.post('/register', async (req,res)=>{
  const { name, email, password } = req.body;
  if(!name || !email || !password) return res.status(400).json({ error: 'name, email, password required' });
  const users = await readJSON(files.users);
  if(users.find(u=>u.email===email)) return res.status(409).json({ error: 'email already used' });
  const hash = await bcrypt.hash(password, 10);
  const user = { id: nanoid(), name, email, password: hash, role: 'admin', createdAt: new Date().toISOString() };
  users.push(user);
  await writeJSON(files.users, users);
  res.status(201).json({ id: user.id, name: user.name, email: user.email, role: user.role });
});

router.post('/login', async (req,res)=>{
  const { email, password } = req.body;
  const users = await readJSON(files.users);
  const user = users.find(u=>u.email===email);
  if(!user) return res.status(401).json({ error: 'invalid credentials' });
  const ok = await bcrypt.compare(password, user.password);
  if(!ok) return res.status(401).json({ error: 'invalid credentials' });
  res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
});

export default router;
