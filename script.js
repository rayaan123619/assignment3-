// script.js
// Questions array - array of objects
const questions = [
  {
    id: 1,
    q: "Which language runs in a web browser?",
    type: "mcq",
    options: ["Python","JavaScript","C#","Java"],
    answer: 1
  },
  {
    id: 2,
    q: "The Earth is flat.",
    type: "tf",
    options: ["True","False"],
    answer: 1 // index 1 -> 'False'
  },
  {
    id: 3,
    q: "CSS stands for Cascading Style Sheets.",
    type: "tf",
    options: ["True","False"],
    answer: 0
  },
  {
    id: 4,
    q: "Which HTML element is used to define an unordered list?",
    type: "mcq",
    options: ["<ol>","<ul>","<li>","<list>"],
    answer: 1
  },
  {
    id: 5,
    q: "Which company developed the React library?",
    type: "mcq",
    options: ["Google","Facebook","Microsoft","Apple"],
    answer: 1
  }
]

// DOM elements
const homeScreen = document.getElementById('home-screen')
const quizScreen = document.getElementById('quiz-screen')
const resultScreen = document.getElementById('result-screen')
const startBtn = document.getElementById('start-btn')
const nextBtn = document.getElementById('next-btn')
const retryBtn = document.getElementById('retry-btn')
const homeBtn = document.getElementById('home-btn')
const questionEl = document.getElementById('question')
const answersEl = document.getElementById('answers')
const feedbackEl = document.getElementById('feedback')
const qnumEl = document.getElementById('qnum')
const totalEl = document.getElementById('total')
const scoreText = document.getElementById('score-text')
const finalMessage = document.getElementById('final-message')
const resultTitle = document.getElementById('result-title')

let currentIndex = 0
let score = 0
let allowSelection = true
let autoAdvanceTimeout = null

// initialize
totalEl.textContent = questions.length

function startQuiz(){
  currentIndex = 0
  score = 0
  homeScreen.classList.add('hidden')
  resultScreen.classList.add('hidden')
  quizScreen.classList.remove('hidden')
  loadQuestion()
}

function loadQuestion(){
  allowSelection = true
  nextBtn.disabled = true
  feedbackEl.textContent = ''
  feedbackEl.className = 'feedback'
  const q = questions[currentIndex]
  qnumEl.textContent = currentIndex+1
  questionEl.textContent = q.q
  // clear old answers
  answersEl.innerHTML = ''

  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button')
    btn.className = 'answer card-button'
    btn.textContent = opt
    btn.dataset.index = idx
    btn.addEventListener('click', onAnswerSelected)
    answersEl.appendChild(btn)
  })
}

function onAnswerSelected(e){
  if(!allowSelection) return
  allowSelection = false
  clearTimeout(autoAdvanceTimeout)

  const selected = Number(e.currentTarget.dataset.index)
  const q = questions[currentIndex]
  const correctIndex = q.answer

  // mark answers
  Array.from(answersEl.children).forEach((btn)=>{
    btn.classList.remove('correct','wrong')
    btn.disabled = true
    const idx = Number(btn.dataset.index)
    if(idx === correctIndex){
      btn.classList.add('correct')
    }
  })

  if(selected === correctIndex){
    score++
    feedbackEl.textContent = 'Correct!'
    feedbackEl.classList.add('correct')
  } else {
    feedbackEl.textContent = 'Wrong.'
    feedbackEl.classList.add('wrong')
    // highlight the chosen wrong button
    e.currentTarget.classList.add('wrong')
  }

  // enable next and also auto-advance after 1.2s
  nextBtn.disabled = false
  autoAdvanceTimeout = setTimeout(()=>{
    goToNext()
  }, 1200)
}

function goToNext(){
  clearTimeout(autoAdvanceTimeout)
  currentIndex++
  if(currentIndex < questions.length){
    loadQuestion()
  } else {
    showResult()
  }
}

function showResult(){
  quizScreen.classList.add('hidden')
  resultScreen.classList.remove('hidden')
  scoreText.textContent = `You scored ${score} / ${questions.length}`
  // final message logic
  const percent = (score / questions.length) * 100
  if(percent >= 80){
    finalMessage.textContent = 'Great Job! 🎉'
    resultTitle.textContent = 'Excellent'
  } else if(percent >= 50){
    finalMessage.textContent = 'Good effort — keep practicing!'
    resultTitle.textContent = 'Nice Try'
  } else {
    finalMessage.textContent = 'Try Again — you can do better!'
    resultTitle.textContent = 'Try Again'
  }
}

// Event listeners
startBtn.addEventListener('click', startQuiz)
nextBtn.addEventListener('click', goToNext)
retryBtn.addEventListener('click', startQuiz)
homeBtn.addEventListener('click', ()=>{
  resultScreen.classList.add('hidden')
  quizScreen.classList.add('hidden')
  homeScreen.classList.remove('hidden')
})

// Optional: keyboard support (1-4 keys)
document.addEventListener('keydown', (e)=>{
  if(quizScreen.classList.contains('hidden')) return
  if(!allowSelection) return
  const key = e.key
  if(key >= '1' && key <= '4'){
    const idx = Number(key) - 1
    const btn = answersEl.querySelector(`[data-index="${idx}"]`)
    if(btn) btn.click()
  }
})