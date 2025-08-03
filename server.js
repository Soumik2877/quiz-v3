const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');
const Student = require('./models/Student');

const app = express();
const PORT = 3001;

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

require('dotenv').config();
mongoose.connect('mongodb+srv://soumik:soumik1234@cluster0.wf3htff.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => console.log('Connected to MongoDB Atlas'))
  .catch(err => console.error('MongoDB connection error:', err));



app.post('/submit', async (req, res) => {
  const { name, className, section, rollNo, answers } = req.body;

  const correctAnswersByClass = {
    "3": [
      "c","c","b","c","c","b","a","c","b","b","b","d","c","b","c",
      ["a","b","c"],["a","b","c"],["a","b"],["a","b"],["a","b","c"],["a","b"],["a","c"],["a","b"],["a","b","d"],["a","b","c"],
      "a","a","a","c","d"
    ],
    "4": [
      "b","c","c","c","c","b","b","c","b","c","b","c","b","b","c",
      ["a","b"],["a","b","c"],["a","b","d"],["a","b"],["a","b","c"],["a","b","c"],["b"],["a"],["a","c"],["a","c"],
      "a","a","d","d","d"
    ],
    "5":[
      "c","b","b","a","c","b","c","c","c","c","a","c","c","b","c",
      ["a","b","c"],["a","b","c"],["a","b","c"],["a","b","c"],["a","c"],["b","c"],["a","b"],["a","d"],["a","b","c"],["b","c"],
      "a","a","d","d","d"
    ],
    "6":[
      "b","c","b","b","c","c","c","c","c","c","c","b","b","c","c",
      ["a","b","c","d"], ["a","b"], ["a","b","c"], ["a","b"], ["a","b","d"], ["a"], ["b","c"], ["a","b","c"], ["b","c"], ["a","b","c"],
      "a","a","d","c","a"
    ],
    "7":[
      "c","b","c","b","b","c","c","d","d","c","c","b","b","b","b",
      ["a","b","c"],["a"],["a","b"],["a","b","c"],["a","b","d"],["a","b","c"],["a","b","c","d"],["a","b","d"],["b"],["a","b","d"],
      "a","d","c","a","c"
    ],
    "8":[
      "c","b","c","b","b","b","c","c","d","a","b","c","c","a","c",
      ["a","b","c"],["a","b"],["a","c","d"],["a","c","d"],["a","b","c"],["a","c"],["b","c","d"],["a","b","d"],["a","c"],["a","b","c","d"],
      "a","","a","a","c"
    ],
    "9":[
      "d","c","a","c","b","c","d","b","c","c","d","b","d","b","d",
      ["a","b","c"],["a","b","d"],["a","b","c"],["a","b","d"],["a","b","d"],["a","b"],["a","c","d"],["a","c","d"],["a","b","d"],["a","b","c"],
      "a","c","a","a","d"
    ],
    "10": [
     "c","b","b","c","d","b","b","a","c","b","a","c","b","b","c",
     ["a","b","d"],["a","c","d"],["a","b","c"],["a","b","c"],["a","b","d"],["a","b","c"],["a","b","c"],["a","b","c"],["a","b","d"],["a","b","d"],
     "a","d","c","a","a"
    ]
  };

  const key = correctAnswersByClass[className];
  if (!key) return res.status(400).json({ error: 'Unknown class' });

  let score = 0;
  let totalMarks = 0;


  for (let i = 0; i < key.length; i++) {
    const correct = key[i];
    const given = answers[i] ?? (Array.isArray(correct) ? [] : "");
  
    if (Array.isArray(correct)) {
      totalMarks += 2;
  
      const correctSet = new Set(correct.map(opt => opt.toLowerCase().trim()));
      const givenSet = new Set((Array.isArray(given) ? given : []).map(opt => opt.toLowerCase().trim()));
  
      let partialScore = 0;
      const marksPerCorrect = 2 / correct.length;
  
      for (const option of givenSet) {
        if (correctSet.has(option)) {
          partialScore += marksPerCorrect;
        }
      }
  
      // Optional: Cap partialScore to 2 max
      if (partialScore > 2) partialScore = 2;
  
      score += partialScore;
    } else {
      totalMarks += 1;
      if (typeof given === "string" && given.toLowerCase().trim() === correct.toLowerCase().trim()) {
        score += 1;
      }
    }  
  }

  /* send both scores if you like */
res.json({ score, totalMarks });


    const student = new Student({
      name,
      className,
      section,
      rollNo,
      answers,
      score,
    });

    await student.save();

    // ✅ Only one response
    res.json({ message: 'Submission successful', score});
});


app.listen(PORT, () => {
  console.log(`Server running at Nopany HIGH : http://localhost:${PORT}`);
});