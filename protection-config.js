// ========================================
// CONFIGURACIÓN DE PROTECCIÓN - PET MEDIC
// ========================================

window.PetMedicProtectionConfig = {
    general: {
        enabled: true,
        debug: false,
        aggressive: false, // Cambiado a false para evitar efectos agresivos
        stealth: true,
        watermark: false, // Desactivado para evitar marcas de agua visibles
        copyright: 'Pet Medic - F Tech Solution'
    },
    inspection: {
        disableF12: true,
        disableRightClick: true,
        disableTextSelection: false, // Permitir selección de texto
        disableDrag: false, // Permitir arrastrar elementos
        disableKeyboardShortcuts: true,
        showMessages: true,
        redirectOnInspect: false,
        redirectUrl: 'https://petmedic.com'
    },
    copyPaste: {
        disableCopy: false, // Permitir copiar
        disableCut: false, // Permitir cortar
        disablePaste: false, // Permitir pegar
        disableSelectAll: false, // Permitir seleccionar todo
        allowInInputs: true,
        showMessages: false,
        messageText: 'Acción no permitida'
    },
    devTools: {
        detectBySize: true,
        detectByConsole: false,
        detectByDebugger: false,
        threshold: 160,
        checkInterval: 1000,
        showMessages: true,
        blockOnDetect: true,
        showFakeContent: false // No mostrar contenido falso
    },
    images: {
        disableRightClick: false, // Permitir clic derecho en imágenes
        disableDrag: false, // Permitir arrastrar imágenes
        addWatermark: false, // No agregar marcas de agua a imágenes
        watermarkText: 'Pet Medic',
        watermarkOpacity: 0.1,
        allowInLinks: true,
        showMessages: false,
        messageText: 'Imagen protegida'
    },
    obfuscation: {
        enabled: false, // Desactivar ofuscación para evitar problemas visuales
        obfuscateClasses: false,
        obfuscateIds: false,
        obfuscateStrings: false,
        obfuscateFunctions: false,
        addProtectionAttributes: false,
        excludeBootstrap: true,
        excludeCommon: true
    },
    console: {
        detectOpen: false,
        checkInterval: 1000,
        performanceThreshold: 100,
        showMessages: false,
        blockOnDetect: false
    },
    antiDebug: {
        enabled: false,
        checkInterval: 1000,
        performanceThreshold: 100,
        confuseDebugger: false,
        showMessages: false,
        blockOnDetect: false
    },
    watermark: {
        enabled: false, // Desactivado para evitar marcas de agua visibles
        text: 'Pet Medic - F Tech Solution',
        position: 'center',
        rotation: -45,
        fontSize: 24,
        color: 'rgba(0,0,0,0.03)',
        opacity: 0.03,
        zIndex: 1,
        updateInterval: 60000,
        includeTimestamp: true
    },
    antiDisable: {
        enabled: false,
        checkInterval: 5000,
        protectEventListeners: true,
        protectAttributes: true,
        autoReinitialize: true,
        showMessages: false
    },
    messages: {
        enabled: true,
        position: 'top-right',
        duration: 3000,
        animation: 'slideIn',
        backgroundColor: '#dc3545',
        textColor: '#ffffff',
        borderRadius: '5px',
        fontSize: '14px',
        fontFamily: 'Arial, sans-serif',
        zIndex: 999999,
        maxWidth: '300px',
        showIcon: true,
        icon: 'fas fa-shield-alt'
    },
    antiBot: {
        enabled: false, // Desactivado para evitar falsos positivos
        detectUserAgent: false,
        detectBehavior: false,
        mouseMovementThreshold: 5,
        keyboardEventThreshold: 2,
        checkInterval: 10000,
        botPatterns: [
            'bot', 'crawler', 'spider', 'scraper', 'headless',
            'phantom', 'selenium', 'webdriver', 'automation'
        ],
        showMessages: false,
        blockOnDetect: false
    },
    antiScreenshot: {
        enabled: false, // Desactivado para evitar efectos visuales
        detectViewportChanges: false,
        viewportThreshold: 100,
        useCSS: false,
        showMessages: false,
        blockOnDetect: false
    },
    print: {
        enabled: false, // Permitir impresión
        hideOnPrint: false,
        showMessage: false,
        messageText: 'Impresión no permitida',
        redirectOnPrint: false,
        redirectUrl: 'https://petmedic.com'
    },
    emergency: {
        enabled: false, // Desactivado para evitar el modo de emergencia que causa blur
        triggerOnMultipleViolations: false,
        violationThreshold: 3,
        duration: 5000,
        blurContent: false, // No aplicar blur
        blurAmount: 5,
        showMessage: false,
        messageText: 'ACCESO RESTRINGIDO',
        backgroundColor: '#dc3545',
        textColor: '#ffffff'
    },
    logging: {
        enabled: false,
        logLevel: 'warn',
        logToConsole: true,
        logToServer: false,
        serverEndpoint: '/api/protection-log',
        logEvents: [
            'inspection_attempt',
            'devtools_detected',
            'copy_attempt',
            'right_click_attempt',
            'keyboard_shortcut_attempt'
        ]
    },
    customMessages: {
        inspection: 'Acceso restringido - Inspección detectada',
        copy: 'Copia no permitida',
        paste: 'Pegado no permitido',
        cut: 'Corte no permitido',
        rightClick: 'Clic derecho no permitido',
        f12: 'F12 no permitido',
        devTools: 'Herramientas de desarrollador detectadas',
        selectAll: 'Seleccionar todo no permitido',
        drag: 'Arrastrar no permitido',
        keyboardShortcut: 'Atajo de teclado no permitido',
        imageProtection: 'Imagen protegida',
        consoleDetected: 'Consola detectada',
        debuggerDetected: 'Debugger detectado',
        botDetected: 'Bot detectado',
        screenshotAttempt: 'Intento de captura de pantalla detectado',
        printAttempt: 'Intento de impresión detectado',
        emergencyMode: 'Modo de emergencia activado'
    },
    exceptions: {
        allowedDomains: [
            'localhost',
            '127.0.0.1',
            'petmedic.com',
            'www.petmedic.com'
        ],
        allowedIPs: [],
        allowedUserAgents: [
            'Googlebot',
            'Bingbot',
            'Slurp',
            'DuckDuckBot',
            'Baiduspider',
            'YandexBot',
            'facebookexternalhit',
            'Twitterbot',
            'LinkedInBot',
            'WhatsApp',
            'TelegramBot'
        ],
        bypassKey: null,
        developmentMode: false
    }
};

// Función para actualizar la configuración
window.updateProtectionConfig = function(newConfig) {
    if (typeof newConfig === 'object' && newConfig !== null) {
        Object.assign(window.PetMedicProtectionConfig, newConfig);
        console.log('Configuración de protección actualizada:', window.PetMedicProtectionConfig);
    }
};

// Función para obtener la configuración actual
window.getProtectionConfig = function() {
    return window.PetMedicProtectionConfig;
};

// Función para activar/desactivar la protección
window.toggleProtection = function(enabled) {
    window.PetMedicProtectionConfig.general.enabled = enabled;
    console.log('Protección ' + (enabled ? 'activada' : 'desactivada'));
};

// Función para modo desarrollo (menos restricciones)
window.enableDevelopmentMode = function() {
    window.PetMedicProtectionConfig.general.debug = true;
    window.PetMedicProtectionConfig.general.aggressive = false;
    window.PetMedicProtectionConfig.emergency.enabled = false;
    window.PetMedicProtectionConfig.watermark.enabled = false;
    window.PetMedicProtectionConfig.antiScreenshot.enabled = false;
    console.log('Modo desarrollo activado');
};

// Función para modo producción (más restricciones pero sin efectos visuales)
window.enableProductionMode = function() {
    window.PetMedicProtectionConfig.general.debug = false;
    window.PetMedicProtectionConfig.general.aggressive = false;
    window.PetMedicProtectionConfig.emergency.enabled = false;
    window.PetMedicProtectionConfig.watermark.enabled = false;
    window.PetMedicProtectionConfig.antiScreenshot.enabled = false;
    console.log('Modo producción activado (sin efectos visuales)');
};

// ========================================
// INICIALIZACIÓN DE CONFIGURACIÓN
// ========================================

// Aplicar configuración cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        console.log('📋 Configuración de protección cargada');
    });
} else {
    console.log('📋 Configuración de protección cargada');
}
