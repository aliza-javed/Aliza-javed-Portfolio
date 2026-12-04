// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const themeIcon = document.getElementById('theme-icon');
const contactForm = document.getElementById('contactForm');

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('active');
  hamburger.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

// Pre-fill the contact subject when coming from a "Get This Service" link (index.html?service=...)
(function prefillService() {
  const service = new URLSearchParams(window.location.search).get('service');
  const subject = document.getElementById('subject');
  if (service && subject && !subject.value) subject.value = 'Enquiry: ' + service.slice(0, 80);
})();

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Aliza's local time (Islamabad) for international visitors
const localTimeEl = document.getElementById('localTime');
if (localTimeEl) {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Karachi', hour: 'numeric', minute: '2-digit', weekday: 'short'
  });
  const tick = () => { localTimeEl.innerHTML = '<i class="far fa-clock"></i> My local time: ' + fmt.format(new Date()); };
  tick();
  setInterval(tick, 30000);
}

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    hamburger.setAttribute('aria-expanded', 'false');
    
    // Update active link
    navLinks.forEach(item => item.classList.remove('active'));
    link.classList.add('active');
  });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      // Update active link
      navLinks.forEach(item => item.classList.remove('active'));
      this.classList.add('active');
      
      // Scroll to target
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Theme Toggle (whole round button is clickable + keyboard accessible)
const themeToggle = document.querySelector('.theme-toggle');

function applyTheme(isDark) {
  document.body.classList.toggle('dark-theme', isDark);
  themeIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  themeToggle.setAttribute('aria-pressed', String(isDark));
}

function toggleTheme() {
  const isDark = !document.body.classList.contains('dark-theme');
  applyTheme(isDark);
  try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) {}
  themeToggle.classList.remove('spin');
  void themeToggle.offsetWidth; // restart the icon animation
  themeToggle.classList.add('spin');
}

themeToggle.setAttribute('role', 'button');
themeToggle.setAttribute('tabindex', '0');
themeToggle.addEventListener('click', toggleTheme);
themeToggle.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    toggleTheme();
  }
});

// Load saved theme, otherwise follow the device setting
(function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  // Navy (dark) is the default look; visitors can switch to light with the toggle
  applyTheme(saved ? saved === 'dark' : true);
})();

// Form Submission
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
      name: document.getElementById('name').value.trim(),
      email: document.getElementById('email').value.trim(),
      subject: document.getElementById('subject').value.trim(),
      message: document.getElementById('message').value.trim()
    };

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      showNotification('Please fill in all fields.', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      showNotification('Please enter a valid email address.', 'error');
      return;
    }

    // No server on this static site: open the visitor's email app with the message filled in.
    const body = `${formData.message}\n\n— ${formData.name}\n${formData.email}`;
    window.location.href =
      'mailto:alizajaved62642@gmail.com' +
      '?subject=' + encodeURIComponent(formData.subject) +
      '&body=' + encodeURIComponent(body);

    showNotification('Your email app is opening with the message ready to send.', 'success');
    contactForm.reset();
  });
}

// Notification Function
function showNotification(message, type = 'success') {
  // Remove existing notification
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }
  
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
      <span>${message}</span>
    </div>
    <button class="notification-close">
      <i class="fas fa-times"></i>
    </button>
  `;
  
  // Add to page
  document.body.appendChild(notification);
  
  // Show notification
  setTimeout(() => {
    notification.classList.add('show');
  }, 10);
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 5000);
  
  // Close button
  notification.querySelector('.notification-close').addEventListener('click', () => {
    notification.classList.remove('show');
    setTimeout(() => {
      notification.remove();
    }, 300);
  });
}

// Add notification styles
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
  .notification {
    position: fixed;
    top: 20px;
    right: 20px;
    background: white;
    border-radius: 8px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    padding: 15px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
    transform: translateX(150%);
    transition: transform 0.3s ease;
    z-index: 10000;
    max-width: 350px;
  }
  
  .notification.show {
    transform: translateX(0);
  }
  
  .notification.success {
    border-left: 4px solid #10b981;
  }
  
  .notification.error {
    border-left: 4px solid #ef4444;
  }
  
  .notification-content {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  
  .notification-content i {
    font-size: 1.25rem;
  }
  
  .notification.success .notification-content i {
    color: #10b981;
  }
  
  .notification.error .notification-content i {
    color: #ef4444;
  }
  
  .notification-close {
    background: none;
    border: none;
    color: #64748b;
    cursor: pointer;
    font-size: 1rem;
    padding: 0;
    margin: 0;
  }
`;
document.head.appendChild(notificationStyles);

// Scroll-reveal animations live in assets/js/animations.js

// Update active nav link on scroll
window.addEventListener('scroll', () => {
  let current = '';
  const sections = document.querySelectorAll('section[id]');
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (scrollY >= sectionTop - 100) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});