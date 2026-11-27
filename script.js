(() => {
  const config = window.SALES_CONFIG || {};
  const track = document.querySelector('.ticker-track');
  const toggle = document.querySelector('.carousel-toggle');
  const toast = document.querySelector('.toast');

  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 3200);
  };

  toggle?.addEventListener('click', () => {
    const paused = track.classList.toggle('paused');
    toggle.textContent = paused ? 'Continuar' : 'Pausar';
    toggle.setAttribute('aria-pressed', String(paused));
  });

  document.querySelectorAll('.checkout-btn').forEach((button) => {
    const plan = button.dataset.plan;
    const url = plan === 'basico' ? config.checkoutBasico : config.checkoutCompleto;
    if (url) {
      button.href = url;
      button.rel = 'noopener';
    } else {
      button.addEventListener('click', (event) => {
        event.preventDefault();
        showToast('Checkout em configuração. O link será ativado na etapa final.');
      });
    }
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .14 });
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

  if (config.metaPixelId) {
    const script = document.createElement('script');
    script.textContent = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${config.metaPixelId}');fbq('track','PageView');`;
    document.head.appendChild(script);
  }
})();
