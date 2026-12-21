const tracks = {
  'Software Engineer': [
    ['How would you find duplicate IDs in a list?', 'Walk through [7, 2, 7]. Explain how a set changes the time and memory costs.'],
    ['Two customers try to reserve the last seat. How would you prevent double booking?', 'Describe an atomic update and explain what the second customer sees.']
  ],
  'Machine Learning Engineer': [
    ['A fraud model has 99% accuracy. What would you check before trusting it?', 'Compare against predicting no fraud. Explain the cost of false positives and missed fraud.'],
    ['Your model performs well in training but poorly on new data. How would you investigate?', 'Check for data leakage, overfitting and distribution changes. Describe one controlled experiment.']
  ],
  'Frontend Developer': [
    ['How would you make a search box responsive on a slow connection?', 'Explain debouncing, stale responses and how you communicate loading or failure.'],
    ['How would you make a modal dialog accessible?', 'Cover keyboard navigation, focus on opening and closing, and an accessible name.']
  ]
};
const app = document.querySelector('#app');
let questions, role, answers, index;
function render(html) {
  app.innerHTML = html;
  app.focus();
}
function setup() {
  render(`<em>INTERVIEW STUDIO</em><h1>Practice your next interview.</h1>
    <p>Answer two technical questions and one teamwork question. Then compare your answers with coaching notes.</p>
    <section><label for="role">Target role</label>
    <select id="role">${Object.keys(tracks).map(r => '<option>'+r+'</option>').join('')}</select>
    <nav><small>3 questions · Untimed</small><button>Start interview →</button></nav></section>
    <small>Answers stay in this tab. Refreshing clears your session.</small>`);
  app.querySelector('button').onclick = () => {
    role = app.querySelector('select').value;
    questions = [...tracks[role], ['Tell me about a disagreement on a team project. What did you do?', 'Describe the situation, your responsibility, the action you took and the result. Include what you learned.']];
    answers = questions.map(() => '');
    index = 0;
    ask();
  };
}
function ask() {
  render(`<nav><em>${role}</em><small>${index+1} of ${questions.length}</small></nav>
    <progress aria-label="Current question" value="${index+1}" max="${questions.length}"></progress>
    <section><h2 id="prompt">${questions[index][0]}</h2>
    <textarea aria-labelledby="prompt" placeholder="Type your answer here…"></textarea>
    <nav><button class="secondary" ${index===0?'disabled':''}>Back</button>
    <button id="next">${index===questions.length-1?'Review answers':'Next question'} →</button></nav></section>`);
  const input = app.querySelector('textarea');
  const next = app.querySelector('#next');
  input.value = answers[index];
  input.oninput = () => {
    answers[index] = input.value;
    next.disabled = !input.value.trim();
  };
  input.oninput();
  app.querySelector('.secondary').onclick = () => { index--; ask(); };
  next.onclick = () => ++index === questions.length ? review() : ask();
}
function review() {
  render(`<em>SESSION COMPLETE</em><h1>Review your answers</h1>
    ${questions.map(([prompt, tip]) => `<section><h2>${prompt}</h2><article></article>
    <aside><b>What to cover</b>${tip}</aside></section>`).join('')}
    <nav><button class="secondary">Edit answers</button><button id="restart">New interview</button></nav>`);
  app.querySelectorAll('article').forEach((item,i) => item.textContent = answers[i]);
  app.querySelector('.secondary').onclick = () => { index = 0; ask(); };
  app.querySelector('#restart').onclick = setup;
}
setup();
