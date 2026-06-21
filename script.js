document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.navbar');
  
  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
      navbar.style.backgroundColor = 'rgba(22, 22, 22, 0.9)';
      navbar.style.backdropFilter = 'blur(10px)';
    } else {
      navbar.style.boxShadow = 'none';
      navbar.style.backgroundColor = 'var(--bg-secondary)';
      navbar.style.backdropFilter = 'none';
    }
  });

  // Reveal elements on scroll using Intersection Observer
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Apply hidden state to elements
  const revealElements = document.querySelectorAll('.speaker-card, .timeline-card, .sponsors-logos img');
  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
  });
});
