import { Router } from 'express';
import { readJSON, writeJSON, files } from '../utils/fileStore.js';
import { nanoid } from 'nanoid';

const router = Router();

router.get('/', async (req,res)=>{
  const list = await readJSON(files.resources);
  res.json(list);
});

router.post('/', async (req,res)=>{
  const { title, url, courseId } = req.body;
  if(!title || !url) return res.status(400).json({ error: 'title and url are required' });
  const list = await readJSON(files.resources);
  const item = { id: nanoid(), title, url, courseId: courseId||null, createdAt: new Date().toISOString() };
  list.push(item);
  await writeJSON(files.resources, list);
  res.status(201).json(item);
});

router.put('/:id', async (req,res)=>{
  const id = req.params.id;
  const list = await readJSON(files.resources);
  const idx = list.findIndex(x=>x.id===id);
  if(idx===-1) return res.status(404).json({ error: 'not found' });
  list[idx] = { ...list[idx], ...req.body, id };
  await writeJSON(files.resources, list);
  res.json(list[idx]);
});

router.delete('/:id', async (req,res)=>{
  const id = req.params.id;
  let list = await readJSON(files.resources);
  const before = list.length;
  list = list.filter(x=>x.id!==id);
  if(list.length===before) return res.status(404).json({ error: 'not found' });
  await writeJSON(files.resources, list);
  res.json({ ok: true });
});

export default router;
