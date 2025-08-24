import { Router } from 'express';
import { readJSON, writeJSON, files } from '../utils/fileStore.js';
import { nanoid } from 'nanoid';

const router = Router();

router.get('/', async (req,res)=>{
  const list = await readJSON(files.students);
  res.json(list);
});

router.post('/', async (req,res)=>{
  const { name, email, phone, year } = req.body;
  if(!name || !email) return res.status(400).json({ error: 'name and email are required' });
  const list = await readJSON(files.students);
  const item = { id: nanoid(), name, email, phone: phone||'', year: year||'' , createdAt: new Date().toISOString() };
  list.push(item);
  await writeJSON(files.students, list);
  res.status(201).json(item);
});

router.put('/:id', async (req,res)=>{
  const id = req.params.id;
  const list = await readJSON(files.students);
  const idx = list.findIndex(x=>x.id===id);
  if(idx===-1) return res.status(404).json({ error: 'not found' });
  list[idx] = { ...list[idx], ...req.body, id };
  await writeJSON(files.students, list);
  res.json(list[idx]);
});

router.delete('/:id', async (req,res)=>{
  const id = req.params.id;
  let list = await readJSON(files.students);
  const before = list.length;
  list = list.filter(x=>x.id!==id);
  if(list.length===before) return res.status(404).json({ error: 'not found' });
  await writeJSON(files.students, list);
  res.json({ ok: true });
});

export default router;
