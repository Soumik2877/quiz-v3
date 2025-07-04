// MCQ questions array
const questions = [
    {
      question: "What is the capital of India?",
      options: ["Mumbai", "Delhi", "Kolkata", "Chennai"],
      answer: "b" // Delhi
    },
    {
      question: "What is 2 + 2?",
      options: ["3", "4", "5", "2"],
      answer: "b"
    },
    {
      question: "Which language is used for web apps?",
      options: ["Python", "C++", "JavaScript", "Java"],
      answer: "c"
    },
    {
      question: "What color is the sky?",
      options: ["Red", "Blue", "Green", "Yellow"],
      answer: "b"
    },
    {
      question: "Boiling point of water?",
      options: ["80°C", "90°C", "100°C", "110°C"],
      answer: "c"
    },
    {
      question: "Which is a planet?",
      options: ["Sun", "Moon", "Earth", "Cloud"],
      answer: "c"
    },
    {
      question: "Value of Pi (approx)?",
      options: ["2.14", "3.14", "4.13", "3.33"],
      answer: "b"
    },
    {
      question: "Which is a primary color?",
      options: ["Black", "Pink", "Red", "Gray"],
      answer: "c"
    },
    {
      question: "Gas plants absorb?",
      options: ["Oxygen", "Carbon Dioxide", "Hydrogen", "Nitrogen"],
      answer: "b"
    },
    {
      question: "Opposite of hot?",
      options: ["Cool", "Fire", "Cold", "Warm"],
      answer: "c"
    }
  ];
  
  const container = document.getElementById("questions-container");
  
  questions.forEach((q, i) => {
    const div = document.createElement("div");
    div.innerHTML = `<strong>${i + 1}. ${q.question}</strong><br>`;
    q.options.forEach((opt, j) => {
      const letter = String.fromCharCode(97 + j); // a, b, c, d
      div.innerHTML += `
        <input type="radio" name="q${i}" value="${letter}" required>
        <label>${opt}</label><br>
      `;
    });
    div.innerHTML += `<br>`;
    container.appendChild(div);
  });
  
  document.getElementById("quiz-form").addEventListener("submit", async function (e) {
    e.preventDefault();
  
    const formData = new FormData(this);
    const answers = [];
  
    for (let i = 0; i < questions.length; i++) {
      answers.push(formData.get(`q${i}`));
    }
  
    const studentInfo = JSON.parse(localStorage.getItem("studentInfo"));
  
    const res = await fetch("/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...studentInfo, answers }),
    });
  
    const data = await res.json();
    alert(`Quiz submitted! You scored: ${data.score}/10`);
    window.location.href = "index.html";
  });
  