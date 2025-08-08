// ========================================
// PROTECCIONES AVANZADAS - PET MEDIC
// ========================================

(function() {
    'use strict';
    
    // Configuración avanzada
    const ADVANCED_CONFIG = {
        enabled: true,       // ← Cambiado a true
        stealth: true,
        antiDebug: true,
        antiTamper: true,
        watermark: true,
        obfuscation: true
    };


    // ========================================
    // 1. PROTECCIÓN CONTRA DEBUGGERS AVANZADA
    // ========================================
    
    function advancedAntiDebug() {
        // Detectar debugger con múltiples métodos
        const debuggerDetection = () => {
            const start = performance.now();
            debugger;
            const end = performance.now();
            
            if (end - start > 100) {
                triggerProtection('Debugger detectado');
            }
        };

        // Detectar herramientas de desarrollador con console.time
        const consoleDetection = () => {
            const start = performance.now();
            console.time('test');
            console.timeEnd('test');
            const end = performance.now();
            
            if (end - start > 50) {
                triggerProtection('Console detectada');
            }
        };

        // Detectar herramientas de desarrollador con error
        const errorDetection = () => {
            const originalError = console.error;
            console.error = function() {
                triggerProtection('Error console detectado');
                return originalError.apply(console, arguments);
            };
        };

        // Ejecutar detecciones periódicamente
        setInterval(debuggerDetection, 2000);
        setInterval(consoleDetection, 3000);
        errorDetection();
    }

    // ========================================
    // 2. PROTECCIÓN CONTRA MANIPULACIÓN DE CÓDIGO
    // ========================================
    
    function antiTamper() {
        // Verificar integridad del DOM
        const checkDOMIntegrity = () => {
            const criticalElements = [
                'navbar',
                'hero-section',
                'footer',
                'mainNavbar'
            ];

            criticalElements.forEach(id => {
                const element = document.getElementById(id);
                if (!element) {
                    triggerProtection('Elemento crítico faltante: ' + id);
                }
            });
        };

        // Verificar scripts críticos
        const checkScriptIntegrity = () => {
            const criticalScripts = [
                'js/protection.js',
                'js/bootstrap.bundle.min.js'
            ];

            criticalScripts.forEach(src => {
                const script = document.querySelector(`script[src*="${src}"]`);
                if (!script) {
                    triggerProtection('Script crítico faltante: ' + src);
                }
            });
        };

        // Verificar CSS crítico
        const checkCSSIntegrity = () => {
            const criticalCSS = [
                'css/protection.css',
                'css/style.css'
            ];

            criticalCSS.forEach(href => {
                const link = document.querySelector(`link[href*="${href}"]`);
                if (!link) {
                    triggerProtection('CSS crítico faltante: ' + href);
                }
            });
        };

        // Ejecutar verificaciones
        setInterval(checkDOMIntegrity, 5000);
        setInterval(checkScriptIntegrity, 10000);
        setInterval(checkCSSIntegrity, 10000);
    }

    // ========================================
    // 3. OFUSCACIÓN AVANZADA DE CÓDIGO
    // ========================================
    
    function advancedObfuscation() {
        // Ofuscar nombres de funciones
        const obfuscateFunctions = () => {
            const functions = [
                'initializeProtection',
                'showProtectionMessage',
                'disableInspect'
            ];

            functions.forEach(funcName => {
                if (window[funcName]) {
                    const obfuscatedName = btoa(funcName).slice(0, 8);
                    window[obfuscatedName] = window[funcName];
                    delete window[funcName];
                }
            });
        };

        // Ofuscar strings críticos
        const obfuscateStrings = () => {
            const strings = [
                'Pet Medic',
                'F Tech Solution',
                'Veterinaria'
            ];

            strings.forEach(str => {
                const obfuscated = btoa(str);
                // Reemplazar en el DOM
                const walker = document.createTreeWalker(
                    document.body,
                    NodeFilter.SHOW_TEXT,
                    null,
                    false
                );

                let node;
                while (node = walker.nextNode()) {
                    if (node.textContent.includes(str)) {
                        node.textContent = node.textContent.replace(str, atob(obfuscated));
                    }
                }
            });
        };

        // Ejecutar ofuscación
        setTimeout(obfuscateFunctions, 1000);
        setTimeout(obfuscateStrings, 2000);
    }

    // ========================================
    // 4. DETECCIÓN DE HERRAMIENTAS ESPECIALIZADAS
    // ========================================
    
    function detectSpecializedTools() {
        // Detectar extensiones de navegador
        const detectExtensions = () => {
            const extensions = [
                'React Developer Tools',
                'Vue.js devtools',
                'Redux DevTools',
                'Angular DevTools'
            ];

            extensions.forEach(ext => {
                if (window[ext] || document.querySelector(`[data-ext="${ext}"]`)) {
                    triggerProtection('Extensión detectada: ' + ext);
                }
            });
        };

        // Detectar herramientas de análisis
        const detectAnalytics = () => {
            const analytics = [
                'gtag',
                'ga',
                'dataLayer',
                'fbq'
            ];

            analytics.forEach(tool => {
                if (window[tool]) {
                    // Permitir analytics legítimos pero monitorear
                    console.log('Analytics detectado: ' + tool);
                }
            });
        };

        // Detectar herramientas de scraping
        const detectScraping = () => {
            const scrapers = [
                'Puppeteer',
                'Selenium',
                'Playwright',
                'Cheerio'
            ];

            scrapers.forEach(scraper => {
                if (navigator.userAgent.includes(scraper) || 
                    window[scraper] || 
                    document.querySelector(`[data-scraper="${scraper}"]`)) {
                    triggerProtection('Scraper detectado: ' + scraper);
                }
            });
        };

        // Ejecutar detecciones
        setInterval(detectExtensions, 5000);
        setInterval(detectAnalytics, 10000);
        setInterval(detectScraping, 3000);
    }

    // ========================================
    // 5. PROTECCIÓN CONTRA SCREENSHOTS
    // ========================================
    
    function antiScreenshot() {
        // Detectar intentos de screenshot con CSS
        const style = document.createElement('style');
        style.textContent = `
            @media screen and (max-resolution: 1dpi) {
                body { display: none !important; }
            }
            
            @media print {
                body { display: none !important; }
            }
            
            @media screen and (max-width: 1px) {
                body { display: none !important; }
            }
        `;
        document.head.appendChild(style);

        // Detectar cambios en el viewport
        let lastWidth = window.innerWidth;
        let lastHeight = window.innerHeight;

        window.addEventListener('resize', () => {
            const currentWidth = window.innerWidth;
            const currentHeight = window.innerHeight;
            
            if (Math.abs(currentWidth - lastWidth) > 100 || 
                Math.abs(currentHeight - lastHeight) > 100) {
                triggerProtection('Cambio de viewport sospechoso');
            }
            
            lastWidth = currentWidth;
            lastHeight = currentHeight;
        });
    }

    // ========================================
    // 6. PROTECCIÓN CONTRA ROBOTS Y CRAWLERS
    // ========================================
    
    function antiBot() {
        // Detectar bots por User Agent
        const botPatterns = [
            'bot',
            'crawler',
            'spider',
            'scraper',
            'headless',
            'phantom',
            'selenium',
            'puppeteer'
        ];

        const userAgent = navigator.userAgent.toLowerCase();
        botPatterns.forEach(pattern => {
            if (userAgent.includes(pattern)) {
                triggerProtection('Bot detectado: ' + pattern);
            }
        });

        // Detectar comportamiento de bot
        let mouseMovements = 0;
        let keyboardEvents = 0;

        document.addEventListener('mousemove', () => {
            mouseMovements++;
        });

        document.addEventListener('keydown', () => {
            keyboardEvents++;
        });

        // Si no hay interacción humana después de 10 segundos
        setTimeout(() => {
            if (mouseMovements < 5 && keyboardEvents < 2) {
                triggerProtection('Comportamiento de bot detectado');
            }
        }, 10000);
    }

    // ========================================
    // 7. MARCA DE AGUA DINÁMICA AVANZADA
    // ========================================
    
    function advancedWatermark() {
        // Función desactivada para evitar efectos visuales problemáticos
        return;
    }

    // ========================================
    // 8. FUNCIÓN DE TRIGGER DE PROTECCIÓN
    // ========================================
    
    function triggerProtection(reason) {
        console.warn('Protección activada:', reason);
        
        // Mostrar mensaje de protección
        if (window.PetMedicProtection && window.PetMedicProtection.showMessage) {
            window.PetMedicProtection.showMessage('Acceso restringido: ' + reason);
        }

        // Modo de emergencia desactivado para evitar efectos visuales
    }

    // ========================================
    // 9. INICIALIZACIÓN DE PROTECCIONES AVANZADAS
    // ========================================
    
    function initializeAdvancedProtection() {
        if (!ADVANCED_CONFIG.enabled) return;

        try {
            if (ADVANCED_CONFIG.antiDebug) {
                advancedAntiDebug();
            }
            
            if (ADVANCED_CONFIG.antiTamper) {
                antiTamper();
            }
            
            if (ADVANCED_CONFIG.obfuscation) {
                advancedObfuscation();
            }
            
            detectSpecializedTools();
            antiScreenshot();
            antiBot();
            
            if (ADVANCED_CONFIG.watermark) {
                advancedWatermark();
            }

            console.log('✅ Protecciones avanzadas inicializadas');
            
        } catch (error) {
            console.error('❌ Error en protecciones avanzadas:', error);
        }
    }

    // ========================================
    // 10. INICIALIZACIÓN CUANDO EL DOM ESTÉ LISTO
    // ========================================
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeAdvancedProtection);
    } else {
        initializeAdvancedProtection();
    }

    // ========================================
    // 11. EXPORTAR FUNCIONES PARA USO EXTERNO
    // ========================================
    
    window.AdvancedProtection = {
        config: ADVANCED_CONFIG,
        trigger: triggerProtection,
        reinitialize: initializeAdvancedProtection
    };

})();
