
//Version 1 : 
// const questionsByClass = {
//     "3": [
//       { question: "2 + 2 = ?", options: ["3", "4", "5", "6"], answer: "b" },
//       { question: "What color is the sky?", options: ["Red", "Blue", "Green", "Pink"], answer: "b" },
//       // Add 8 more questions for class 3
//     ],
//     "4": [
//       { question: "5 - 2 = ?", options: ["2", "3", "4", "5"], answer: "b" },
//       { question: "What is H2O?", options: ["Salt", "Water", "Sugar", "Oxygen"], answer: "b" },
//       // Add 8 more questions for class 4
//     ],
//     "10": [
//       { question: "What is the capital of India?", options: ["Mumbai", "Delhi", "Kolkata", "Chennai"], answer: "b" },
//       { question: "Value of Pi (approx)?", options: ["2.14", "3.14", "4.13", "3.33"], answer: "b" },
//       // Add 8 more questions for class 10
//     ]
//   };
  
//   const student = JSON.parse(localStorage.getItem("studentInfo"));
//   const questions = questionsByClass[student.className];
  
//   const container = document.getElementById("questions-container");
  
  
// questions.forEach((q, i) => {
//     const div = document.createElement("div");
//     div.className = "question-block";
//     div.innerHTML = `<p>${i + 1}. ${q.question}</p>`;
  
//     q.options.forEach((opt, j) => {
//       const letter = String.fromCharCode(65 + j); // A, B, C, D
//       const value = String.fromCharCode(97 + j);  // a, b, c, d
//       const id = `q${i}_${value}`;
  
//       div.innerHTML += `
//         <label class="option-label" for="${id}">
//           <input type="radio" name="q${i}" value="${value}" id="${id}" required>
//           <span class="option-letter">${letter}.</span> ${opt}
//         </label>
//       `;
//     });
  
//     container.appendChild(div);
//   });
  
  
//   document.getElementById("quiz-form").addEventListener("submit", async function (e) {
//     e.preventDefault();
//     const formData = new FormData(this);
//     const answers = [];
//     for (let i = 0; i < questions.length; i++) {
//       answers.push(formData.get(`q${i}`));
//     }
  
//     const res = await fetch("/submit", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ ...student, answers }),
//     });
  
//     const data = await res.json();
//     alert(`Quiz submitted! You scored: ${data.score}/${questions.length}`);
//     window.location.href = "index.html";
//   });
  





//Version 2: 
//const questionsByClass = {
//   "3": [
//     { question: "2 + 2 = ?", options: ["3", "4", "5", "6"], answer: "b" },
//     { question: "What color is the sky?", options: ["Red", "Blue", "Green", "Pink"], answer: "b" },
//     // Add more questions
//   ],
//   "4": [
//     { question: "5 - 2 = ?", options: ["2", "3", "4", "5"], answer: "b" },
//     { question: "What is H2O?", options: ["Salt", "Water", "Sugar", "Oxygen"], answer: "b" },
//     // Add more questions
//   ],
//   "10": [
//     { question: "What is the capital of India?", options: ["Mumbai", "Delhi", "Kolkata", "Chennai"], answer: "b" },
//     { question: "Value of Pi (approx)?", options: ["2.14", "3.14", "4.13", "3.33"], answer: "b" },
//     // Add more questions
//   ]
// };

// const student = JSON.parse(localStorage.getItem("studentInfo"));
// if (!student || !student.className) {
//   alert("Student info not found. Redirecting...");
//   window.location.href = "index.html";
// }

// const questions = questionsByClass[student.className];
// const container = document.getElementById("questions-container");

// // ✅ Add Timer Display
// const timerElement = document.createElement("div");
// timerElement.id = "timer";
// timerElement.style = "font-size: 20px; color: red; margin: 10px 0;";
// container.parentNode.insertBefore(timerElement, container);

// // ✅ Render Questions
// questions.forEach((q, i) => {
//   const div = document.createElement("div");
//   div.className = "question-block";
//   div.innerHTML = `<p>${i + 1}. ${q.question}</p>`;

//   q.options.forEach((opt, j) => {
//     const letter = String.fromCharCode(65 + j); // A, B, C, D
//     const value = String.fromCharCode(97 + j);  // a, b, c, d
//     const id = `q${i}_${value}`;

//     div.innerHTML += `
//       <label class="option-label" for="${id}">
//         <input type="radio" name="q${i}" value="${value}" id="${id}" required>
//         <span class="option-letter">${letter}.</span> ${opt}
//       </label>
//     `;
//   });

//   container.appendChild(div);
// });

// // ✅ TIMER: 60 minutes countdown and auto-submit
// let timeLeft = 15 * 1; // seconds
// const countdown = setInterval(() => {
//   const minutes = Math.floor(timeLeft / 60);
//   const seconds = timeLeft % 60;
//   timerElement.textContent = `Time Left: ${minutes}m ${seconds < 10 ? '0' : ''}${seconds}s`;
//   timeLeft--;

//   if (timeLeft < 0) {
//     clearInterval(countdown);
//     timerElement.textContent = "Time's up! Auto-submitting...";
//     autoSubmit();
//   }
// }, 1000);

// // ✅ Manual Submission
// document.getElementById("quiz-form").addEventListener("submit", function (e) {
//   e.preventDefault();
//   clearInterval(countdown);
//   autoSubmit();
// });

// // ✅ Auto-Submit Logic
// async function autoSubmit() {
//   const form = document.getElementById("quiz-form");
//   const formData = new FormData(form);
//   const answers = [];

//   for (let i = 0; i < questions.length; i++) {
//     answers.push(formData.get(`q${i}`) || ""); // defaults to "" if unanswered
//   }

//   try {
//     const res = await fetch("/submit", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ ...student, answers }),
//     });

//     const data = await res.json();
//     alert(`Quiz submitted! You scored: ${data.score}/${questions.length}`);
//     window.location.href = "index.html"; // or results page
//   } catch (error) {
//     alert("Error submitting quiz.");
//   }

 
// }


// Version 3: 

const questionsByClass = {
  "3": [
    { question: "2 + 2 = ?", options: ["3", "4", "5", "6"], answer: "b" },
    { question: "What color is the sky?", options: ["Red", "Blue", "Green", "Pink"], answer: "b" },
    // Add more questions
  ],
  "4": [
    { question: "5 - 2 = ?", options: ["2", "3", "4", "5"], answer: "b" },
    { question: "What is H2O?", options: ["Salt", "Water", "Sugar", "Oxygen"], answer: "b" },
    // Add more questions
  ],
  "10": [
    { question: "What is the capital of India?", options: ["Mumbai", "Delhi", "Kolkata", "Chennai"], answer: "b" },
    { question: "Value of Pi (approx)?", options: ["2.14", "3.14", "4.13", "3.33"], answer: "b" },
    // Add more questions
  ]
};

const student = JSON.parse(localStorage.getItem("studentInfo"));

if (!student || !student.className) {
  alert("Student info not found. Redirecting...");
  window.location.href = "index.html";
}

const questions = questionsByClass[student.className];
const container = document.getElementById("questions-container");

questions.forEach((q, i) => {
  const isMulti = Array.isArray(q.answer);

   // 🟨 Insert Yellow Paper Heading before first question
   if (i === 0) {
    const yellowHeading = document.createElement("div");
    yellowHeading.textContent = "Yellow Paper: Multiple Choice Questions (Single Correct)";
    yellowHeading.className = "section-heading yellow";
    container.appendChild(yellowHeading);
  }

  // 💗 Insert Pink Paper Heading before 11th question
  if (i === 15) {
    const pinkHeading = document.createElement("div");
    pinkHeading.textContent = "Pink Paper: Section 1 : Multiple Selection Questions (Multiple Correct)";
    pinkHeading.className = "section-heading pink";
    container.appendChild(pinkHeading);
  }
  if (i === 25) {
    const pinkHeading = document.createElement("div");
    pinkHeading.textContent = "Pink Paper:Section 2: Assertion and Reasoning Questions";
    pinkHeading.className = "section-heading pink";
    container.appendChild(pinkHeading);
  }

// ✅ Add Timer Display
const timerElement = document.createElement("div");
timerElement.id = "timer";
//timerElement.style = "font-size: 20px; color: red; margin: 10px 0;";
timerElement.style = "font-size: 20px; color: #fff; margin: 10px 0px; border: 2px solid black; border-radius: 17px; width: 205px; padding: 10px; background-color: red;";

container.parentNode.insertBefore(timerElement, container);

// ✅ Render Questions
// questions.forEach((q, i) => {
//   const div = document.createElement("div");
//   div.className = "question-block";
//   div.innerHTML = `<p>${i + 1}. ${q.question}</p>`;

//   q.options.forEach((opt, j) => {
//     const letter = String.fromCharCode(65 + j); // A, B, C, D
//     const value = String.fromCharCode(97 + j);  // a, b, c, d
//     const id = `q${i}_${value}`;

//     div.innerHTML += `
//       <label class="option-label" for="${id}">
//         <input type="radio" name="q${i}" value="${value}" id="${id}" required>
//         <span class="option-letter">${letter}.</span> ${opt}
//       </label>
//     `;
//   });

//   container.appendChild(div);
// });

// Create question block
const div = document.createElement("div");
div.className = "question-block";
div.innerHTML = `<p>${i + 1}. ${q.question}</p>`;

q.options.forEach((opt, j) => {
  const letter = String.fromCharCode(65 + j); // A, B, C, D
  const value = String.fromCharCode(97 + j);  // a, b, c, d
  const id = `q${i}_${value}`;

  div.innerHTML += `
    <label class="option-label" for="${id}">
      <input type="${isMulti ? "checkbox" : "radio"}"
             name="q${i}${isMulti ? "[]" : ""}"
             value="${value}" id="${id}">
      <span class="option-letter">${letter}.</span> ${opt}
    </label>
  `;
});

container.appendChild(div);
});


// ✅ TIMER: 60 minutes countdown and auto-submit
let timeLeft = 60 * 60; // 60 minutes in seconds
const countdown = setInterval(() => {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerElement.textContent = `⏳ Time Left: ${minutes}m ${seconds < 10 ? '0' : ''}${seconds}s`;
  timeLeft--;

  if (timeLeft < 0) {
    clearInterval(countdown);
    timerElement.textContent = "⏰ Time's up! Auto-submitting...";
    autoSubmit();
  }
}, 1000);

// // ✅ Manual Submission
// document.getElementById("quiz-form").addEventListener("submit", function (e) {
//   e.preventDefault();
//   clearInterval(countdown);
//   clearTimeout(visibilityTimer);
//   autoSubmit();
// });

document.getElementById("quiz-form").addEventListener("submit", async function (e) {
  e.preventDefault();
  const fd      = new FormData(this);
  const answers = questions.map((q, i) =>
    Array.isArray(q.answer) ? fd.getAll(`q${i}[]`) : fd.get(`q${i}`)
  );

  const res = await fetch("/submit", {
    method : "POST",
    headers: { "Content-Type": "application/json" },
    body   : JSON.stringify({ ...student, answers }),
  });

  const data = await res.json();
  alert(`Quiz submitted! You scored: ${data.score}/${data.totalMarks}`);
  window.location.href = "index.html";
});

// ✅ Auto-Submit Logic
async function autoSubmit() {
  const form = document.getElementById("quiz-form");
  const formData = new FormData(form);
  const answers = [];

  for (let i = 0; i < questions.length; i++) {
    answers.push(formData.get(`q${i}`) || ""); // defaults to "" if unanswered
  }

  try {
    const res = await fetch("/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...student, answers }),
    });

    const data = await res.json();
    alert(`Quiz submitted! You scored: ${data.score}/${questions.length}`);
    window.location.href = "index.html"; // Or redirect to results page
  } catch (error) {
    alert("Error submitting quiz.");
  }
}

// ✅ Tab-Switch Detection (5 sec auto-submit)
let visibilityTimer = null;

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    timerElement.textContent = "⚠️ You switched tabs! Return within 5 seconds or quiz will auto-submit.";
    //alert("⚠️ You switched tabs! Return within 5 seconds or quiz will auto-submit.");
    visibilityTimer = setTimeout(() => {
      clearInterval(countdown);
      timerElement.textContent = "🚫 Quiz auto-submitted due to tab switch.";
      //alert("🚫 Quiz auto-submitted due to tab switch.");
      autoSubmit();
    }, 5000);
  } else {
    if (visibilityTimer) {
      clearTimeout(visibilityTimer);
      visibilityTimer = null;
      timerElement.textContent = "✅ Welcome back. Continue your quiz.";
    }
  }
});


