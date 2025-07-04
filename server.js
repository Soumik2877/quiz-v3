const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');
const Student = require('./models/Student');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB Connection
mongoose.connect('mongodb+srv://soumikproject2003:soumik1234@quiz.x5zhrcx.mongodb.net/?retryWrites=true&w=majority&appName=quiz', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Submit route
app.post('/submit', async (req, res) => {
  const { name, className, section, rollNo, answers } = req.body;

  const correctAnswers = ['b', 'b', 'c', 'b', 'c', 'c', 'b', 'c', 'b', 'c'];

  let score = 0;
  for (let i = 0; i < answers.length; i++) {
    if (answers[i].toLowerCase().trim() === correctAnswers[i]) score++;
  }

  const student = new Student({
    name,
    className,
    section,
    rollNo,
    answers,
    score,
  });

  await student.save();
  res.json({ message: 'Submission successful', score });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
