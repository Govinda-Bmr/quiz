(function() {
  // Quiz questions with options 
  const quizData = [
    {
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "Home Tool Markup Language",
        "Hyperlinks and Text Markup Language",
        "Hyperlinking Text Management Language"
      ],
      answer: 0,
    },
    {
      question: "What is the correct way to include JavaScript in an HTML file?",
      options: [
        "<script src='file.js'></script>",
        "<javascript>file.js</javascript>",
        "<js>file.js</js>",
        "<script href='file.js'></script>"
      ],
      answer: 0,
    },
    {
      question: "Which CSS property controls the text size?",
      options: ["text-style", "font-weight", "text-size", "font-size"],
      answer: 3,
    },
    {
      question: "Which HTML attribute is used to define inline styles?",
      options: ["class", "style", "font", "styles"],
      answer: 1,
    },
    {
      question: "Which built-in method calls a function for each element in the array?",
      options: ["while()", "loop()", "forEach()", "each()"],
      answer: 2,
    }
  ];

  // DOM Elements
  const questionNumberEl = document.getElementById('question-number');
  const questionTextEl = document.getElementById('question-text');
  const optionsContainer = document.getElementById('options-container');
  const nextBtn = document.getElementById('next-btn');
  const scoreArea = document.getElementById('score-area');

  let currentQuestionIndex = 0;
  let score = 0;
  let answered = false;

  function loadQuestion() {
    answered = false;
    nextBtn.disabled = true;
    scoreArea.textContent = '';
    optionsContainer.innerHTML = '';

    const current = quizData[currentQuestionIndex];

    questionNumberEl.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
    questionTextEl.innerHTML = current.question;

    current.options.forEach((optionText, index) => {
      const optionBtn = document.createElement('button');
      optionBtn.classList.add('option-btn');
      optionBtn.setAttribute('role', 'listitem');
      optionBtn.type = 'button';
      optionBtn.tabIndex = 0;
      optionBtn.textContent = optionText;
      optionBtn.addEventListener('click', () => selectAnswer(index, optionBtn, current.answer));
      optionsContainer.appendChild(optionBtn);
    });
  }

  function selectAnswer(selectedIndex, btn, correctIndex) {
    if (answered) return;
    answered = true;

    if (selectedIndex === correctIndex) {
      btn.classList.add('correct');
      score++;
      scoreArea.textContent = "Correct! Good job.";
    } else {
      btn.classList.add('wrong');
      scoreArea.textContent = `Wrong! The correct answer was: "${quizData[currentQuestionIndex].options[correctIndex]}".`;
      // Show correct answer highlight
      const buttons = optionsContainer.querySelectorAll('.option-btn');
      buttons.forEach((button, idx) => {
        if (idx === correctIndex) {
          button.classList.add('correct');
        }
        button.disabled = true;
      });
    }

    [...optionsContainer.children].forEach((button) => {
      button.disabled = true;
      if (!button.classList.contains('correct') && !button.classList.contains('wrong')) {
        button.style.opacity = '0.7';
        button.style.cursor = 'default';
      }
    });

    nextBtn.disabled = false;
    nextBtn.focus();
  }

  function showScore() {
    questionNumberEl.textContent = '';
    questionTextEl.textContent = "Quiz Completed!";
    optionsContainer.innerHTML = '';
    nextBtn.style.display = 'none';
    scoreArea.textContent = `Your final score is ${score} out of ${quizData.length}.`;

    const restartBtn = document.createElement('button');
    restartBtn.textContent = "Restart Quiz";
    restartBtn.classList.add('btn-next');
    restartBtn.style.marginTop = '2rem';
    restartBtn.addEventListener('click', () => {
      currentQuestionIndex = 0;
      score = 0;
      nextBtn.style.display = '';
      loadQuestion();
      scoreArea.textContent = '';
      restartBtn.remove();
      nextBtn.disabled = true;
    });

    optionsContainer.appendChild(restartBtn);
    restartBtn.focus();
  }

  nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
      loadQuestion();
    } else {
      showScore();
    }
  });
  loadQuestion();
})();
