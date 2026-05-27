const cursor = document.querySelector('.cursor');
const buttons = document.querySelectorAll('.btn, .icon-link, .filter-btn, .project-card, .modal-close');
const loader = document.querySelector('.loader');
const topButton = document.getElementById('topButton');
const typewriter = document.querySelector('.typewriter');
const roles = ['Frontend Developer', 'UI/UX Designer', 'Creative Coder'];
let roleIndex = 0;

const lenis = new Lenis({
  duration: 1.4,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  smoothTouch: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

window.addEventListener('mousemove', (event) => {
  cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
});

buttons.forEach((button) => {
  button.addEventListener('mouseenter', () => cursor.classList.add('active'));
  button.addEventListener('mouseleave', () => cursor.classList.remove('active'));
});

document.querySelectorAll('.btn').forEach((button) => {
  button.addEventListener('mousemove', (event) => {
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate3d(${x * 0.08}px, ${y * 0.08}px, 0)`;
  });
  button.addEventListener('mouseleave', () => {
    button.style.transform = 'translate3d(0,0,0)';
  });
});

const currentRole = () => {
  typewriter.textContent = roles[roleIndex];
  setTimeout(() => {
    typewriter.classList.add('fade-out');
    setTimeout(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      typewriter.textContent = roles[roleIndex];
      typewriter.classList.remove('fade-out');
    }, 350);
  }, 2200);
};
currentRole();
setInterval(currentRole, 3200);

const sections = document.querySelectorAll('.section');
gsap.registerPlugin(ScrollTrigger);

gsap.timeline({
  onComplete() {
    loader.classList.add('hidden');
    loader.style.display = 'none';
  }
})
  .from('.loader-inner span', { y: 20, opacity: 0, stagger: 0.12, duration: 0.5 })
  .to('.loader', { opacity: 0, duration: 0.8, delay: 0.8 });

const pageIntro = gsap.timeline();
pageIntro.from('.hero-copy h1', { opacity: 0, y: 60, duration: 1.2, ease: 'power4.out' });
pageIntro.from('.hero-copy .hero-role', { opacity: 0, y: 30, duration: 0.9 }, '-=0.8');
pageIntro.from('.hero-copy .hero-text', { opacity: 0, y: 30, duration: 0.9 }, '-=0.75');
pageIntro.from('.hero-actions .btn', { opacity: 0, y: 20, stagger: 0.14, duration: 0.8 }, '-=0.7');
pageIntro.from('.hero-panel', { opacity: 0, y: 50, duration: 1 }, '-=1');

sections.forEach((section) => {
  gsap.from(section.querySelectorAll('.glass-card, .section-heading, .project-card, .service-card, .testimonial-card, .contact-card, .contact-form'), {
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
    },
    opacity: 0,
    y: 50,
    stagger: 0.14,
    duration: 1,
    ease: 'power3.out',
  });
});

const counters = document.querySelectorAll('[data-target]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const element = entry.target;
    const target = +element.dataset.target;
    const duration = 1600;
    const start = 0;
    const startTime = performance.now();

    function animateCount(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      element.innerText = Math.floor(progress * (target - start) + start);
      if (progress < 1) requestAnimationFrame(animateCount);
    }
    requestAnimationFrame(animateCount);
    counterObserver.unobserve(element);
  });
}, { threshold: 0.6 });

counters.forEach((counter) => counterObserver.observe(counter));

const swiper = new Swiper('.mySwiper', {
  slidesPerView: 1,
  spaceBetween: 24,
  loop: true,
  autoplay: { delay: 4200, disableOnInteraction: false },
  speed: 900,
});

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    projectCards.forEach((card) => {
      const category = card.dataset.category;
      card.style.display = filter === 'all' || category === filter ? 'grid' : 'none';
    });
  });
});

const modalButtons = document.querySelectorAll('[data-modal]');
const modals = document.querySelectorAll('.modal');
const modalCloseButtons = document.querySelectorAll('[data-close]');

modalButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const modal = document.getElementById(button.dataset.modal);
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
  });
});

modalCloseButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const modal = button.closest('.modal');
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
  });
});

modals.forEach((modal) => {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    }
  });
});

const contactForm = document.getElementById('contactForm');
const feedback = contactForm.querySelector('.form-feedback');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get('name').trim();
  const email = formData.get('email').trim();
  const message = formData.get('message').trim();

  if (!name || !email || !message) {
    feedback.textContent = 'Please fill in all fields before sending.';
    return;
  }
  feedback.textContent = 'Message sent successfully. I will get back to you soon!';
  contactForm.reset();
  setTimeout(() => {
    feedback.textContent = '';
  }, 4200);
});

topButton.addEventListener('click', () => {
  lenis.scrollTo(document.body, { duration: 1.4 });
});

const heroCanvas = document.getElementById('hero-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: heroCanvas, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setClearColor(0x000000, 0);

camera.position.set(0, 0, 28);

const particleCount = 1200;
const particles = new THREE.BufferGeometry();
const positions = new Float32Array(particleCount * 3);
const colors = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount; i += 1) {
  const i3 = i * 3;
  positions[i3] = (Math.random() - 0.5) * 60;
  positions[i3 + 1] = (Math.random() - 0.5) * 30;
  positions[i3 + 2] = (Math.random() - 0.5) * 60;
  colors[i3] = 0.55 + Math.random() * 0.45;
  colors[i3 + 1] = 0.65 + Math.random() * 0.35;
  colors[i3 + 2] = 0.95;
}

particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));

const pointsMaterial = new THREE.PointsMaterial({
  size: 0.34,
  vertexColors: true,
  transparent: true,
  opacity: 0.85,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
});

const particleSystem = new THREE.Points(particles, pointsMaterial);
scene.add(particleSystem);

const ringGeometry = new THREE.TorusGeometry(18, 0.12, 16, 120);
const ringMaterial = new THREE.MeshBasicMaterial({ color: 0x6c78ff, opacity: 0.18, transparent: true });
const ring = new THREE.Mesh(ringGeometry, ringMaterial);
scene.add(ring);

const ambient = new THREE.AmbientLight(0xffffff, 0.4);
const pointLight = new THREE.PointLight(0x84a2ff, 1.4, 150);
pointLight.position.set(20, 20, 30);
scene.add(ambient, pointLight);

const resizeScene = () => {
  const width = heroCanvas.clientWidth;
  const height = heroCanvas.clientHeight;
  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
};

window.addEventListener('resize', resizeScene);
resizeScene();

let time = 0;
const animateScene = () => {
  time += 0.004;
  particleSystem.rotation.y = time * 0.2;
  particleSystem.rotation.x = Math.sin(time * 0.7) * 0.08;
  ring.rotation.z = time * 0.09;
  renderer.render(scene, camera);
  requestAnimationFrame(animateScene);
};
animateScene();

const heroSection = document.querySelector('#hero');
heroSection.addEventListener('mousemove', (event) => {
  const x = (event.clientX / window.innerWidth) * 2 - 1;
  const y = -(event.clientY / window.innerHeight) * 2 + 1;
  camera.position.x += (x * 3 - camera.position.x) * 0.06;
  camera.position.y += (y * 2 - camera.position.y) * 0.06;
  camera.lookAt(scene.position);
});

const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

const navTargets = document.querySelectorAll('.nav-links a');
navTargets.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

const controls = document.querySelectorAll('input, textarea');
controls.forEach((control) => {
  control.addEventListener('focus', () => cursor.classList.add('active'));
  control.addEventListener('blur', () => cursor.classList.remove('active'));
});

window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});
