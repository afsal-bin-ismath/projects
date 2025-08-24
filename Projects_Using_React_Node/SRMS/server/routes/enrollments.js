import { Router } from 'express';
import { readJSON, writeJSON, files } from '../utils/fileStore.js';
import { nanoid } from 'nanoid';

const router = Router();

router.get('/', async (req,res)=>{
  const list = await readJSON(files.enrollments);
  res.json(list);
});

router.post('/', async (req,res)=>{
  const { studentId, courseId, status } = req.body;
  if(!studentId || !courseId) return res.status(400).json({ error: 'studentId and courseId are required' });
  const list = await readJSON(files.enrollments);
  const exists = list.find(e=>e.studentId===studentId && e.courseId===courseId);
  if(exists) return res.status(409).json({ error: 'already enrolled' });
  const item = { id: nanoid(), studentId, courseId, status: status||'enrolled', createdAt: new Date().toISOString() };
  list.push(item);
  await writeJSON(files.enrollments, list);
  res.status(201).json(item);
});

router.delete('/:id', async (req,res)=>{
  const id = req.params.id;
  let list = await readJSON(files.enrollments);
  const before = list.length;
  list = list.filter(x=>x.id!==id);
  if(list.length===before) return res.status(404).json({ error: 'not found' });
  await writeJSON(files.enrollments, list);
  res.json({ ok: true });
});

export default router;
