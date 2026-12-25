// 스크롤 위치에 맞춰 상단 메뉴의 현재 섹션을 표시합니다.
const links = [...document.querySelectorAll('.menu a')];
const sections = links.map(link => document.querySelector(link.hash));

function updateMenu() {
  const line = innerHeight * 0.35;
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  let current = -1;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= line) current = i;
  });
  if (atEnd) current = sections.length - 1;
  links.forEach((link, i) => link.classList.toggle('on', i === current));
}

addEventListener('scroll', updateMenu, { passive: true });
addEventListener('resize', updateMenu);
updateMenu();
