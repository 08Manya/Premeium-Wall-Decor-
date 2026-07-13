// Interactivity and Dynamic Widgets for Sharmanic Decor Landing Page

document.addEventListener('DOMContentLoaded', () => {
  initAccordion();
  initCountdownTimer();
  initExitIntent();
  initFormSubmissions();
});

// FAQ Accordion logic
function initAccordion() {
  const triggers = document.querySelectorAll('.faq-trigger');

  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.parentElement;
      const isActive = item.classList.contains('active');

      // Close all accordion items
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('active');
        const panel = i.querySelector('.faq-panel');
        panel.style.maxHeight = null;
      });

      // Toggle current accordion item
      if (!isActive) {
        item.classList.add('active');
        const panel = item.querySelector('.faq-panel');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });
}

// Countdown Timer logic (Standard 2-Hour Resetting loop for Urgency)
function initCountdownTimer() {
  const timerElements = document.querySelectorAll('.timer-display');
  if (timerElements.length === 0) return;

  const storageKey = 'sharmanic_countdown_time';
  let targetTime = localStorage.getItem(storageKey);

  // If there's no target time stored or it has already passed, set a new target 2 hours from now
  const now = new Date().getTime();
  if (!targetTime || parseInt(targetTime) < now) {
    targetTime = now + (2 * 60 * 60 * 1000); // 2 hours in ms
    localStorage.setItem(storageKey, targetTime);
  }

  function updateTimer() {
    const currentTime = new Date().getTime();
    const distance = parseInt(targetTime) - currentTime;

    if (distance < 0) {
      // Reset timer
      targetTime = currentTime + (2 * 60 * 60 * 1000);
      localStorage.setItem(storageKey, targetTime);
      return;
    }

    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const timeString = `${hours.toString().padStart(2, '0')}h : ${minutes.toString().padStart(2, '0')}m : ${seconds.toString().padStart(2, '0')}s`;
    
    timerElements.forEach(el => {
      el.textContent = timeString;
    });
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

// Exit-Intent Popup logic
function initExitIntent() {
  const popup = document.getElementById('exitPopup');
  const closeBtn = document.getElementById('popupClose');
  if (!popup || !closeBtn) return;

  let popupShown = sessionStorage.getItem('sharmanic_exit_popup_shown') === 'true';

  // Trigger popup when mouse leaves the top of the screen (desktop exit-intent)
  document.addEventListener('mouseleave', (e) => {
    if (e.clientY < 20 && !popupShown) {
      showPopup();
    }
  });

  // Trigger popup on mobile after 25 seconds of activity
  setTimeout(() => {
    if (!popupShown) {
      showPopup();
    }
  }, 25000);

  function showPopup() {
    popup.classList.add('active');
    popupShown = true;
    sessionStorage.setItem('sharmanic_exit_popup_shown', 'true');
  }

  closeBtn.addEventListener('click', () => {
    popup.classList.remove('active');
  });

  // Close popup when clicking on overlay background
  popup.addEventListener('click', (e) => {
    if (e.target === popup) {
      popup.classList.remove('active');
    }
  });
}

// Simulated Form Submissions with visual feedback
function initFormSubmissions() {
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      submitBtn.disabled = true;
      submitBtn.textContent = 'Processing Code...';
      
      // Simulate API call delay
      setTimeout(() => {
        alert('🎉 Success! Your 50% Off coupon code: SHARMANIC10 has been applied. Redirecting you to the premium collection...');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        form.reset();
        
        // Hide exit popup if it's active
        const exitPopup = document.getElementById('exitPopup');
        if (exitPopup) {
          exitPopup.classList.remove('active');
        }
        
        // Smooth scroll to top/shop collection
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 1500);
    });
  });
}
