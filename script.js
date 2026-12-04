document.addEventListener('DOMContentLoaded', () => {
      if (window.lucide) {
        lucide.createIcons();
      }

      // 1. Mobile Navigation Toggle
      const menuBtn = document.getElementById('mobile-menu-btn');
      const mobileMenu = document.getElementById('mobile-menu');
      const mobileLinks = document.querySelectorAll('.mobile-nav-link');

      menuBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.toggle('hidden');
        menuBtn.setAttribute('aria-expanded', String(!isHidden));
      });

      mobileLinks.forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.classList.add('hidden');
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });

      // 2. Project Category Filter
      const filterBtns = document.querySelectorAll('.filter-btn');
      const projectCards = document.querySelectorAll('.project-card');

      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const filter = btn.dataset.filter;

          filterBtns.forEach((b) => {
            b.className = 'filter-btn rounded-lg border border-slate-700 bg-slate-800/70 px-3.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-[#06B6D4]';
          });
          btn.className = 'filter-btn rounded-lg bg-[#06B6D4] px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition';

          projectCards.forEach((card) => {
            const match = filter === 'all' || card.dataset.category === filter;
            card.classList.toggle('hidden', !match);
          });
        });
      });

      // 3. Project Details Modal
      const modal = document.getElementById('project-modal');
      const modalTitle = document.getElementById('modal-title');
      const modalDesc = document.getElementById('modal-desc');
      const modalImg = document.getElementById('modal-img');
      const closeModalBtn = document.getElementById('close-modal-btn');
      const modalOkBtn = document.getElementById('modal-ok-btn');

      document.querySelectorAll('.view-project-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          modalImg.classList.add('hidden');
          modalTitle.textContent = btn.dataset.title;
          modalDesc.textContent = btn.dataset.desc;
          modal.classList.remove('hidden');
          modal.classList.add('flex');
        });
      });

      const navttcBtn = document.getElementById('view-navttc-btn');
      if (navttcBtn) {
        navttcBtn.addEventListener('click', () => {
          modalImg.classList.remove('hidden');
          modalTitle.textContent = 'NAVTTC — Mobile Application Development Android';
          modalDesc.textContent = 'Awarded by the Government of Pakistan (PMYSDP Batch III) with Grade A at Skillcastle Multan Campus (June 2026).';
          modal.classList.remove('hidden');
          modal.classList.add('flex');
        });
      }

      function closeModal() {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
      closeModalBtn.addEventListener('click', closeModal);
      modalOkBtn.addEventListener('click', closeModal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });

      // 4. Copy Email Button
      const copyBtn = document.getElementById('copy-email-btn');
      const copyText = document.getElementById('copy-email-text');
      copyBtn.addEventListener('click', async () => {
        const email = 'farwaaajhangir@gmail.com';
        try {
          await navigator.clipboard.writeText(email);
        } catch {
          const temp = document.createElement('textarea');
          temp.value = email;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        copyText.textContent = 'Copied!';
        setTimeout(() => {
          copyText.textContent = 'Copy Email Address';
        }, 2000);
      });

      // 5. Contact Form Validation Before Sending
      const form = document.getElementById('contact-form');
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const subjectInput = document.getElementById('subject');
      const messageInput = document.getElementById('message');
      const formStatus = document.getElementById('form-status');

      function showFieldError(inputEl, errorId, message) {
        const errEl = document.getElementById(errorId);
        if (message) {
          errEl.textContent = message;
          errEl.classList.remove('hidden');
          inputEl.classList.add('border-rose-500');
          return false;
        } else {
          errEl.textContent = '';
          errEl.classList.add('hidden');
          inputEl.classList.remove('border-rose-500');
          return true;
        }
      }

      function validateForm() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const validName = showFieldError(
          nameInput,
          'name-error',
          nameInput.value.trim().length < 2 ? 'Please enter your name (at least 2 characters).' : ''
        );
        const validEmail = showFieldError(
          emailInput,
          'email-error',
          !emailRegex.test(emailInput.value.trim()) ? 'Please enter a valid email address.' : ''
        );
        const validSubject = showFieldError(
          subjectInput,
          'subject-error',
          subjectInput.value === '' ? 'Please select a project type.' : ''
        );
        const validMessage = showFieldError(
          messageInput,
          'message-error',
          messageInput.value.trim().length < 10 ? 'Please write at least 10 characters about your project.' : ''
        );
        return validName && validEmail && validSubject && validMessage;
      }

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        formStatus.classList.add('hidden');

        if (!validateForm()) {
          formStatus.textContent = 'Please fix the highlighted fields before sending.';
          formStatus.className = 'mt-5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300';
          return;
        }

        const senderName = nameInput.value.trim();
        formStatus.textContent = `Thank you, ${senderName}! Your details passed validation and are ready to send to farwaaajhangir@gmail.com.`;
        formStatus.className = 'mt-5 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-200';
        form.reset();
      });
    });
