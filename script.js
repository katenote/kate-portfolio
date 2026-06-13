document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 2. Theme Toggle (Dark / Light)
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;

  // Check stored theme or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'light') {
    body.classList.remove('dark-theme');
    body.classList.add('light-theme');
  } else if (savedTheme === 'dark') {
    body.classList.remove('light-theme');
    body.classList.add('dark-theme');
  } else if (!systemPrefersDark) {
    body.classList.remove('dark-theme');
    body.classList.add('light-theme');
  }

  themeToggle.addEventListener('click', () => {
    if (body.classList.contains('dark-theme')) {
      body.classList.remove('dark-theme');
      body.classList.add('light-theme');
      localStorage.setItem('theme', 'light');
    } else {
      body.classList.remove('light-theme');
      body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    }
  });

  // 3. Mobile Navigation Menu
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navItems = document.querySelectorAll('.nav-item');

  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const menuIcon = mobileToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
      menuIcon.setAttribute('data-lucide', 'x');
    } else {
      menuIcon.setAttribute('data-lucide', 'menu');
    }
    lucide.createIcons();
  });

  // Close menu when a link is clicked
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navMenu.classList.remove('active');
      const menuIcon = mobileToggle.querySelector('i');
      menuIcon.setAttribute('data-lucide', 'menu');
      lucide.createIcons();
    });
  });

  // 4. Hero Section Typing Effect
  const typingElement = document.getElementById('typing-text');
  const words = [
    'AI 에듀테크 선도교사 이고은',
    '미래 교육을 선도하는 초등교사',
    '배움과 성장을 지원하는 에듀테크 전문가'
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingDelay = 120;

  function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      typingElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingDelay = 60;
    } else {
      typingElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingDelay = 120;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      typingDelay = 2000; // Pause at the end of the word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingDelay = 500; // Pause before typing the next word
    }

    setTimeout(type, typingDelay);
  }

  if (typingElement) {
    type();
  }

  // 5. Scroll-driven Skill Progress Bar Animation
  const skillBars = document.querySelectorAll('.progress-fill');
  
  const animateSkills = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute('data-width');
        bar.style.width = width;
        observer.unobserve(bar); // Only animate once
      }
    });
  };

  const skillsObserver = new IntersectionObserver(animateSkills, {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  skillBars.forEach(bar => {
    skillsObserver.observe(bar);
  });

  // 6. Projects Filter Logic
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Set active button
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // 7. Contact Form Submission Handling & Toast Notification
  const contactForm = document.getElementById('contact-form');
  const toast = document.getElementById('toast');
  const toastTitle = document.getElementById('toast-title');
  const toastBody = document.getElementById('toast-body');

  function showToast(title, message, isSuccess = true) {
    toastTitle.textContent = title;
    toastBody.textContent = message;
    
    const toastIcon = toast.querySelector('.toast-icon');
    if (isSuccess) {
      toastIcon.setAttribute('data-lucide', 'check-circle');
      toastIcon.style.color = 'var(--success)';
    } else {
      toastIcon.setAttribute('data-lucide', 'alert-circle');
      toastIcon.style.color = 'var(--error)';
    }
    lucide.createIcons();

    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const subject = document.getElementById('form-subject').value;
      const message = document.getElementById('form-message').value;
      const googleSheetUrl = document.getElementById('google-sheet-url').value;

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const submitBtnText = submitBtn.querySelector('span');
      const originalText = submitBtnText.textContent;
      
      submitBtn.disabled = true;
      submitBtnText.textContent = '보내는 중...';

      // Google Sheet URL이 설정되지 않았거나 플레이스홀더인 경우 로컬 시뮬레이션으로 대체
      if (!googleSheetUrl || googleSheetUrl === 'YOUR_GOOGLE_SHEET_URL_HERE') {
        setTimeout(() => {
          const mockInbox = JSON.parse(localStorage.getItem('contact_inbox') || '[]');
          mockInbox.push({ name, email, subject, message, date: new Date().toISOString() });
          localStorage.setItem('contact_inbox', JSON.stringify(mockInbox));

          submitBtn.disabled = false;
          submitBtnText.textContent = originalText;
          contactForm.reset();

          showToast('알림 (시뮬레이션)', `배포 URL이 입력되지 않아 로컬 브라우저에 임시 저장되었습니다.`);
        }, 1000);
        return;
      }

      try {
        // CORS 정책 충돌을 우회하기 위해 text/plain 형식을 사용하여 구글 앱스 스크립트로 POST 전송합니다.
        await fetch(googleSheetUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'text/plain'
          },
          body: JSON.stringify({
            name: name,
            email: email,
            subject: subject,
            message: message
          })
        });

        showToast('성공!', `${name}님의 메시지가 구글 스프레드시트로 전송되었습니다.`);
        contactForm.reset();
      } catch (error) {
        showToast('전송 오류', '구글 스프레드시트 전송 도중 네트워크 오류가 발생했습니다.', false);
      } finally {
        submitBtn.disabled = false;
        submitBtnText.textContent = originalText;
      }
    });
  }

  // 8. Navigation Scroll Spy & Active Indicator
  const sections = document.querySelectorAll('.scroll-spy-section');
  const navLinks = document.querySelectorAll('.nav-item');

  function scrollSpy() {
    let currentSectionId = '';
    const scrollPos = window.scrollY + 120; // offset for sticky header

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    // Handle home / top viewport when scroll position is at the very top
    if (window.scrollY < 100) {
      currentSectionId = '';
    }

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', scrollSpy);
});
