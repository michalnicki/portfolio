const progress = document.getElementById('progress');
const updateProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + '%';
};
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const modal = document.getElementById('projectModal');
const projectData = {
  owink: ['VIDEO / 01', 'Owink', 'Realizacja wideo. W tym miejscu dodamy finalny materiał, krótki opis założeń i zakres wykonanych prac.'],
  realestate: ['VIDEO / 02', 'Real estate films', 'Materiały prezentujące nieruchomości, zmontowane z ujęć naziemnych i lotniczych. Konkretne realizacje i kadry dodamy po selekcji materiałów.'],
  photography: ['PHOTO / 03', 'Photography', 'Wybrane kadry produktowe, wizerunkowe i przestrzenne. Galeria zostanie uzupełniona autentycznymi zdjęciami.'],
  design: ['DESIGN / 04', 'Graphic & social', 'Projekty graficzne i materiały do komunikacji marek. W tej sekcji pokażemy wybrane karuzele, kampanie i formaty social media.']
};
document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => {
    const data = projectData[button.dataset.project];
    if (!data) return;
    document.getElementById('modalEyebrow').textContent = data[0];
    document.getElementById('modalTitle').textContent = data[1];
    document.getElementById('modalDescription').textContent = data[2];
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
});
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

const menuToggle = document.querySelector('.menu-toggle');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!open));
  let panel = document.querySelector('.mobile-menu');
  if (!panel) {
    panel = document.createElement('nav');
    panel.className = 'mobile-menu';
    panel.innerHTML = '<a href="#work">Realizacje</a><a href="#about">O mnie</a><a href="#contact">Kontakt</a>';
    document.body.appendChild(panel);
    panel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      panel.classList.remove('visible');
      menuToggle.setAttribute('aria-expanded', 'false');
    }));
  }
  panel.classList.toggle('visible', !open);
});