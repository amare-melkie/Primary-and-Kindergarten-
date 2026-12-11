// ===== DATA =====
const stats = [
  { value: "320+", label: "Happy Students" },
  { value: "18", label: "Caring Teachers" },
  { value: "15+", label: "Years of Excellence" },
  { value: "98%", label: "Parent Trust" }
];

const programs = [
  { title: "Kindergarten", emoji: "🧸", desc: "Play-based learning, early literacy, and social skills in a warm, safe, and colorful environment." },
  { title: "Lower Primary", emoji: "📚", desc: "Grades 1-3. Strong foundations in reading, writing, mathematics, and science with creative activities." },
  { title: "Upper Primary", emoji: "🔬", desc: "Grades 4-6. Critical thinking, project-based learning, and preparation for national exams." },
  { title: "Arts & Sports", emoji: "⚽", desc: "We believe in holistic development. Students enjoy music, art, and physical education." }
];

const founderTimeline = [
  { year: "1999", text: "Began teaching in government schools, serving as a School Director." },
  { year: "2012", text: "Moved to Baguna Kebesa Primary School." },
  { year: "2016", text: "Joined Ras Bitwoded Mengesha Atikem as an English teacher and department head." },
  { year: "2019 - 2021", text: "Worked at Bure Shikudad Preparatory School." },
  { year: "Present", text: "Returned to Ras Bitwoded Mengesha Atikem as a Grade 12 English teacher, celebrated for his intelligence and love for students." }
];

// ===== RENDER DYNAMIC CONTENT =====
document.getElementById('statsGrid').innerHTML = stats.map(s => `
  <div class="stat-item">
    <h3 class="serif">${s.value}</h3>
    <p>${s.label}</p>
  </div>
`).join('');

document.getElementById('programsGridHome').innerHTML = programs.map(p => `
  <div class="info-card">
    <div style="font-size: 3rem; text-align: center; margin-bottom: 1rem;">${p.emoji}</div>
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
  </div>
`).join('');

document.getElementById('programsGridAcademics').innerHTML = programs.map(p => `
  <div class="info-card">
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
  </div>
`).join('');

document.getElementById('timelineList').innerHTML = founderTimeline.map(t => `
  <li style="margin-bottom: 10px;"><strong>${t.year}:</strong> ${t.text}</li>
`).join('');

document.getElementById('year').textContent = new Date().getFullYear();

// ===== NAVIGATION =====
const pages = document.querySelectorAll('.page');
const navButtons = document.querySelectorAll('[data-nav]');
const menuLinks = document.querySelectorAll('.mobile-nav-links button');
const mobileMenu = document.getElementById('mobileMenu');

function goToPage(name) {
  pages.forEach(p => p.classList.toggle('active', p.dataset.page === name));
  menuLinks.forEach(b => b.classList.toggle('active', b.dataset.nav === name));
  mobileMenu.classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navButtons.forEach(btn => {
  btn.addEventListener('click', () => goToPage(btn.dataset.nav));
});

// ===== MOBILE MENU =====
document.getElementById('menuBtn').addEventListener('click', () => mobileMenu.classList.add('open'));
document.getElementById('closeMenuBtn').addEventListener('click', () => mobileMenu.classList.remove('open'));

// ===== SCROLL TO TOP =====
const topBtn = document.getElementById('topBtn');
window.addEventListener('scroll', () => {
  topBtn.classList.toggle('show', window.scrollY > 400);
});
topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== CONTACT FORM (Formspree) =====
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const successMsg = document.getElementById('successMsg');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';

  try {
    const response = await fetch('https://formspree.io/f/myejekvy', {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      form.reset();
      successMsg.style.display = 'block';
    } else {
      alert('Oops! There was a problem. Have you verified your email with Formspree?');
    }
  } catch (err) {
    alert('Network error. Please try again.');
  }
  submitBtn.disabled = false;
  submitBtn.textContent = 'Send Message';
});
