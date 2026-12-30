import express from 'express';
import cors from 'cors';

export const createApp = () => {

const app = express();
app.use(cors());
app.use(express.json());

let tasks = [
  { id: 1, title: 'Setup Git Workflow', completed: true },
  { id: 2, title: 'Write Automated Tests', completed: false }
];
 
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Backend is healthy' });
});

app.get('/api/tasks', (req, res) => {
  res.status(200).json(tasks);
});

app.post('/api/tasks', (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Task title is required' });
  }
  const newTask = { id: tasks.length + 1, title, completed: false };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

return app;

}

export default createApp();
