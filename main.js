// ── NAV TOGGLE ──
function toggleMenu() {
  const links = document.getElementById('navLinks');
  links.classList.toggle('open');
}

// Close menu on link click (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// ── CONTACT FORM ──
function submitForm() {
  const name    = document.getElementById('name')?.value.trim();
  const email   = document.getElementById('email')?.value.trim();
  const details = document.getElementById('details')?.value.trim();

  if (!name) { alert('Please enter your name.'); return; }
  if (!email || !email.includes('@')) { alert('Please enter a valid email address.'); return; }
  if (!details) { alert('Please tell me a bit about your project.'); return; }

  // Collect checkboxes
  const services = [];
  document.querySelectorAll('.checkbox-group input:checked').forEach(cb => services.push(cb.value));

  const budget = document.querySelector('input[name="budget"]:checked')?.value || 'Not specified';
  const business  = document.getElementById('business')?.value || '';
  const industry  = document.getElementById('industry')?.value || '';

  // Build mailto link as fallback (works without a backend)
  const subject = encodeURIComponent(`Project Inquiry from ${name} — Main Street Models`);
  const body = encodeURIComponent(
`Name: ${name}
Email: ${email}
Business: ${business}
Industry: ${industry}
Services Needed: ${services.join(', ') || 'Not specified'}
Budget: ${budget}

Project Details:
${details}`
  );

  // Open mailto — replace YOUR_EMAIL with your actual email
  window.location.href = `mailto:mainstreetmodelsco@gmail.com?subject=${subject}&body=${body}`;

  // Show success state
  document.getElementById('formArea').style.display = 'none';
  document.getElementById('successArea').style.display = 'block';
}

// ── SCROLL ANIMATIONS ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .review, .process-item, .value-item, .pricing-card, .service-full').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
