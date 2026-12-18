document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('notifyForm');
  const emailInput = document.getElementById('notifyEmail');
  const feedback = document.getElementById('notifyFeedback');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      if (!email) return;

      try {
        const saved = JSON.parse(localStorage.getItem('bcbf_waitlist') || '[]');
        if (!saved.includes(email)) {
          saved.push(email);
          localStorage.setItem('bcbf_waitlist', JSON.stringify(saved));
        }
      } catch (err) {
        // Ignore storage restrictions
      }

      feedback.textContent = `✓ YOU'RE IN! WE'LL NOTIFY ${email.toUpperCase()} WHEN WE DROP.`;
      feedback.classList.add('visible');
      emailInput.value = '';
    });
  }
});
