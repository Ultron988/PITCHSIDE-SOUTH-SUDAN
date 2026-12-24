const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const contactForm = document.getElementById('contactForm');
const contactMessage = document.getElementById('formMessage');
const year = document.getElementById('year');
const loginPageForm = document.getElementById('loginPageForm');
const loginMessage = document.getElementById('loginMessage');

if (year) {
  year.textContent = new Date().getFullYear();
}

if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}

if (contactForm && contactMessage) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    contactMessage.textContent = 'Thanks! Your message has been sent.';
    contactMessage.classList.add('show');
    contactForm.reset();
  });
}

const chatForm = document.getElementById('chatForm');
const chatMessage = document.createElement('p');
if (chatForm) {
  chatMessage.className = 'form-message';
  chatForm.appendChild(chatMessage);
  chatForm.addEventListener('submit', (event) => {
    event.preventDefault();
    chatMessage.textContent = 'Your family note has been posted.';
    chatMessage.classList.add('show');
    chatForm.reset();
  });
}

if (loginPageForm && loginMessage) {
  loginPageForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const email = document.getElementById('loginEmail')?.value.trim();
    const password = document.getElementById('loginPassword')?.value.trim();
    const isValid = email === 'fam@home.com' && password === 'hello123';

    if (isValid) {
      loginMessage.textContent = 'Welcome back! You are now logged in.';
      loginMessage.classList.add('show');
    } else {
      loginMessage.textContent = 'Login failed. Try email fam@home.com and password hello123.';
      loginMessage.classList.add('show');
    }
  });
}
