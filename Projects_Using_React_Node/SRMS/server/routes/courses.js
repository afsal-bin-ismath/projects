import { Router } from 'express';
import { readJSON, writeJSON, files } from '../utils/fileStore.js';
import { nanoid } from 'nanoid';

const router = Router();

router.get('/', async (req,res)=>{
  const list = await readJSON(files.courses);
  res.json(list);
});

router.post('/', async (req,res)=>{
  const { code, title, credits } = req.body;
  if(!code || !title) return res.status(400).json({ error: 'code and title are required' });
  const list = await readJSON(files.courses);
  const item = { id: nanoid(), code, title, credits: credits||3, createdAt: new Date().toISOString() };
  list.push(item);
  await writeJSON(files.courses, list);
  res.status(201).json(item);
});

router.put('/:id', async (req,res)=>{
  const id = req.params.id;
  const list = await readJSON(files.courses);
  const idx = list.findIndex(x=>x.id===id);
  if(idx===-1) return res.status(404).json({ error: 'not found' });
  list[idx] = { ...list[idx], ...req.body, id };
  await writeJSON(files.courses, list);
  res.json(list[idx]);
});

router.delete('/:id', async (req,res)=>{
  const id = req.params.id;
  let list = await readJSON(files.courses);
  const before = list.length;
  list = list.filter(x=>x.id!==id);
  if(list.length===before) return res.status(404).json({ error: 'not found' });
  await writeJSON(files.courses, list);
  res.json({ ok: true });
});

export default router;
