const questions = [
  '일이나 여가 활동을 하는 데 흥미나 즐거움을 느끼기 어려우셨나요?',
  '기분이 가라앉거나 우울하거나 희망이 없다고 느끼셨나요?',
  '잠들거나 계속 잠을 자기 어려우셨거나, 잠을 너무 많이 주무셨나요?',
  '피곤하거나 기운이 거의 없다고 느끼셨나요?',
  '입맛이 없으셨거나 과식을 하셨나요?',
  '자신을 부정적으로 보셨거나, 스스로 실패했다고 느끼거나 자신이나 가족을 실망시켰다고 느끼셨나요?',
  '신문을 읽거나 TV를 보는 일에 집중하기 어려우셨나요?',
  '다른 사람이 알아챌 만큼 움직임이나 말이 느려지셨거나, 반대로 안절부절못하거나 들떠서 평소보다 많이 움직이셨나요?',
  '죽는 것이 더 낫겠다고 생각하시거나, 어떤 식으로든 스스로를 해칠 생각이 드셨나요?',
];
const frequencyOptions = ['전혀 없었어요', '며칠 동안 있었어요', '7일 이상 있었어요', '거의 매일 있었어요'];
const impactQuestion = '이런 문제로 일하거나, 집안일을 돌보거나, 다른 사람과 어울리는 일이 얼마나 어려우셨나요?';
const impactOptions = ['전혀 어렵지 않았어요', '약간 어려웠어요', '많이 어려웠어요', '매우 많이 어려웠어요'];

const resultRanges = [
  { max: 4, title: '우울 관련 증상이 거의 없어요' },
  { max: 9, title: '가벼운 우울 관련 증상이 있어요' },
  { max: 14, title: '중간 정도의 우울 관련 증상이 있어요' },
  { max: 19, title: '우울 관련 증상이 다소 심해요' },
  { max: 27, title: '우울 관련 증상이 심해요' },
];

const intro = document.querySelector('#check-intro');
const questionView = document.querySelector('#check-question');
const resultView = document.querySelector('#check-result');
const answers = Array(questions.length + 1).fill(null);
let current = 0;

function getQuestionCount() {
  return questions.length + Number(answers.slice(0, questions.length).some(answer => answer > 0));
}

function showQuestion() {
  const isImpactQuestion = current === questions.length;
  const questionCount = getQuestionCount();
  document.querySelector('#question-progress').textContent = `질문 ${current + 1} / ${questionCount}`;
  document.querySelector('#progress-fill').style.width = `${((current + 1) / questionCount) * 100}%`;
  document.querySelector('#question-text').textContent = isImpactQuestion ? impactQuestion : questions[current];
  const options = document.querySelector('#question-options');
  options.replaceChildren();
  (isImpactQuestion ? impactOptions : frequencyOptions).forEach((option, index) => {
    const label = document.createElement('label');
    label.className = 'option';
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'answer';
    input.value = String(index);
    input.checked = answers[current] === index;
    input.addEventListener('change', () => {
      answers[current] = index;
      if (current === questions.length - 1) {
        document.querySelector('#question-progress').textContent = `질문 ${current + 1} / ${getQuestionCount()}`;
        document.querySelector('#progress-fill').style.width = `${((current + 1) / getQuestionCount()) * 100}%`;
        document.querySelector('#check-next').textContent = current === getQuestionCount() - 1 ? '결과 보기' : '다음';
      }
      document.querySelector('#answer-error').hidden = true;
    });
    const text = document.createElement('span');
    text.textContent = option;
    label.append(input, text);
    options.append(label);
  });
  document.querySelector('#check-prev').disabled = current === 0;
  document.querySelector('#check-next').textContent = current === questionCount - 1 ? '결과 보기' : '다음';
  document.querySelector('#answer-error').hidden = true;
}
function showResult() {
  questionView.hidden = true;
  resultView.hidden = false;
  const score = answers.slice(0, questions.length).reduce((sum, answer) => sum + answer, 0);
  document.querySelector('#result-title').textContent = resultRanges.find(range => score <= range.max).title;
  document.querySelector('#result-score').textContent = `총점 ${score}점 / 27점`;
  document.querySelector('#result-description').textContent = score >= 10
    ? '전문가와 상담을 받아보세요.'
    : '';
  document.querySelector('#result-safety').hidden = answers[questions.length - 1] === 0;
}

document.querySelector('#check-start').addEventListener('click', () => {
  intro.hidden = true;
  questionView.hidden = false;
  showQuestion();
});
document.querySelector('#check-prev').addEventListener('click', () => { if (current > 0) { current--; showQuestion(); } });
document.querySelector('#check-next').addEventListener('click', () => {
  if (answers[current] === null) {
    document.querySelector('#answer-error').hidden = false;
    return;
  }
  if (current < getQuestionCount() - 1) {
    current++;
    showQuestion();
  } else {
    showResult();
  }
});
document.querySelector('#check-restart').addEventListener('click', () => {
  answers.fill(null);
  current = 0;
  resultView.hidden = true;
  intro.hidden = false;
});
