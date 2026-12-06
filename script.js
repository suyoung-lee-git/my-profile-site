// 이수영 프로필 사이트 인터랙션

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const themeToggle = document.getElementById('theme-toggle');
  const copyBtn = document.getElementById('copy-email');
  const toast = document.getElementById('toast');
  const navLinks = document.querySelectorAll('.nav-link');

  // 1. 모바일 메뉴 토글
  menuToggle.addEventListener('click', () => {
    const isOpen = !mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden', isOpen);
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? '메뉴 열기' : '메뉴 닫기');
  });

  // 메뉴 링크 클릭 시 모바일 메뉴 닫기
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // 2. 다크모드 토글 (localStorage 저장)
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark');
  }
  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  // 3. 헤더 스크롤 그림자
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 4. 섹션 페이드인 + 숙련도 바 채우기
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      entry.target.querySelectorAll('.skill-bar').forEach((bar) => {
        bar.style.setProperty('--level', `${bar.dataset.level}%`);
        bar.classList.add('is-filled');
      });
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.fade-in').forEach((el) => revealObserver.observe(el));

  // 5. 현재 섹션에 따라 네비 하이라이트
  const sections = document.querySelectorAll('main section[id]');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach((section) => sectionObserver.observe(section));

  // 6. 이메일 복사 + 토스트
  let toastTimer = null;
  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.remove('opacity-0');
    toast.classList.add('opacity-100');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('opacity-100');
      toast.classList.add('opacity-0');
    }, 2000);
  };

  copyBtn.addEventListener('click', async () => {
    const email = document.getElementById('email').textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      showToast('이메일이 복사되었습니다.');
    } catch (err) {
      showToast('복사에 실패했습니다. 이메일을 직접 선택해주세요.');
    }
  });
});
