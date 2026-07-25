const isMobile = window.innerWidth <= 768;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Carga Dinámica de tsParticles
if (!prefersReducedMotion) {
  const scriptParticles = document.createElement('script');
  scriptParticles.src = "https://cdnjs.cloudflare.com/ajax/libs/tsparticles/2.12.0/tsparticles.bundle.min.js";
  scriptParticles.integrity = "sha384-gZSNMuUgSbqcltOBBRNXCH+szg+2C69ISFyCk2w+xsZc0iFU+bIVPfYPmLwLtNzz";
  scriptParticles.crossOrigin = "anonymous";
  scriptParticles.defer = true;
  
  scriptParticles.onload = () => {
    tsParticles.load("tsparticles", {
      fullScreen: {
        enable: false
      },
      particles: {
        number: {
          value: isMobile ? 15 : 60 // 15 partículas en móviles, 60 en escritorio
        },
        color: {
          value: "#F0611A"
        },
        shape: {
          type: "circle"
        },
        opacity: {
          value: 1
        },
        size: {
          value: 2
        },
        links: {
          enable: !isMobile, // Desactivar conexiones en móvil para rendimiento fluido (Opción A)
          distance: 160,
          color: "#F0611A",
          opacity: 0.5,
          width: 1.5
        },
        move: {
          enable: true,
          speed: isMobile ? 0.4 : 0.6, // Velocidad ligeramente menor en móvil
          direction: "none",
          random: false,
          straight: false,
          outModes: {
            default: "bounce"
          }
        }
      },
      interactivity: {
        detectsOn: "canvas",
        events: {
          onHover: {
            enable: !isMobile, // Desactivar interactividad al mover el dedo en móvil
            mode: "grab"
          },
          resize: true
        },
        modes: {
          grab: {
            distance: 140,
            links: {
              opacity: 0.15
            }
          }
        }
      },
      detectRetina: false
    });
  };
  
  scriptParticles.onerror = () => {
    console.warn("No se pudo cargar tsParticles. Fondo animado desactivado.");
  };
  
  document.body.appendChild(scriptParticles);
}

// 2. Carga Dinámica de VanillaTilt (Solo en Escritorio)
if (!isMobile) {
  const scriptTilt = document.createElement('script');
  scriptTilt.src = "https://cdnjs.cloudflare.com/ajax/libs/vanilla-tilt/1.8.1/vanilla-tilt.min.js";
  scriptTilt.integrity = "sha384-0k1dj5tm+KUH/4vkNk/i90XsjDA8Ltmt+ybcrFoH4t0dgv/WZsPpVBnkhcroX8UL";
  scriptTilt.crossOrigin = "anonymous";
  scriptTilt.defer = true;
  
  scriptTilt.onload = () => {
    VanillaTilt.init(document.querySelectorAll(".btn-card"), {
      max: 3,
      speed: 800,
      glare: true,
      "max-glare": 0.08,
      scale: 1.02,
      easing: "cubic-bezier(.03,.98,.52,.99)"
    });
  };
  
  scriptTilt.onerror = () => {
    console.warn("No se pudo cargar VanillaTilt. Efecto 3D desactivado.");
  };
  
  document.body.appendChild(scriptTilt);

  // Efecto Brillo (Mouse Glow) en Tarjetas - Solo Escritorio para evitar consumo CPU en móvil
  document.querySelectorAll('.btn-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

// 3. Copiado de Código con Fallback Robusto (HTTPS y HTTP local/viejo)
document.querySelectorAll('.copy-badge').forEach(badge => {
  badge.addEventListener('click', e => {
    e.preventDefault();
    e.stopPropagation();
    const text = badge.getAttribute('data-copy');
    copyText(text);
  });
});

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(showToast)
      .catch(err => {
        console.warn('Fallo Clipboard API, usando fallback: ', err);
        fallbackCopyText(text);
      });
  } else {
    fallbackCopyText(text);
  }
}

function fallbackCopyText(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed"; // Previene scroll en la página
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    const successful = document.execCommand('copy');
    if (successful) {
      showToast();
    } else {
      console.error('No se pudo copiar el texto con el comando fallback');
    }
  } catch (err) {
    console.error('Error en fallback de copiado: ', err);
  }
  document.body.removeChild(textarea);
}

function showToast() {
  const toast = document.getElementById("toast");
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// 4. Actualizar Año de Copyright
document.getElementById("footer-year").textContent = new Date().getFullYear();

// 5. GoatCounter — tracking de enlaces externos
document.querySelectorAll('a[target="_blank"]').forEach(link => {
  link.addEventListener('click', () => {
    if (window.goatcounter) {
      goatcounter.count({
        event: true,
        title: link.querySelector('.btn-title')?.textContent || link.href
      });
    }
  });
});

// 6. GoatCounter — tiempo en página
(function() {
  const start = Date.now();
  let lastReported = 0;

  setInterval(() => {
    const elapsed = Math.floor((Date.now() - start) / 1000);
    if (window.goatcounter && elapsed >= 10 && elapsed - lastReported >= 10) {
      lastReported = elapsed;
      goatcounter.count({ event: true, title: `tiempo: ${elapsed}s` });
    }
  }, 10000);

  window.addEventListener('beforeunload', () => {
    const elapsed = Math.floor((Date.now() - start) / 1000);
    if (window.goatcounter && elapsed >= 5) {
      navigator.sendBeacon(
        'https://servidor-er.tail597577.ts.net/analytics/count',
        JSON.stringify({ event: true, title: `tiempo-final: ${elapsed}s` })
      );
    }
  });
})();
