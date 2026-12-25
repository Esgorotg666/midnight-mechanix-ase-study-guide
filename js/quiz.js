// Simple quiz renderer for Midnight Mechanix ASE Study Guide
function renderQuiz(questions) {
  const container = document.getElementById('quiz');
  if (!container || !questions.length) return;

  questions.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'question';
    div.innerHTML = `<p><strong>${idx + 1}. ${item.q}</strong></p>`;
    item.options.forEach((opt, i) => {
      const label = document.createElement('label');
      label.style.display = 'block';
      label.style.margin = '0.4rem 0';
      label.innerHTML = `<input type="radio" name="q${idx}" value="${i}"> ${opt}`;
      div.appendChild(label);
    });
    container.appendChild(div);
  });

  const btn = document.createElement('button');
  btn.textContent = 'Submit Quiz';
  btn.style.marginTop = '1.5rem';
  btn.style.padding = '0.6rem 1.2rem';
  btn.style.background = 'var(--accent)';
  btn.style.color = 'white';
  btn.style.border = 'none';
  btn.style.borderRadius = '4px';
  btn.style.cursor = 'pointer';
  btn.onclick = () => {
    let score = 0;
    questions.forEach((item, idx) => {
      const selected = document.querySelector(`input[name="q${idx}"]:checked`);
      if (selected && parseInt(selected.value) === item.answer) score++;
    });
    alert(`Score: ${score} / ${questions.length}`);
  };
  container.appendChild(btn);
}