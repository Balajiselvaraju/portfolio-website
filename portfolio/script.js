
  // Select elements
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links a');

  // Toggle nav visibility on hamburger click
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Close nav menu when a link is clicked
  navItems.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  
