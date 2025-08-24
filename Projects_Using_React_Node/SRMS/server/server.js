import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import studentsRouter from './routes/students.js';
import coursesRouter from './routes/courses.js';
import enrollmentsRouter from './routes/enrollments.js';
import resourcesRouter from './routes/resources.js';
import authRouter from './routes/auth.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req,res)=>{
  res.json({ ok: true, service: 'SRMS API', version: '1.0.0' });
});

app.use('/api/students', studentsRouter);
app.use('/api/courses', coursesRouter);
app.use('/api/enrollments', enrollmentsRouter);
app.use('/api/resources', resourcesRouter);
app.use('/api/auth', authRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=>{
  console.log(`SRMS API running on http://localhost:${PORT}`);
});
