/*
  카드뉴스를 추가하려면 아래 배열에 객체를 하나씩 넣으세요.
  구조: { title: '제목', image: 'images/표지.png', description: '목록 설명',
          slides: [{ image: 'images/첫장.png', content: '첫장 내용' }] }
  slides 배열에 여러 장을 넣으면 상세 화면에서 이전/다음 버튼으로 넘깁니다.
*/
const cardNews = [
  // 카드뉴스 제목 입력
  // 카드뉴스 이미지 경로 입력
  // 카드뉴스 내용 입력
];
const grid = document.querySelector('#card-grid');
const empty = document.querySelector('#card-empty');
const detail = document.querySelector('#card-detail');
let activeCard;
let slideIndex = 0;
function imageOrPlaceholder(src) {
  if (!src) {
    const box = document.createElement('div');
    box.className = 'image-placeholder';
    box.textContent = '카드뉴스 이미지 자리';
    return box;
  }
  const img = document.createElement('img');
  img.src = src;
  img.alt = '카드뉴스 이미지';
  img.addEventListener('error', () => img.replaceWith(imageOrPlaceholder('')));
  return img;
}
function renderList() {
  grid.replaceChildren();
  empty.hidden = cardNews.length > 0;
  cardNews.forEach((item, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'news-card';
    const visual = document.createElement('div');
    visual.className = 'news-image';
    visual.append(imageOrPlaceholder(item.image));
    const title = document.createElement('h3');
    title.textContent = item.title || '카드뉴스 제목 자리';
    const desc = document.createElement('p');
    desc.textContent = item.description || '카드뉴스 설명 자리';
    button.append(visual, title, desc);
    button.addEventListener('click', () => openCard(index));
    grid.append(button);
  });
}
function openCard(index) {
  activeCard = cardNews[index];
  slideIndex = 0;
  document.querySelector('#card-list').hidden = true;
  detail.hidden = false;
  document.querySelector('#detail-title').textContent = activeCard.title || '카드뉴스 제목 자리';
  document.querySelector('#detail-description').textContent = activeCard.description || '카드뉴스 설명 자리';
  renderSlide();
  detail.scrollIntoView({ behavior: 'smooth' });
}
function renderSlide() {
  const slides = activeCard.slides?.length ? activeCard.slides : [{ image: activeCard.image, content: '' }];
  const slide = slides[slideIndex];
  const frame = document.querySelector('#slide-frame');
  frame.replaceChildren(imageOrPlaceholder(slide.image));
  const content = document.createElement('p');
  content.textContent = slide.content || '카드뉴스 내용 자리';
  frame.append(content);
  document.querySelector('#slide-count').textContent = `${slideIndex + 1} / ${slides.length}`;
  document.querySelector('#slide-prev').disabled = slideIndex === 0;
  document.querySelector('#slide-next').disabled = slideIndex === slides.length - 1;
}
document.querySelector('#detail-close').addEventListener('click', () => {
  detail.hidden = true;
  document.querySelector('#card-list').hidden = false;
  document.querySelector('#card-list').scrollIntoView({ behavior: 'smooth' });
});
document.querySelector('#slide-prev').addEventListener('click', () => { slideIndex--; renderSlide(); });
document.querySelector('#slide-next').addEventListener('click', () => { slideIndex++; renderSlide(); });
renderList();
