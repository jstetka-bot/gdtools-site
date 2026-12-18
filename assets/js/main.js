document.addEventListener('DOMContentLoaded', () => {
  // Newsletter / Waitlist Form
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

  // Horizontal Slide Carousel (slides left)
  const track = document.getElementById('urbanCarouselTrack');
  const dots = Array.from(document.querySelectorAll('.carousel-dot'));
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const carousel = document.getElementById('urbanCarousel');

  if (track && dots.length > 0) {
    let index = 0;
    const total = dots.length;
    let timer = null;

    const goTo = (nextIndex) => {
      index = ((nextIndex % total) + total) % total;
      track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === index));
    };

    const start = () => {
      stop();
      timer = setInterval(() => goTo(index + 1), 3600);
    };

    const stop = () => {
      if (timer) clearInterval(timer);
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goTo(index - 1);
        start();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goTo(index + 1);
        start();
      });
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        goTo(i);
        start();
      });
    });

    if (carousel) {
      carousel.addEventListener('mouseenter', stop);
      carousel.addEventListener('mouseleave', start);
    }

    goTo(0);
    start();
  }
});
