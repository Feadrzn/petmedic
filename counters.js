// ====== CONTADOR ANIMADO PREMIUM PARA ESTADÍSTICAS ======

class PremiumCounter {
  constructor(element, target, suffix = '', duration = 2000, delay = 0) {
    this.element = element;
    this.target = target;
    this.suffix = suffix;
    this.duration = duration;
    this.delay = delay;
    this.current = 0;
    this.startTime = null;
    this.isAnimating = false;
    this.hasAnimated = false;
  }

  // Función de easing para animación suave
  easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  // Función de animación
  animate(timestamp) {
    if (!this.startTime) this.startTime = timestamp;
    
    const progress = Math.min((timestamp - this.startTime) / this.duration, 1);
    const easedProgress = this.easeOutQuart(progress);
    
    this.current = Math.floor(this.target * easedProgress);
    
    // Formatear número con comas para miles
    const formattedNumber = this.current.toLocaleString('es-ES');
    this.element.textContent = formattedNumber + this.suffix;
    
    if (progress < 1) {
      requestAnimationFrame((timestamp) => this.animate(timestamp));
    } else {
      // Asegurar que llegue al valor exacto
      this.element.textContent = this.target.toLocaleString('es-ES') + this.suffix;
      this.isAnimating = false;
      
      // Efecto de pulso al finalizar
      this.element.style.transform = 'scale(1.1)';
      setTimeout(() => {
        this.element.style.transform = 'scale(1)';
      }, 150);
    }
  }

  // Iniciar animación
  start() {
    if (this.isAnimating || this.hasAnimated) return;
    
    setTimeout(() => {
      this.isAnimating = true;
      this.hasAnimated = true;
      requestAnimationFrame((timestamp) => this.animate(timestamp));
    }, this.delay);
  }

  // Resetear para nueva animación
  reset() {
    this.current = 0;
    this.startTime = null;
    this.isAnimating = false;
    this.hasAnimated = false;
    this.element.textContent = '0' + this.suffix;
  }
}

// ====== INICIALIZACIÓN DE CONTADORES ======

document.addEventListener('DOMContentLoaded', function() {
  console.log('🎯 DOM cargado, iniciando contadores...');
  
  // Configuración de contadores
  const counters = [
    {
      selector: '.experience-modern .stats-number',
      target: 10,
      suffix: '',
      duration: 1500,
      delay: 200
    },
    {
      selector: '.patients-modern .stats-number',
      target: 5000,
      suffix: '',
      duration: 2000,
      delay: 400
    },
    {
      selector: '.rating-modern .stats-number',
      target: 4.9,
      suffix: '',
      duration: 1200,
      delay: 600
    },
    // Contadores de la sección de video
    {
      selector: '.counter-number[data-target="15000"]',
      target: 15000,
      suffix: '+',
      duration: 2500,
      delay: 100
    },
    {
      selector: '.counter-number[data-target="98"]',
      target: 98,
      suffix: '%',
      duration: 1500,
      delay: 300
    },
    {
      selector: '.counter-number[data-target="5"]',
      target: 5,
      suffix: '⭐',
      duration: 1200,
      delay: 500
    }
  ];

  const counterInstances = [];

  // Crear instancias de contadores
  counters.forEach(config => {
    const element = document.querySelector(config.selector);
    console.log(`🔍 Buscando elemento: ${config.selector}`, element);
    if (element) {
      const counter = new PremiumCounter(
        element,
        config.target,
        config.suffix,
        config.duration,
        config.delay
      );
      counterInstances.push(counter);
      console.log(`✅ Contador creado para: ${config.selector} -> ${config.target}`);
    } else {
      console.log(`❌ Elemento no encontrado: ${config.selector}`);
    }
  });

  // ====== OBSERVER PARA ANIMACIÓN AL HACER SCROLL ======
  
  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -50px 0px'
  };

  // Buscar todas las secciones que contengan contadores
  const sectionsToObserve = [];
  
  // Sección de estadísticas principales
  const statsSection = document.querySelector('.stats-card-modern')?.closest('.row');
  if (statsSection) {
    sectionsToObserve.push(statsSection);
    console.log('✅ Sección de estadísticas encontrada');
  }
  
  // Sección de video con contadores
  const videoSection = document.querySelector('.counter-number')?.closest('section');
  if (videoSection) {
    sectionsToObserve.push(videoSection);
    console.log('✅ Sección de video encontrada');
  }
  
  console.log('🔍 Secciones a observar:', sectionsToObserve.length);
  
  if (sectionsToObserve.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          console.log('🎯 Sección visible, iniciando contadores...');
          
          // Iniciar contadores específicos de esta sección
          const sectionCounters = counterInstances.filter(counter => {
            const counterElement = counter.element;
            return entry.target.contains(counterElement);
          });
          
          sectionCounters.forEach(counter => {
            console.log('🚀 Iniciando contador:', counter.target);
            counter.start();
          });
          
          // Efecto visual adicional para cards de estadísticas
          const statsCards = entry.target.querySelectorAll('.stats-card-modern');
          statsCards.forEach((card, index) => {
            setTimeout(() => {
              card.style.transform = 'translateY(-5px) scale(1.02)';
              card.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.15)';
              
              setTimeout(() => {
                card.style.transform = '';
                card.style.boxShadow = '';
              }, 300);
            }, index * 100);
          });
          
          // Efecto visual para contadores de video
          const videoCounters = entry.target.querySelectorAll('.counter-card');
          videoCounters.forEach((card, index) => {
            setTimeout(() => {
              card.style.transform = 'translateY(-3px) scale(1.02)';
              card.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.1)';
              
              setTimeout(() => {
                card.style.transform = '';
                card.style.boxShadow = '';
              }, 300);
            }, index * 150);
          });
          
          // Desconectar observer después de la primera animación
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observar todas las secciones
    sectionsToObserve.forEach(section => {
      observer.observe(section);
    });
  }

  // ====== EFECTO DE REINICIO AL HACER HOVER ======
  
  counterInstances.forEach(counter => {
    const card = counter.element.closest('.stats-card-modern');
    if (card) {
      card.addEventListener('mouseenter', () => {
        // Efecto sutil de reinicio rápido
        if (!counter.isAnimating) {
          counter.element.style.transform = 'scale(1.05)';
          setTimeout(() => {
            counter.element.style.transform = '';
          }, 200);
        }
      });
    }
  });

  // ====== EFECTO DE PULSO CONTINUO ======
  
  function addPulseEffect() {
    counterInstances.forEach(counter => {
      if (!counter.isAnimating) {
        counter.element.style.animation = 'counterPulse 2s ease-in-out infinite';
      }
    });
  }

  // Agregar efecto de pulso después de 5 segundos
  setTimeout(addPulseEffect, 5000);
});

// ====== ANIMACIÓN CSS PARA PULSO ======

// Agregar keyframes si no existen
if (!document.querySelector('#counter-keyframes')) {
  const style = document.createElement('style');
  style.id = 'counter-keyframes';
  style.textContent = `
    @keyframes counterPulse {
      0%, 100% {
        transform: scale(1);
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }
      50% {
        transform: scale(1.02);
        text-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
      }
    }
    
    .stats-number {
      transition: transform 0.3s ease, text-shadow 0.3s ease;
    }
  `;
  document.head.appendChild(style);
}

// ====== FUNCIÓN GLOBAL PARA REINICIAR CONTADORES ======

window.resetCounters = function() {
  const counters = document.querySelectorAll('.stats-number');
  counters.forEach(counter => {
    counter.textContent = '0';
    counter.style.animation = 'none';
  });
  
  // Reiniciar después de un breve delay
  setTimeout(() => {
    location.reload();
  }, 100);
};

// ====== FUNCIÓN DE PRUEBA PARA FORZAR ANIMACIÓN ======

window.testCounters = function() {
  console.log('🧪 Probando contadores manualmente...');
  
  // Contadores de estadísticas principales
  const statsElements = document.querySelectorAll('.stats-number');
  console.log('Elementos de estadísticas encontrados:', statsElements.length);
  
  const statsTargets = [10, 5000, 4.9];
  const statsSuffixes = ['', '', ''];
  
  statsElements.forEach((element, index) => {
    console.log(`Elemento de estadísticas ${index}:`, element.textContent);
    let current = 0;
    const target = statsTargets[index];
    const suffix = statsSuffixes[index];
    
    const interval = setInterval(() => {
      current += target / 50;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      element.textContent = Math.floor(current) + suffix;
    }, 50);
  });
  
  // Contadores de video
  const videoElements = document.querySelectorAll('.counter-number');
  console.log('Elementos de video encontrados:', videoElements.length);
  
  videoElements.forEach((element, index) => {
    console.log(`Elemento de video ${index}:`, element.textContent);
    const target = parseInt(element.getAttribute('data-target'));
    const suffix = element.getAttribute('data-suffix') || '';
    
    let current = 0;
    const interval = setInterval(() => {
      current += target / 50;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      element.textContent = Math.floor(current) + suffix;
    }, 50);
  });
};

// ====== FUNCIÓN ESPECÍFICA PARA CONTADORES DE VIDEO ======

window.testVideoCounters = function() {
  console.log('🎬 Probando contadores de video...');
  const videoCounters = document.querySelectorAll('.counter-number');
  
  videoCounters.forEach((element, index) => {
    const target = parseInt(element.getAttribute('data-target'));
    const suffix = element.getAttribute('data-suffix') || '';
    
    console.log(`Contador ${index}: ${target}${suffix}`);
    
    // Crear una instancia temporal del contador
    const counter = new PremiumCounter(element, target, suffix, 2000, index * 200);
    counter.start();
  });
};

// Función para reiniciar contadores de video
window.resetVideoCounters = function() {
  console.log('🔄 Reiniciando contadores de video...');
  const videoCounters = document.querySelectorAll('.counter-number');
  
  videoCounters.forEach((element) => {
    element.textContent = '0';
  });
  
  // Reiniciar después de un breve delay
  setTimeout(() => {
    initializeVideoCounters();
  }, 500);
};

// ====== INICIALIZACIÓN AUTOMÁTICA PARA CONTADORES DE VIDEO ======

// Función para inicializar contadores de video
function initializeVideoCounters() {
  const videoCounters = document.querySelectorAll('.counter-number');
  console.log('🎬 Inicializando contadores de video:', videoCounters.length);
  
  videoCounters.forEach((element, index) => {
    const target = parseInt(element.getAttribute('data-target'));
    const suffix = element.getAttribute('data-suffix') || '';
    
    console.log(`🎬 Contador ${index}: ${target}${suffix}`);
    
    const counter = new PremiumCounter(element, target, suffix, 2000, index * 300);
    counter.start();
  });
}

// Si estamos en la página principal, inicializar contadores de video automáticamente
if (document.querySelector('.counter-number')) {
  console.log('🎬 Detectados contadores de video, configurando inicialización automática...');
  
  // Inicializar contadores de video después de 2 segundos
  setTimeout(initializeVideoCounters, 2000);
  
  // También inicializar cuando la página esté completamente cargada
  window.addEventListener('load', () => {
    setTimeout(initializeVideoCounters, 1000);
  });
}

console.log('🎯 Contador Premium de Estadísticas cargado exitosamente'); 