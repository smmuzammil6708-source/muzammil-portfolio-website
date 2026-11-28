'use strict';
/* ===== Edit your details here ===== */
const CONFIG = {
  email: 'hammad@example.com',
  whatsapp: '923001234567' // country code + number, no "+" or spaces
};
const SKILLS = [
  ['fa-brands fa-html5','HTML5',95,'#e34f26'],['fa-brands fa-css3-alt','CSS3',92,'#2965f1'],
  ['fa-brands fa-js','JavaScript',88,'#f7df1e'],['fa-brands fa-php','PHP',85,'#8892bf'],
  ['fa-brands fa-laravel','Laravel',84,'#ff2d20'],['fa-brands fa-react','React.js',80,'#61dafb'],
  ['fa-brands fa-bootstrap','Bootstrap',90,'#a970ff'],['fa-solid fa-database','MySQL',86,'#4fa3d9'],
  ['fa-solid fa-code','ASP.NET Core',76,'#9b6bff']
];
const SERVICES = [
  ['fa-globe','Website Development','Complete, custom websites built from idea to launch.'],
  ['fa-palette','Frontend Development','Interactive, accessible interfaces with modern JavaScript and React.'],
  ['fa-server','Backend Development','Secure APIs and business logic with PHP, Laravel and ASP.NET Core.'],
  ['fa-mobile-screen','Responsive Web Design','Layouts that look great on phones, tablets and desktops.'],
  ['fa-database','Database Management','Well-structured MySQL databases, optimized queries and backups.'],
  ['fa-screwdriver-wrench','Website Maintenance','Updates, bug fixes, security checks and speed improvements.']
];
const PROJECTS = [
  ['fa-cart-shopping','E-commerce Platform','A full online store with cart, checkout, and an admin dashboard.',['Laravel','MySQL','Bootstrap'],'linear-gradient(135deg,#7c3aed,#2563eb)'],
  ['fa-chart-line','Business Dashboard','Analytics dashboard with live charts, filters and user roles.',['React.js','ASP.NET Core','MySQL'],'linear-gradient(135deg,#2563eb,#06b6d4)'],
  ['fa-briefcase','Company Website','A fast, SEO-friendly corporate site with a custom CMS.',['PHP','JavaScript','CSS3'],'linear-gradient(135deg,#a855f7,#ec4899)']
];
/* ================================== */

const $ = (s, el = document) => el.querySelector(s);
const h = (html) => html.trim();

$('#skillGrid').innerHTML = SKILLS.map(([ic,n,p,c],i)=>h(`
 <div class="card glass" data-reveal style="--d:${i*.06}s">
  <div class="skill-top"><i class="${ic}" style="color:${c}"></i><span>${n}</span><span>${p}%</span></div>
  <div class="bar"><i data-w="${p}"></i></div></div>`)).join('');
$('#serviceGrid').innerHTML = SERVICES.map(([ic,t,d],i)=>h(`
 <div class="card glass" data-reveal style="--d:${i*.07}s"><div class="ico"><i class="fa-solid ${ic}"></i></div><h3>${t}</h3><p>${d}</p></div>`)).join('');
$('#projectGrid').innerHTML = PROJECTS.map(([ic,t,d,tags,bg],i)=>h(`
 <article class="card proj glass" data-reveal style="--d:${i*.1}s">
  <div class="shot" style="background:${bg}"><i class="fa-solid ${ic}"></i></div>
  <div class="body"><h3>${t}</h3><p>${d}</p>
  <div class="tags">${tags.map(x=>`<span>${x}</span>`).join('')}</div>
  <div class="links"><a href="#" class="btn"><i class="fa-solid fa-eye"></i> Live Demo</a>
  <a href="#" class="btn btn-ghost"><i class="fa-brands fa-github"></i> Source Code</a></div></div></article>`)).join('');

// Header, mobile menu, back to top
const nav = $('#nav'), menu = $('#menu'), burger = $('#burger');
const toggle = (open) => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open);
  burger.firstElementChild.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'; };
burger.onclick = () => toggle(!menu.classList.contains('open'));
menu.addEventListener('click', e => e.target.closest('a') && toggle(false));
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 30), { passive: true });
$('#top').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

// Scroll reveal, skill bars, counters
const countUp = (el) => { const t = +el.dataset.count; let n = 0;
  const step = () => { n += Math.ceil(t / 40); el.textContent = Math.min(n, t); n < t && requestAnimationFrame(step); }; step(); };
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  const bar = $('.bar i', e.target); bar && (bar.style.width = bar.dataset.w + '%');
  io.unobserve(e.target);
}), { threshold: .15 });
document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
const co = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { countUp(e.target); co.unobserve(e.target); } }));
document.querySelectorAll('[data-count]').forEach(el => co.observe(el));

// Active nav link
const links = [...menu.querySelectorAll('a:not(.btn)')];
const so = new IntersectionObserver(es => es.forEach(e => e.isIntersecting &&
  links.forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id))), { rootMargin: '-45% 0px -50%' });
document.querySelectorAll('main section').forEach(s => so.observe(s));

// Typing effect
const roles = ['Web Developer', 'Frontend Developer', 'Laravel Developer', 'Full-stack Developer'];
let r = 0, c = 0, del = false; const typed = $('#typed');
(function type() {
  const w = roles[r]; typed.textContent = w.slice(0, c += del ? -1 : 1);
  let d = del ? 40 : 90;
  if (!del && c === w.length) { del = true; d = 1400; }
  else if (del && c === 0) { del = false; r = (r + 1) % roles.length; d = 300; }
  setTimeout(type, d);
})();

// Card spotlight
document.addEventListener('pointermove', e => { const c = e.target.closest?.('.card'); if (!c) return;
  const b = c.getBoundingClientRect(); c.style.setProperty('--x', e.clientX - b.left + 'px'); c.style.setProperty('--y', e.clientY - b.top + 'px'); });

// Contact buttons and form (opens the visitor's email app with the message filled in)
$('#waBtn').href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Hi Hammad, I'd like to talk about a project.")}`;
$('#mailBtn').href = `mailto:${CONFIG.email}`;
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, note = $('#note'); let ok = true;
  f.querySelectorAll('input,textarea').forEach(i => { const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.classList.toggle('invalid', bad); ok &&= !bad; });
  if (!ok) { note.style.color = '#f43f5e'; note.textContent = 'Please fill in every field with a valid email address.'; return; }
  const { name, email, message } = Object.fromEntries(new FormData(f));
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('Project inquiry from ' + name)}&body=${encodeURIComponent(message + '\n\n' + name + ' (' + email + ')')}`;
  note.style.color = '#22c55e'; note.textContent = 'Opening your email app. Thank you!'; f.reset();
});

