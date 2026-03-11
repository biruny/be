/* ============================================================
   BlogForge — Comment Form
   ============================================================ */

(function () {
  'use strict';

  const form = document.getElementById('comment-form');
  if (!form) return;

  const nameInput    = document.getElementById('comment-name');
  const emailInput   = document.getElementById('comment-email');
  const websiteInput = document.getElementById('comment-website');
  const bodyInput    = document.getElementById('comment-body');
  const submitBtn    = document.getElementById('comment-submit');
  const commentList  = document.getElementById('comment-list');
  const formMessage  = document.getElementById('form-message');

  function showMessage(text, type) {
    if (!formMessage) return;
    formMessage.textContent = text;
    formMessage.className   = 'form-message form-message-' + type;
    formMessage.classList.remove('hidden');
    setTimeout(() => formMessage.classList.add('hidden'), 5000);
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function sanitize(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function getAvatar(name) {
    const colors = ['4f46e5','06b6d4','f59e0b','10b981','ef4444','8b5cf6','ec4899'];
    const index  = name.charCodeAt(0) % colors.length;
    const initials = name.trim().split(' ').map(w => w[0]).slice(0,2).join('').toUpperCase();
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${colors[index]}&color=fff&size=44`;
  }

  function formatDate(date) {
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  function createCommentEl(data) {
    const item = document.createElement('div');
    item.className = 'comment-item animate-fadeInUp';
    item.innerHTML = `
      <img class="comment-avatar" src="${getAvatar(data.name)}" alt="${sanitize(data.name)}" width="44" height="44">
      <div class="comment-bubble">
        <div class="comment-header">
          <span class="comment-author-name">${sanitize(data.name)}</span>
          ${data.website ? `<a href="${sanitize(data.website)}" class="badge badge-primary" target="_blank" rel="noopener noreferrer">🌐 Website</a>` : ''}
          <span class="comment-date">${formatDate(new Date())}</span>
        </div>
        <p class="comment-text">${sanitize(data.body)}</p>
        <div class="comment-actions">
          <button class="comment-action-btn">👍 Like</button>
          <button class="comment-action-btn reply-btn">↩ Reply</button>
        </div>
      </div>
    `;

    item.querySelector('.reply-btn').addEventListener('click', () => {
      const existingForm = item.querySelector('.inline-reply-form');
      if (existingForm) { existingForm.remove(); return; }
      const replyForm = document.createElement('form');
      replyForm.className = 'inline-reply-form comment-form';
      replyForm.style.cssText = 'margin-top:0.75rem; margin-left:3.25rem;';
      replyForm.innerHTML = `
        <div class="form-group">
          <textarea class="form-textarea" rows="3" placeholder="Write a reply…" required style="min-height:80px;"></textarea>
        </div>
        <button type="submit" class="btn btn-primary btn-sm" style="margin-top:0.5rem;">Post Reply</button>
        <button type="button" class="btn btn-ghost btn-sm cancel-reply">Cancel</button>
      `;
      replyForm.querySelector('.cancel-reply').addEventListener('click', () => replyForm.remove());
      replyForm.addEventListener('submit', e => {
        e.preventDefault();
        replyForm.remove();
        window.showToast && window.showToast('💬 Reply posted!');
      });
      item.appendChild(replyForm);
    });

    return item;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name    = (nameInput  ? nameInput.value.trim()    : '');
    const email   = (emailInput ? emailInput.value.trim()   : '');
    const website = websiteInput ? websiteInput.value.trim() : '';
    const body    = (bodyInput  ? bodyInput.value.trim()    : '');

    if (!name)  { showMessage('Please enter your name.',  'error'); nameInput && nameInput.focus(); return; }
    if (!email) { showMessage('Please enter your email.', 'error'); emailInput && emailInput.focus(); return; }
    if (!validateEmail(email)) { showMessage('Please enter a valid email address.', 'error'); emailInput && emailInput.focus(); return; }
    if (!body)  { showMessage('Please write a comment.',  'error'); bodyInput && bodyInput.focus(); return; }

    submitBtn.disabled   = true;
    submitBtn.textContent = '⏳ Posting…';

    setTimeout(() => {
      if (commentList) {
        const commentEl = createCommentEl({ name, website, body });
        commentList.insertBefore(commentEl, commentList.firstChild);
      }

      showMessage('✅ Your comment has been posted successfully!', 'success');
      form.reset();
      submitBtn.disabled    = false;
      submitBtn.textContent = 'Post Comment';

      window.showToast && window.showToast('💬 Comment posted!');
    }, 800);
  });

  const saveCheckbox = document.getElementById('save-comment-info');
  if (saveCheckbox) {
    const SAVED = JSON.parse(localStorage.getItem('blogforge-comment-info') || 'null');
    if (SAVED) {
      if (nameInput)    nameInput.value    = SAVED.name    || '';
      if (emailInput)   emailInput.value   = SAVED.email   || '';
      if (websiteInput) websiteInput.value = SAVED.website || '';
      saveCheckbox.checked = true;
    }
    saveCheckbox.addEventListener('change', () => {
      if (saveCheckbox.checked) {
        localStorage.setItem('blogforge-comment-info', JSON.stringify({
          name   : nameInput    ? nameInput.value    : '',
          email  : emailInput   ? emailInput.value   : '',
          website: websiteInput ? websiteInput.value : '',
        }));
      } else {
        localStorage.removeItem('blogforge-comment-info');
      }
    });
  }

})();
