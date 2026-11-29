const quizQuestions = [
  {
    statement: '우울증이 있으면 평소 좋아하던 일에도 흥미가 줄어들 수 있습니다.',
    answer: 'O',
    explanation: '즐기던 일에서 재미나 즐거움을 느끼기 어려워지는 것은 우울증에서 나타날 수 있는 증상입니다.',
  },
  {
    statement: '우울증은 의지가 약해서 생깁니다.',
    answer: 'X',
    explanation: '우울증에는 생물학적, 심리적, 사회적 요인이 함께 영향을 줍니다.',
  },
  {
    statement: '청소년도 우울증을 겪을 수 있습니다.',
    answer: 'O',
    explanation: '우울증은 청소년기에도 나타날 수 있고 학교생활이나 친구 관계에 영향을 줄 수 있습니다.',
  },
  {
    statement: '우울증이 있어도 잠이나 식욕에는 변화가 없습니다.',
    answer: 'X',
    explanation: '잠이 줄거나 늘고, 식욕이 달라지는 것도 우울증에서 나타날 수 있는 증상입니다.',
  },
  {
    statement: '우울증은 심리치료 등 적절한 치료를 통해 나아질 수 있습니다.',
    answer: 'O',
    explanation: '우울증에는 효과적인 치료가 있으며, 의료진과 상담해 자신에게 맞는 방법을 찾을 수 있습니다.',
  },
];

const quiz = document.querySelector('#depression-quiz');
const progress = quiz.querySelector('#quiz-progress');
const statement = quiz.querySelector('#quiz-statement');
const feedback = quiz.querySelector('#quiz-feedback');
const choices = quiz.querySelector('#quiz-choices');
const answerButtons = choices.querySelectorAll('button');
const nextButton = quiz.querySelector('#quiz-next');

let currentQuestion = 0;
let correctCount = 0;
let answered = false;

function showQuizQuestion() {
  answered = false;
  progress.textContent = `문제 ${currentQuestion + 1} / ${quizQuestions.length}`;
  statement.textContent = quizQuestions[currentQuestion].statement;
  feedback.textContent = '';
  choices.hidden = false;
  nextButton.hidden = true;
  answerButtons.forEach(button => button.removeAttribute('aria-disabled'));
}

answerButtons.forEach(button => {
  button.addEventListener('click', () => {
    if (answered) return;

    answered = true;
    const question = quizQuestions[currentQuestion];
    const isCorrect = button.value === question.answer;
    correctCount += Number(isCorrect);
    feedback.textContent = `${isCorrect ? '맞았어요.' : '아쉬워요.'} 정답은 ${question.answer}입니다. ${question.explanation}`;
    answerButtons.forEach(choice => choice.setAttribute('aria-disabled', 'true'));
    nextButton.textContent = currentQuestion === quizQuestions.length - 1 ? '결과 보기' : '다음 문제';
    nextButton.hidden = false;
  });
});

nextButton.addEventListener('click', () => {
  if (currentQuestion === quizQuestions.length) {
    currentQuestion = 0;
    correctCount = 0;
  } else {
    currentQuestion++;
  }

  if (currentQuestion === quizQuestions.length) {
    progress.textContent = '퀴즈 완료';
    statement.textContent = `${quizQuestions.length}문제 중 ${correctCount}문제를 맞혔어요.`;
    choices.hidden = true;
    feedback.textContent = '';
    nextButton.textContent = '다시 풀기';
  } else {
    showQuizQuestion();
  }

  statement.focus();
});

showQuizQuestion();
