// ========================================
// SISTEMA DE PROTECCIÓN COMPLETO - PET MEDIC
// ========================================

(function() {
    'use strict';
    
    // Configuración de protección
    const PROTECTION_CONFIG = {
        enabled: true,
        debug: false,
        aggressive: false,
        watermark: 'Pet Medic - F Tech Solution',
        copyright: '© 2025 Pet Medic. Todos los derechos reservados.'
    };

    // ========================================
    // INTERRUPTORES DE DESARROLLO (BYPASS SIMPLE)
    // ========================================

    try {
        const params = new URLSearchParams(window.location.search);
        const isLocalHost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
        const hasDevOffParam = params.get('protection') === 'off' || params.get('dev') === '1';
        const hasForceOnParam = params.get('protection') === 'on';
        const lsDisabled = (function(){
            try { return localStorage.getItem('PM_DEV_DISABLE_PROTECTION') === '1'; } catch(e) { return false; }
        })();

        // Desactivar por: param ?protection=off o ?dev=1, flag en localStorage, o por defecto en localhost (salvo que se fuerce on)
        if (hasDevOffParam || lsDisabled || (isLocalHost && !hasForceOnParam)) {
            PROTECTION_CONFIG.enabled = false;
            try { if (hasDevOffParam || isLocalHost) localStorage.setItem('PM_DEV_DISABLE_PROTECTION', '1'); } catch(e) {}
            console.warn('🔧 Protección DESACTIVADA para desarrollo (param/localStorage/localhost).');
        }
    } catch (e) {
        // No hacer nada si el entorno no permite URLSearchParams/localStorage
    }

    // Función de logging segura
    function secureLog(message, type = 'info') {
        if (PROTECTION_CONFIG.debug) {
            console.log(`[PROTECTION ${type.toUpperCase()}] ${message}`);
        }
    }

    // ========================================
    // 1. PROTECCIÓN CONTRA INSPECCIÓN DE ELEMENTOS
    // ========================================
    
    function disableInspect() {
        // Deshabilitar F12
        document.addEventListener('keydown', function(e) {
            if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I') || 
                (e.ctrlKey && e.shiftKey && e.key === 'J') || (e.ctrlKey && e.key === 'U')) {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }
        });

        // Deshabilitar clic derecho
        document.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            e.stopPropagation();
            showProtectionMessage('Acceso restringido');
            return false;
        });

        // Deshabilitar selección de texto
        document.addEventListener('selectstart', function(e) {
            e.preventDefault();
            return false;
        });

        // Deshabilitar arrastrar elementos
        document.addEventListener('dragstart', function(e) {
            e.preventDefault();
            return false;
        });

        secureLog('Protección contra inspección activada');
    }

    // ========================================
    // 2. PROTECCIÓN CONTRA COPIAR Y PEGAR
    // ========================================
    
    function disableCopyPaste() {
        // Deshabilitar copiar
        document.addEventListener('copy', function(e) {
            e.preventDefault();
            e.stopPropagation();
            showProtectionMessage('Copia no permitida');
            return false;
        });

        // Deshabilitar cortar
        document.addEventListener('cut', function(e) {
            e.preventDefault();
            e.stopPropagation();
            showProtectionMessage('Corte no permitido');
            return false;
        });

        // Deshabilitar pegar
        document.addEventListener('paste', function(e) {
            e.preventDefault();
            e.stopPropagation();
            showProtectionMessage('Pegado no permitido');
            return false;
        });

        // Deshabilitar teclas de acceso directo
        document.addEventListener('keydown', function(e) {
            if ((e.ctrlKey && e.key === 'c') || (e.ctrlKey && e.key === 'v') || 
                (e.ctrlKey && e.key === 'x') || (e.ctrlKey && e.key === 'a')) {
                e.preventDefault();
                e.stopPropagation();
                showProtectionMessage('Acceso directo bloqueado');
                return false;
            }
        });

        secureLog('Protección contra copiar/pegar activada');
    }

    // ========================================
    // 3. DETECCIÓN DE HERRAMIENTAS DE DESARROLLADOR
    // ========================================
    
    function detectDevTools() {
        let devtools = {
            open: false,
            orientation: null
        };

        const threshold = 160;

        setInterval(() => {
            if (window.outerHeight - window.innerHeight > threshold || 
                window.outerWidth - window.innerWidth > threshold) {
                if (!devtools.open) {
                    devtools.open = true;
                    devtools.orientation = window.outerHeight - window.innerHeight > threshold ? 'vertical' : 'horizontal';
                    onDevToolsOpen();
                }
            } else {
                devtools.open = false;
                devtools.orientation = null;
            }
        }, 500);

        // Detección adicional con console.log
        const originalLog = console.log;
        console.log = function() {
            if (arguments[0] && arguments[0].includes && arguments[0].includes('devtools')) {
                onDevToolsOpen();
            }
            originalLog.apply(console, arguments);
        };

        secureLog('Detección de herramientas de desarrollador activada');
    }

    function onDevToolsOpen() {
        showProtectionMessage('Herramientas de desarrollador detectadas');
        if (PROTECTION_CONFIG.aggressive) {
            // Redirigir o mostrar contenido falso
            document.body.innerHTML = `
                <div style="text-align: center; padding: 50px; font-family: Arial, sans-serif;">
                    <h1>Acceso Restringido</h1>
                    <p>Esta página está protegida contra inspección.</p>
                    <p>${PROTECTION_CONFIG.copyright}</p>
                </div>
            `;
        }
    }

    // ========================================
    // 4. PROTECCIÓN DE IMÁGENES
    // ========================================
    
    function protectImages() {
        const images = document.querySelectorAll('img');
        
        images.forEach(img => {
            // Prevenir arrastrar imágenes
            img.addEventListener('dragstart', function(e) {
                e.preventDefault();
                return false;
            });

            // Prevenir clic derecho en imágenes
            img.addEventListener('contextmenu', function(e) {
                e.preventDefault();
                showProtectionMessage('Imagen protegida');
                return false;
            });

            // Agregar marca de agua invisible
            img.style.userSelect = 'none';
            img.style.webkitUserSelect = 'none';
            img.style.mozUserSelect = 'none';
            img.style.msUserSelect = 'none';
        });

        secureLog('Protección de imágenes activada');
    }

    // ========================================
    // 5. OFUSCACIÓN DE CÓDIGO
    // ========================================
    
    function obfuscateCode() {
        // Ofuscar nombres de clases y IDs
        const elements = document.querySelectorAll('[class], [id]');
        elements.forEach(element => {
            if (element.className && !element.className.includes('bootstrap')) {
                element.className += ' protected-content';
            }
        });

        // Agregar atributos de protección
        document.body.setAttribute('data-protected', 'true');
        document.body.setAttribute('data-copyright', PROTECTION_CONFIG.copyright);

        secureLog('Ofuscación de código aplicada');
    }

    // ========================================
    // 6. MENSAJES DE PROTECCIÓN
    // ========================================
    
    function showProtectionMessage(message) {
        // Evitar mostrar múltiples mensajes al mismo tiempo
        const existingMessage = document.querySelector('.protection-message');
        if (existingMessage) {
            return;
        }

        // Crear elemento de mensaje
        const messageDiv = document.createElement('div');
        messageDiv.className = 'protection-message';
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #dc3545;
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            font-family: Arial, sans-serif;
            font-size: 14px;
            z-index: 999999;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            animation: slideIn 0.3s ease;
        `;
        
        messageDiv.innerHTML = `
            <i class="fas fa-shield-alt" style="margin-right: 8px;"></i>
            ${message}
        `;
        
        document.body.appendChild(messageDiv);
        
        // Remover después de 3 segundos
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    if (messageDiv.parentNode) {
                        messageDiv.parentNode.removeChild(messageDiv);
                    }
                }, 300);
            }
        }, 3000);
    }

    // ========================================
    // 7. DETECCIÓN DE CONSOLA ABIERTA
    // ========================================
    
    function detectConsole() {
        let consoleOpen = false;
        
        const checkConsole = () => {
            const start = performance.now();
            console.log('%c', 'color: transparent');
            const end = performance.now();
            
            if (end - start > 100) {
                if (!consoleOpen) {
                    consoleOpen = true;
                    onDevToolsOpen();
                }
            } else {
                consoleOpen = false;
            }
        };

        setInterval(checkConsole, 1000);
        secureLog('Detección de consola activada');
    }

    // ========================================
    // 8. PROTECCIÓN CONTRA DEBUGGERS
    // ========================================
    
    function antiDebug() {
        // Detectar debugger
        setInterval(() => {
            const start = performance.now();
            debugger;
            const end = performance.now();
            
            if (end - start > 100) {
                onDevToolsOpen();
            }
        }, 1000);

        // Función recursiva para confundir debuggers
        function confuseDebugger() {
            setTimeout(confuseDebugger, Math.random() * 1000);
        }
        confuseDebugger();

        secureLog('Protección anti-debug activada');
    }

    // ========================================
    // 9. MARCA DE AGUA DINÁMICA
    // ========================================
    
    function addWatermark() {
        // Función desactivada para evitar efectos visuales problemáticos
        return;
    }

    // ========================================
    // 10. INICIALIZACIÓN DEL SISTEMA
    // ========================================
    
    function initializeProtection() {
        if (!PROTECTION_CONFIG.enabled) return;

        try {
            // Aplicar solo las protecciones esenciales
            disableInspect();
            detectDevTools();
            addWatermark();

            // Agregar estilos CSS para animaciones
            const style = document.createElement('style');
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
                .protected-content { user-select: none; }
            `;
            document.head.appendChild(style);

            secureLog('Sistema de protección inicializado completamente');
            
            // Mensaje de confirmación solo una vez al cargar
            setTimeout(() => {
                showProtectionMessage('Sitio protegido activamente');
            }, 2000);

        } catch (error) {
            secureLog('Error al inicializar protección: ' + error.message, 'error');
        }
    }

    // ========================================
    // 11. PROTECCIÓN CONTRA DESHABILITACIÓN
    // ========================================
    
    function preventDisabling() {
        // Verificar que las protecciones estén activas (menos frecuente)
        setInterval(() => {
            if (!document.body.hasAttribute('data-protected')) {
                initializeProtection();
            }
        }, 30000); // Cambiado de 5000 a 30000 ms

        // Proteger contra eliminación de event listeners
        const originalRemoveEventListener = EventTarget.prototype.removeEventListener;
        EventTarget.prototype.removeEventListener = function(type, listener, options) {
            if (type === 'contextmenu' || type === 'keydown' || type === 'copy') {
                return;
            }
            return originalRemoveEventListener.call(this, type, listener, options);
        };

        secureLog('Protección contra deshabilitación activada');
    }

    // ========================================
    // INICIALIZACIÓN CUANDO EL DOM ESTÉ LISTO
    // ========================================
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            initializeProtection();
            preventDisabling();
        });
    } else {
        initializeProtection();
        preventDisabling();
    }

    // ========================================
    // EXPORTAR FUNCIONES PARA USO EXTERNO
    // ========================================
    
    window.PetMedicProtection = {
        config: PROTECTION_CONFIG,
        showMessage: showProtectionMessage,
        reinitialize: initializeProtection
    };

})();
