// 1. Question Database (15 questions total)
const questionPool = [
  { question: "What is the capital of Japan?", options: ["Seoul", "Beijing", "Tokyo", "Bangkok"], answer: "Tokyo" },
  { question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: "Mars" },
  { question: "What is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: "Pacific" },
  { question: "Who wrote 'Romeo and Juliet'?", options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"], answer: "William Shakespeare" },
  { question: "What is the chemical symbol for gold?", options: ["Au", "Ag", "Pb", "Fe"], answer: "Au" },
  { question: "Which mammal can fly?", options: ["Bat", "Flying Squirrel", "Eagle", "Penguin"], answer: "Bat" },
  { question: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Platinum"], answer: "Diamond" },
  { question: "How many continents are there?", options: ["5", "6", "7", "8"], answer: "7" },
  { question: "What is the longest river in the world?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], answer: "Nile" },
  { question: "Which element does 'O' represent on the periodic table?", options: ["Gold", "Oxygen", "Osmium", "Oganesson"], answer: "Oxygen" },
  { question: "What is the freezing point of water in Celsius?", options: ["0°C", "32°C", "100°C", "-10°C"], answer: "0°C" },
  { question: "Who painted the Mona Lisa?", options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"], answer: "Leonardo da Vinci" },
  { question: "What is the smallest prime number?", options: ["0", "1", "2", "3"], answer: "2" },
  { question: "Which gas is most abundant in the Earth's atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], answer: "Nitrogen" },
  { question: "How many legs does a spider have?", options: ["6", "8", "10", "12"], answer: "8" }
];

// 2. Grab DOM elements
const quizContainer = document.getElementById('quiz-container');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');

// 3. State Variables
let currentQuestionIndex = 0;
let score = 0;
let selectedQuestions = [];

// 4. Start Quiz Function
function startQuiz() {
  // Shuffle the 15 questions randomly, then slice the first 10
  selectedQuestions = [...questionPool]
    .sort(() => 0.5 - Math.random()) 
    .slice(0, 10);
    
  currentQuestionIndex = 0;
  score = 0;
  loadQuestion();
}

// 5. Load Question to DOM
function loadQuestion() {
  // Reset the UI for the new question
  optionsEl.innerHTML = '';
  optionsEl.classList.remove('disabled');
  nextBtn.disabled = true; 
  
  const currentQ = selectedQuestions[currentQuestionIndex];
  
  // Display question text with number
  questionEl.innerText = `Q${currentQuestionIndex + 1}/10: ${currentQ.question}`;
  
  // Generate list items for each option
  currentQ.options.forEach(option => {
    const li = document.createElement('li');
    li.innerText = option;
    
    // Add click event to each option
    li.addEventListener('click', () => selectAnswer(li, option, currentQ.answer));
    
    optionsEl.appendChild(li);
  });
}

// 6. Handle Answer Selection
function selectAnswer(selectedLi, selectedOption, correctAnswer) {
  // Disable clicking other options
  optionsEl.classList.add('disabled');
  
  // Enable the next button
  nextBtn.disabled = false;

  // Check if correct or wrong, and apply CSS classes
  if (selectedOption === correctAnswer) {
    selectedLi.classList.add('correct');
    score++; // Increase score
  } else {
    selectedLi.classList.add('wrong');
    
    // Highlight the correct answer even if they got it wrong
    const allOptions = optionsEl.querySelectorAll('li');
    allOptions.forEach(li => {
      if (li.innerText === correctAnswer) {
        li.classList.add('correct');
      }
    });
  }
}

// 7. Event Listener for "Next" Button
nextBtn.addEventListener('click', () => {
  currentQuestionIndex++;

  if (currentQuestionIndex < selectedQuestions.length) {
    loadQuestion(); // Load the next question
  } else {
    showResults(); // Quiz is over, show the score
  }
});

// 8. Show Final Results
function showResults() {
  // Replace the entire inner HTML with the results and a play again button
  quizContainer.innerHTML = `
    <div class="result-container">
      <h2>Quiz Completed!</h2>
      <h3>You scored ${score} out of 10.</h3>
      <p>${score >= 7 ? 'Great job! 🎉' : 'Keep practicing! 💪'}</p>
    </div>
    <button onclick="location.reload()">Play Again</button>
  `;
}

// Initialize the app when the page loads
startQuiz();