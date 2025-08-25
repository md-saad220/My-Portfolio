document.addEventListener("DOMContentLoaded", function() {

    /* ------------------- Theme Toggle ------------------- */
    const themeBtn = document.querySelector('.theme-toggle');
    themeBtn.addEventListener('click', function() {
      document.body.classList.toggle('dark');
      document.body.classList.toggle('light');
      themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
    });
  
    /* ------------------- Smooth Scroll ------------------- */
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  
    /* ------------------- Scroll Reveal ------------------- */
    function revealOnScroll() {
      const reveals = document.querySelectorAll(".reveal");
      reveals.forEach((section, index) => {
        const windowHeight = window.innerHeight;
        const revealTop = section.getBoundingClientRect().top;
        const revealPoint = 150;
  
        if(revealTop < windowHeight - revealPoint) {
          setTimeout(() => {
            section.classList.add("active");
          }, index * 150);
        }
      });
    }
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();
  
    /* ------------------- Hero Typing Animation ------------------- */
    const typedText = document.querySelector('#hero .hero-text p');
    const roles = [
      "Full Stack MERN Developer",
      "React.js Enthusiast",
      "Node.js Backend Developer",
      "Web App Builder",
      "Responsive UI Designer"
    ];
    let roleIndex = 0, charIndex = 0;
    const typingSpeed = 100, erasingSpeed = 50, delayBetweenRoles = 1500;
  
    function typeRole() {
      if(charIndex < roles[roleIndex].length) {
        typedText.textContent = roles[roleIndex].substring(0, charIndex + 1);
        charIndex++;
        setTimeout(typeRole, typingSpeed);
      } else {
        setTimeout(eraseRole, delayBetweenRoles);
      }
    }
  
    function eraseRole() {
      if(charIndex > 0) {
        typedText.textContent = roles[roleIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseRole, erasingSpeed);
      } else {
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeRole, typingSpeed);
      }
    }
  
    if(roles.length) setTimeout(typeRole, 1000);
  
   
    /* ------------------- Skill Animation ------------------- */
    const skillChips = document.querySelectorAll('.skill-chip');
    skillChips.forEach((chip, index) => {
      chip.style.opacity = 0;
      chip.style.transform = 'translateY(20px)';
      setTimeout(() => {
        chip.style.transition = 'all 0.5s ease';
        chip.style.opacity = 1;
        chip.style.transform = 'translateY(0)';
      }, index * 100);
    });
  
    /* ------------------- Contact Form (Formspree) ------------------- */
    const contactForm = document.querySelector('.contact-form');
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData.entries());
  
      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: formData
        });
  
        if (response.ok) {
          alert("Message sent successfully! ✅");
          contactForm.reset();
        } else {
          alert("Oops! Something went wrong. ❌");
        }
      } catch (error) {
        alert("Error sending message. ❌");
        console.error(error);
      }
    });
  
  });
  


  