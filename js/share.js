/* ============================================================
   BlogForge — Social Share Helpers
   ============================================================ */

(function () {
  'use strict';

  const url   = encodeURIComponent(window.location.href);
  const title = encodeURIComponent(document.title);

  const shareConfig = {
    twitter : `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${title}`,
    reddit  : `https://www.reddit.com/submit?url=${url}&title=${title}`,
    whatsapp: `https://api.whatsapp.com/send?text=${title}%20${url}`,
    telegram: `https://t.me/share/url?url=${url}&text=${title}`,
  };

  function openShare(network) {
    const shareUrl = shareConfig[network];
    if (!shareUrl) return;
    window.open(shareUrl, '_blank', 'width=600,height=400,noopener,noreferrer');
  }

  document.querySelectorAll('[data-share]').forEach(btn => {
    btn.addEventListener('click', () => {
      const network = btn.dataset.share;
      if (network === 'copy') {
        navigator.clipboard.writeText(window.location.href)
          .then(() => window.showToast && window.showToast('🔗 Link copied!'))
          .catch(() => window.showToast && window.showToast('Unable to copy link.'));
      } else if (network === 'native' && navigator.share) {
        navigator.share({
          title: document.title,
          url  : window.location.href,
        }).catch(() => {});
      } else {
        openShare(network);
      }
    });
  });

  if (navigator.share) {
    document.querySelectorAll('.native-share-btn').forEach(btn => {
      btn.classList.remove('hidden');
    });
  }

})();
