/* ============================================================
   Tech Stack Trivia — script.js
   Quiz Engine · Question Rendering · Scoring · Stars
   ============================================================ */
 
 
/* ──────────────────────────────────────
   QUESTION BANK
   10 questions:
   - 5 Multiple Choice
   - 3 True / False
   - 2 Fill in the Blank
────────────────────────────────────── */
 
const questions = [
  /* ── 1. Multiple Choice ── */
  {
    type: 'mcq',
    topic: 'HTML',
    question: 'Which HTML tag is used to create a hyperlink?',
    options: ['<div>', '<span>', '<a>', '<p>'],
    answer: '<a>'
  },
 
  /* ── 2. Multiple Choice ── */
  {
    type: 'mcq',
    topic: 'CSS',
    question: 'Which CSS property is used to change the text color of an element?',
    options: ['font-color', 'text-color', 'color', 'foreground-color'],
    answer: 'color'
  },
 
  /* ── 3. Multiple Choice ── */
  {
    type: 'mcq',
    topic: 'JavaScript',
    question: 'Which method is used to select an HTML element by its ID in JavaScript?',
    options: [
      'document.querySelector()',
      'document.getElementById()',
      'document.getElement()',
      'document.selectById()'
    ],
    answer: 'document.getElementById()'
  },
 
  /* ── 4. Multiple Choice ── */
  {
    type: 'mcq',
    topic: 'CSS',
    question: 'Which CSS display value makes elements sit side by side and allows width/height control?',
    options: ['inline', 'block', 'inline-block', 'flex'],
    answer: 'inline-block'
  },
 
  /* ── 5. Multiple Choice ── */
  {
    type: 'mcq',
    topic: 'JavaScript',
    question: 'What does the Array method .map() do in JavaScript?',
    options: [
      'Filters items based on a condition',
      'Finds the index of an item',
      'Creates a new array by transforming each item',
      'Sorts the array in ascending order'
    ],
    answer: 'Creates a new array by transforming each item'
  },
 
  /* ── 6. True / False ── */
  {
    type: 'truefalse',
    topic: 'JavaScript',
    question: 'JavaScript can be used to dynamically manipulate HTML elements after a page has loaded.',
    answer: 'True'
  },
 
  /* ── 7. True / False ── */
  {
    type: 'truefalse',
    topic: 'HTML',
    question: 'The <br> tag in HTML requires a closing tag like </br> to be valid.',
    answer: 'False'
  },
 
  /* ── 8. True / False ── */
  {
    type: 'truefalse',
    topic: 'CSS',
    question: 'CSS Flexbox and CSS Grid can be used together in the same layout.',
    answer: 'True'
  },
 
  /* ── 9. Fill in the Blank ── */
  {
    type: 'fitb',
    topic: 'CSS',
    question: 'CSS stands for ________ Style Sheets.',
    answer: 'Cascading',
    hint: 'Hint: It describes how styles "flow" down from parent to child elements.'
  },
 
  /* ── 10. Fill in the Blank ── */
  {
    type: 'fitb',
    topic: 'JavaScript',
    question: 'In JavaScript, ________ is used to declare a variable that cannot be reassigned.',
    answer: 'const',
    hint: 'Hint: It is one of the three variable keywords introduced in ES6.'
  }
];
 
 
/* ──────────────────────────────────────
   STATE VARIABLES
────────────────────────────────────── */
 
let currentIndex  = 0;   // Which question we're on (0-based)
let score         = 0;   // Number of correct answers
let wrongCount    = 0;   // Number of wrong answers
let answered      = false; // Has the current question been answered?
let results       = [];  // Stores 'correct' or 'wrong' for each question
 
 
/* ──────────────────────────────────────
   DOM REFERENCES
────────────────────────────────────── */
 
const welcomeScreen  = document.getElementById('welcomeScreen');
const quizScreen     = document.getElementById('quizScreen');
const resultsScreen  = document.getElementById('resultsScreen');
 
const qCurrent       = document.getElementById('qCurrent');
const qTotal         = document.getElementById('qTotal');
const progressFill   = document.getElementById('progressFill');
const progressPct    = document.getElementById('progressPct');
 
const qTypeBadge     = document.getElementById('qTypeBadge');
const qText          = document.getElementById('qText');
const answerArea     = document.getElementById('answerArea');
const feedback       = document.getElementById('feedback');
const btnSubmit      = document.getElementById('btnSubmit');
const btnNext        = document.getElementById('btnNext');
 
const matrixGrid     = document.getElementById('matrixGrid');
const liveCorrect    = document.getElementById('liveCorrect');
const liveWrong      = document.getElementById('liveWrong');
const liveRemaining  = document.getElementById('liveRemaining');
 
const streamCount    = document.getElementById('streamCount');
 
 
/* ──────────────────────────────────────
   GENERATE STAR BACKGROUND
────────────────────────────────────── */
 
function generateStars() {
  const container = document.getElementById('stars');
  const count = 120;
 
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'star';
 
    // Random size: small (1px), medium (2px), large (3px)
    const size = Math.random() < 0.7 ? 1 : Math.random() < 0.8 ? 2 : 3;
 
    // Random position
    const x = Math.random() * 100;
    const y = Math.random() * 100;
 
    // Random animation duration and delay
    const duration = 2 + Math.random() * 4;
    const delay    = Math.random() * 5;
    const minOp    = 0.05 + Math.random() * 0.1;
    const maxOp    = 0.4  + Math.random() * 0.6;
 
    star.style.cssText =
      'width:'  + size + 'px;' +
      'height:' + size + 'px;' +
      'left:'   + x + '%;' +
      'top:'    + y + '%;' +
      '--dur:'     + duration + 's;' +
      '--delay:'   + delay + 's;' +
      '--min-op:'  + minOp + ';' +
      '--max-op:'  + maxOp + ';';
 
    container.appendChild(star);
  }
}
 
// Generate stars as soon as script loads
generateStars();
 
 
/* ──────────────────────────────────────
   START QUIZ
────────────────────────────────────── */
 
function startQuiz() {
  // Reset all state
  currentIndex = 0;
  score        = 0;
  wrongCount   = 0;
  results      = [];
 
  // Set total count
  qTotal.textContent = questions.length;
 
  // Build the matrix grid
  buildMatrix();
 
  // Show quiz screen, hide welcome
  welcomeScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
 
  // Load first question
  loadQuestion(0);
}
 
 
/* ──────────────────────────────────────
   BUILD LIVE MATRIX GRID
────────────────────────────────────── */
 
function buildMatrix() {
  matrixGrid.innerHTML = '';
 
  questions.forEach(function(q, i) {
    const bubble = document.createElement('div');
    bubble.className = 'matrix-bubble';
    bubble.id        = 'bubble-' + i;
    bubble.textContent = pad(i + 1);  // "01", "02", etc.
    matrixGrid.appendChild(bubble);
  });
 
  // Highlight the first question as active
  document.getElementById('bubble-0').classList.add('active');
}
 
 
/* ──────────────────────────────────────
   LOAD A QUESTION
────────────────────────────────────── */
 
function loadQuestion(index) {
  answered = false;
  const q  = questions[index];
 
  // Update header counter
  qCurrent.textContent = index + 1;
 
  // Update progress bar
  const pct = Math.round((index / questions.length) * 100);
  progressFill.style.width = pct + '%';
  progressPct.textContent  = pct + '% Complete';
 
  // Update type badge
  const typeLabels = {
    mcq:       'MULTIPLE CHOICE',
    truefalse: 'TRUE / FALSE',
    fitb:      'FILL IN THE BLANK'
  };
  qTypeBadge.textContent = '[' + q.topic + ']  ' + typeLabels[q.type];
 
  // Set question text
  qText.textContent = q.question;
 
  // Clear previous feedback
  feedback.className = 'feedback';
  feedback.textContent = '';
 
  // Build answer area based on type
  if (q.type === 'mcq') {
    buildMCQ(q);
  } else if (q.type === 'truefalse') {
    buildTrueFalse();
  } else if (q.type === 'fitb') {
    buildFITB(q);
  }
 
  // Reset buttons
  btnSubmit.classList.remove('hidden');
  btnSubmit.disabled = false;
  btnNext.classList.add('hidden');
}
 
 
/* ──────────────────────────────────────
   BUILD MCQ OPTIONS
────────────────────────────────────── */
 
function buildMCQ(q) {
  answerArea.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];
 
  q.options.forEach(function(option, i) {
    const div = document.createElement('div');
    div.className   = 'option';
    div.dataset.val = option;
 
    // Create letter badge
    const letterSpan = document.createElement('span');
    letterSpan.className   = 'option-letter';
    letterSpan.textContent = letters[i];
 
    // Create option text — use textContent so HTML tags like <div>, <a>
    // are displayed as plain text instead of being parsed by the browser
    const textSpan = document.createElement('span');
    textSpan.className   = 'option-text';
    textSpan.textContent = option;  // <-- KEY FIX: textContent not innerHTML
 
    div.appendChild(letterSpan);
    div.appendChild(textSpan);
 
    // Click to select
    div.addEventListener('click', function() {
      if (answered) return;
      // Deselect all
      document.querySelectorAll('.option').forEach(function(o) {
        o.classList.remove('selected');
      });
      // Select this one
      div.classList.add('selected');
    });
 
    answerArea.appendChild(div);
  });
}
 
 
/* ──────────────────────────────────────
   BUILD TRUE / FALSE OPTIONS
────────────────────────────────────── */
 
function buildTrueFalse() {
  answerArea.innerHTML = '';
  const opts = ['True', 'False'];
 
  opts.forEach(function(option) {
    const div = document.createElement('div');
    div.className   = 'option';
    div.dataset.val = option;
 
    const letterSpan = document.createElement('span');
    letterSpan.className   = 'option-letter';
    letterSpan.textContent = option[0];
 
    const textSpan = document.createElement('span');
    textSpan.className   = 'option-text';
    textSpan.textContent = option;
 
    div.appendChild(letterSpan);
    div.appendChild(textSpan);
 
    div.addEventListener('click', function() {
      if (answered) return;
      document.querySelectorAll('.option').forEach(function(o) {
        o.classList.remove('selected');
      });
      div.classList.add('selected');
    });
 
    answerArea.appendChild(div);
  });
}
 
 
/* ──────────────────────────────────────
   BUILD FILL IN THE BLANK
────────────────────────────────────── */
 
function buildFITB(q) {
  answerArea.innerHTML = '';
 
  const wrap = document.createElement('div');
  wrap.className = 'fitb-wrap';
 
  wrap.innerHTML =
    '<label class="fitb-label" for="fitbInput">Your Answer</label>' +
    '<input type="text" class="fitb-input" id="fitbInput" placeholder="Type your answer here..." autocomplete="off" />' +
    '<p style="font-size:12px;color:var(--text-muted);margin-top:4px">' + (q.hint || '') + '</p>';
 
  answerArea.appendChild(wrap);
 
  // Allow Enter key to submit
  const input = document.getElementById('fitbInput');
  input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !answered) {
      submitAnswer();
    }
  });
}
 
 
/* ──────────────────────────────────────
   SUBMIT ANSWER
────────────────────────────────────── */
 
function submitAnswer() {
  if (answered) return;
 
  const q = questions[currentIndex];
  let userAnswer = '';
  let isCorrect  = false;
 
  if (q.type === 'mcq' || q.type === 'truefalse') {
    // Get the selected option
    const selected = document.querySelector('.option.selected');
 
    if (!selected) {
      // Nothing selected — shake prompt
      showFeedback('wrong', '⚠️ Please select an answer first.');
      return;
    }
 
    userAnswer = selected.dataset.val;
    isCorrect  = (userAnswer === q.answer);
 
    // Mark all options
    document.querySelectorAll('.option').forEach(function(opt) {
      opt.classList.add('disabled');
 
      if (opt.dataset.val === q.answer) {
        opt.classList.add('reveal-correct');
      }
    });
 
    if (isCorrect) {
      selected.classList.remove('selected');
      selected.classList.add('correct');
    } else {
      selected.classList.remove('selected');
      selected.classList.add('wrong');
    }
 
  } else if (q.type === 'fitb') {
    const input = document.getElementById('fitbInput');
    userAnswer  = input.value.trim();
 
    if (!userAnswer) {
      showFeedback('wrong', '⚠️ Please type an answer first.');
      return;
    }
 
    // Case-insensitive comparison
    isCorrect = userAnswer.toLowerCase() === q.answer.toLowerCase();
 
    input.disabled = true;
    input.classList.add(isCorrect ? 'correct' : 'wrong');
  }
 
  // Update score
  answered = true;
 
  if (isCorrect) {
    score++;
    results.push('correct');
    showFeedback('correct', '✅ Correct! Well done, cadet.');
    updateMatrix(currentIndex, 'correct');
    liveCorrect.textContent = score;
  } else {
    wrongCount++;
    results.push('wrong');
    // Use a safe method to show the correct answer as plain text
    const wrongMsg = '❌ Wrong! The correct answer was: ' + q.answer;
    showFeedback('wrong', wrongMsg);
    updateMatrix(currentIndex, 'wrong');
    liveWrong.textContent = wrongCount;
  }
 
  // Update remaining count
  liveRemaining.textContent = questions.length - (currentIndex + 1);
 
  // Disable submit, show next
  btnSubmit.disabled = true;
 
  // If last question, change Next button text
  if (currentIndex === questions.length - 1) {
    btnNext.textContent = 'View Results 🏆';
  } else {
    btnNext.textContent = 'Next Question →';
  }
 
  btnNext.classList.remove('hidden');
}
 
 
/* ──────────────────────────────────────
   NEXT QUESTION
────────────────────────────────────── */
 
function nextQuestion() {
  currentIndex++;
 
  if (currentIndex >= questions.length) {
    // Quiz over — show results
    showResults();
  } else {
    // Remove active from previous bubble
    document.querySelectorAll('.matrix-bubble').forEach(function(b) {
      b.classList.remove('active');
    });
    // Set new active bubble
    document.getElementById('bubble-' + currentIndex).classList.add('active');
 
    loadQuestion(currentIndex);
  }
}
 
 
/* ──────────────────────────────────────
   UPDATE MATRIX BUBBLE
────────────────────────────────────── */
 
function updateMatrix(index, result) {
  const bubble = document.getElementById('bubble-' + index);
  if (bubble) {
    bubble.classList.remove('active');
    bubble.classList.add(result); // 'correct' or 'wrong'
  }
}
 
 
/* ──────────────────────────────────────
   SHOW FEEDBACK MESSAGE
────────────────────────────────────── */
 
function showFeedback(type, message) {
  feedback.className   = 'feedback ' + type;
  feedback.textContent = message;
}
 
 
/* ──────────────────────────────────────
   SHOW RESULTS SCREEN
────────────────────────────────────── */
 
function showResults() {
  // Update progress bar to 100%
  progressFill.style.width = '100%';
  progressPct.textContent  = '100% Complete';
 
  quizScreen.classList.add('hidden');
  resultsScreen.classList.remove('hidden');
 
  // Calculate stats
  const total    = questions.length;
  const accuracy = Math.round((score / total) * 100);
 
  // Determine rank
  let icon, rank, msg;
 
  if (score >= 9) {
    icon = '👑';
    rank = 'Master Developer';
    msg  = 'Outstanding! You\'ve mastered the tech stack. The galaxy is yours!';
  } else if (score >= 6) {
    icon = '🚀';
    rank = 'Steady Coder';
    msg  = 'Great work! You have a solid foundation. Keep pushing deeper into the stack.';
  } else {
    icon = '🛠️';
    rank = 'Debugger in Training';
    msg  = 'Good effort! Every expert was once a beginner. Review and retake the mission.';
  }
 
  document.getElementById('resultIcon').textContent    = icon;
  document.getElementById('resultRank').textContent    = rank;
  document.getElementById('resultMsg').textContent     = msg;
  document.getElementById('rsNum').textContent         = score;
  document.getElementById('rstTotal').textContent      = total;
  document.getElementById('rstCorrect').textContent    = score;
  document.getElementById('rstWrong').textContent      = wrongCount;
  document.getElementById('rstAccuracy').textContent   = accuracy + '%';
}
 
 
/* ──────────────────────────────────────
   RETAKE QUIZ
   Resets everything without page reload
────────────────────────────────────── */
 
function retakeQuiz() {
  resultsScreen.classList.add('hidden');
  welcomeScreen.classList.remove('hidden');
 
  // Full reset
  currentIndex = 0;
  score        = 0;
  wrongCount   = 0;
  answered     = false;
  results      = [];
}
 
 
/* ──────────────────────────────────────
   HELPER — Pad number to 2 digits
   5 → "05"
────────────────────────────────────── */
 
function pad(n) {
  return String(n).padStart(2, '0');
}