const activities = [
  '지금 기분을 한 단어로 표현해 보세요.',
  '좋아하는 음악 한 곡을 들어 보세요.',
  '창밖이나 주변에서 눈에 띄는 색 세 가지를 찾아보세요.',
  '오늘 괜찮았던 순간 하나를 떠올려 보세요.',
  '편하게 앉아 어깨와 손에 힘을 빼 보세요.',
  '마음에 드는 물건을 한 가지 골라 가까이에 두세요.',
  '오늘 할 일 중 가장 작은 것 하나부터 시작해 보세요.',
  '잠깐 화면을 내려놓고 주변 소리를 들어 보세요.',
  '편한 곳에서 5분 정도 천천히 걸어 보세요.',
  '믿을 만한 사람에게 가볍게 안부를 건네 보세요.',
  '최근에 배운 것 하나를 떠올려 보세요.',
  '종이에 낙서를 하거나 간단한 그림을 그려 보세요.',
  '오늘 내게 필요했던 것 한 가지를 생각해 보세요.',
  '즐겨 입는 옷이나 편한 양말을 골라 보세요.',
  '미뤄도 괜찮은 일 하나를 골라 오늘의 할 일에서 빼 보세요.',
  '책상이나 가방에서 작은 공간 하나만 정리해 보세요.',
  '마음에 드는 사진이나 그림을 잠깐 바라보세요.',
  '좋아하는 이야기나 만화를 한 쪽 읽어 보세요.',
  '최근에 나를 웃게 한 일을 하나 떠올려 보세요.',
  '고마웠던 사람에게 짧게 고맙다고 전해 보세요.',
  '물 한 잔을 마시며 잠깐 쉬어 보세요.',
  '오늘 해낸 작은 일 하나를 스스로 인정해 보세요.',
  '내일 기대할 만한 작은 일을 하나 골라 보세요.',
  '편안함을 느꼈던 장소를 하나 떠올려 보세요.',
  '도움이 필요할 때 이야기할 수 있는 사람을 떠올려 보세요.',
  '하루 중 내 마음대로 쓸 수 있는 시간 5분을 마련해 보세요.',
  '오늘 스스로에게 해주고 싶은 다정한 말을 하나 골라 보세요.',
  '평소 즐기던 취미를 잠깐 해보세요.',
  '지난 활동 중 다시 해보고 싶은 것 하나를 골라 보세요.',
  '앞으로도 해보고 싶은 마음 돌봄 활동 하나를 정해 보세요.',
];

const weeklyThemes = [
  '내 기분과 하루 살피기',
  '몸과 감각에 귀 기울이기',
  '쉬어 가며 작은 즐거움 찾기',
  '나를 응원하고 도움 떠올리기',
  '나에게 맞는 활동 고르기',
];
const daysPerWeek = 7;

const storageKey = 'maumswimpyo.checklist.v1';
const list = document.querySelector('#checklist-days');
const progress = document.querySelector('#checklist-progress');
const storageMessage = document.querySelector('#checklist-storage');
const activityPanel = document.querySelector('#checklist-activity');
const dayTitle = document.querySelector('#checklist-day-title');
const task = document.querySelector('#checklist-task');
const checkbox = document.querySelector('#checklist-completed');
const completedDays = new Set();
const dayButtons = [];
let selectedDay = 1;

function showStorageWarning() {
  storageMessage.textContent = '이 브라우저에 기록을 저장할 수 없어요. 페이지를 닫거나 새로고침하면 체크가 사라질 수 있어요.';
  storageMessage.hidden = false;
}

try {
  const savedDays = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
  if (Array.isArray(savedDays)) {
    savedDays.filter(day => Number.isInteger(day) && day >= 1 && day <= activities.length)
      .forEach(day => completedDays.add(day));
  }
} catch {
  showStorageWarning();
}

function updateProgress() {
  progress.textContent = `${completedDays.size} / ${activities.length}일 완료`;
}

function updateDayButton(day) {
  const button = dayButtons[day - 1];
  const completed = completedDays.has(day);
  button.textContent = completed ? `${day} ✓` : String(day);
  button.setAttribute('aria-label', `${day}일차, ${completed ? '완료' : '미완료'}`);
  button.classList.toggle('is-complete', completed);
}

function selectDay(day) {
  dayButtons[selectedDay - 1].removeAttribute('aria-current');
  selectedDay = day;
  dayButtons[day - 1].setAttribute('aria-current', 'true');
  dayTitle.textContent = `${day}일차`;
  task.textContent = activities[day - 1];
  checkbox.checked = completedDays.has(day);
}

weeklyThemes.forEach((theme, weekIndex) => {
  const week = document.createElement('section');
  const title = document.createElement('h2');
  const days = document.createElement('ol');
  const firstDay = weekIndex * daysPerWeek + 1;
  const lastDay = Math.min(firstDay + daysPerWeek - 1, activities.length);

  title.className = 'checklist-week-title';
  title.id = `checklist-week-${weekIndex + 1}`;
  title.textContent = theme;
  week.setAttribute('aria-labelledby', title.id);
  days.className = 'checklist-week-days';
  days.start = firstDay;

  for (let day = firstDay; day <= lastDay; day++) {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-controls', 'checklist-activity');
    button.addEventListener('click', () => selectDay(day));
    dayButtons.push(button);
    updateDayButton(day);
    item.append(button);
    days.append(item);
  }

  week.append(title, days);
  list.append(week);
});

checkbox.addEventListener('change', () => {
  if (checkbox.checked) {
    completedDays.add(selectedDay);
  } else {
    completedDays.delete(selectedDay);
  }

  updateDayButton(selectedDay);
  updateProgress();
  try {
    localStorage.setItem(storageKey, JSON.stringify([...completedDays]));
  } catch {
    showStorageWarning();
  }
});

selectDay(activities.findIndex((_, index) => !completedDays.has(index + 1)) + 1 || 1);
activityPanel.hidden = false;
updateProgress();
