const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  nav.classList.toggle('open');
  burger.classList.toggle('active');
});
document.querySelectorAll('.nav a').forEach(a => {
  a.addEventListener('click', () => { nav.classList.remove('open'); });
});

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    const offset = 72;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const start = performance.now();
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(ease * target);
    if (target >= 100000) {
      el.textContent = value.toLocaleString('ru-RU');
    } else {
      el.textContent = value.toLocaleString('ru-RU');
    }
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const counters = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

document.querySelectorAll(
  '.about-card, .service-card, .news-card, .contact-item, .fund-item, .stat-item'
).forEach(el => el.classList.add('fade-up'));

const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      fadeObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));

const fundData = [
  {
    title: 'Фонды досоветского периода',
    desc: 'Содержат документы органов государственной власти и управления Астраханской губернии, церковных учреждений, нотариальных контор, торговых домов и частных лиц XVII – начала XX века. Особую ценность представляют материалы Астраханской губернской канцелярии.',
    tags: ['Губернское правление', 'Метрические книги', 'Купеческие гильдии', 'Церковные архивы'],
    count: '~320', period: 'XVII–XX вв.'
  },
  {
    title: 'Фонды советского периода',
    desc: 'Документы органов государственной власти, партийных организаций, промышленных предприятий и культурных учреждений 1917–1991 годов. Включают уникальные материалы о коллективизации, индустриализации, Великой Отечественной войне.',
    tags: ['Исполкомы советов', 'Промышленность', 'Колхозы', 'ВОВ 1941–1945'],
    count: '~680', period: '1917–1991'
  },
  {
    title: 'Фонды постсоветского периода',
    desc: 'Архивные документы государственных органов, коммерческих организаций и предприятий с 1991 года по настоящее время. Отражают социально-экономические преобразования в Астраханской области.',
    tags: ['Органы власти', 'Предприятия', 'НКО', 'Судебные дела'],
    count: '~280', period: '1991–н.в.'
  },
  {
    title: 'Документы личного происхождения',
    desc: 'Личные фонды выдающихся деятелей науки, культуры, искусства и общественной жизни Астраханской области. Включают переписку, дневники, рукописи и фотографии.',
    tags: ['Учёные', 'Писатели', 'Деятели культуры', 'Общественники'],
    count: '~95', period: 'XIX–XXI вв.'
  },
  {
    title: 'Фотодокументы и кинохроника',
    desc: 'Фотографии, кинопленки и видеозаписи, фиксирующие жизнь Астраханской области в XX–XXI веках. Уникальные визуальные свидетельства исторических событий, строительства города, культурной жизни.',
    tags: ['Фотографии', 'Кинохроника', 'Открытки', 'Плакаты'],
    count: '~25 000', period: '1890-е–н.в.'
  }
];

const fundItems = document.querySelectorAll('.fund-item');
const fundContent = document.getElementById('fund-content');

function setFund(index) {
  fundItems.forEach(i => i.classList.remove('active'));
  fundItems[index].classList.add('active');
  const d = fundData[index];
  fundContent.style.opacity = '0';
  fundContent.style.transform = 'translateY(10px)';
  setTimeout(() => {
    fundContent.innerHTML = `
      <h3>${d.title}</h3>
      <p>${d.desc}</p>
      <div class="fund-tags">${d.tags.map(t => `<span>${t}</span>`).join('')}</div>
      <div class="fund-stat">
        <div><strong>${d.count}</strong><br><small>фондов</small></div>
        <div><strong>${d.period}</strong><br><small>период охвата</small></div>
      </div>
    `;
    fundContent.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
    fundContent.style.opacity = '1';
    fundContent.style.transform = 'translateY(0)';
  }, 180);
}

fundItems.forEach((item, i) => {
  item.addEventListener('click', () => setFund(i));
});

function submitForm(btn) {
  btn.disabled = true;
  btn.textContent = 'Отправка...';
  setTimeout(() => {
    btn.closest('.contact-form').querySelector('#form-success').style.display = 'block';
    btn.style.display = 'none';
  }, 1200);
}

window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  if (window.scrollY > 60) {
    header.style.boxShadow = '0 4px 24px rgba(0,0,0,0.4)';
  } else {
    header.style.boxShadow = 'none';
  }
});