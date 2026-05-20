// Configuration file for Birth Certificate Verification System
// Modify these settings to customize your application

const CONFIG = {
    // Application Settings
    APP_NAME: "Birth Certificate Verification",
    APP_VERSION: "1.0.0",
    APP_DESCRIPTION: "Check and view your birth certificate details",
    
    // UI Settings
    UI: {
        HEADER_TITLE: "Birth Certificate Verification",
        HEADER_SUBTITLE: "Check and View Your Birth Certificate Details",
        SEARCH_BUTTON_TEXT: "Search Certificate",
        DOWNLOAD_BUTTON_TEXT: "Download Certificate",
        CLOSE_BUTTON_TEXT: "×",
        
        // Messages
        MESSAGES: {
            NOT_FOUND: "Certificate not found. Please check your details and try again.",
            FOUND: "Certificate found and verified!",
            FILL_ALL_FIELDS: "Please fill in all fields",
            REG_NUM_ERROR: "Registration Number must be at least 3 characters",
            BIRTH_NUM_ERROR: "Birth Number must be at least 3 characters",
            ERROR_TITLE: "Error",
            SUCCESS_TITLE: "Success"
        }
    },
    
    // Validation Settings
    VALIDATION: {
        MIN_REG_NUM_LENGTH: 3,
        MIN_BIRTH_NUM_LENGTH: 3,
        AUTO_HIDE_SUCCESS_MESSAGE: 4000 // milliseconds
    },
    
    // Certificate Database
    // Format: "REGISTRATION_NUMBER-BIRTH_NUMBER": { image: "path", verified: true }
    CERTIFICATES: {
        'BRN001-BN001': { image: 'Image/Birth-1.PNG', verified: true },
        'BRN002-BN002': { image: 'Image/Birth-1.PNG', verified: true },
        'BRN003-BN003': { image: 'Image/Birth-1.PNG', verified: true }
    },
    
    // Demo Mode: Set to true to accept any search input
    // Set to false to require exact matches from CERTIFICATES database
    DEMO_MODE: true,
    
    // Image Settings
    IMAGE: {
        DEFAULT_CERTIFICATE: 'Image/Birth-1.PNG',
        ALT_TEXT: 'Birth Certificate',
        MAX_HEIGHT: '500px'
    },
    
    // Download Settings
    DOWNLOAD: {
        FILE_PREFIX: 'Birth_Certificate_',
        FILE_EXTENSION: '.png',
        ENABLED: true
    },
    
    // Color Theme (Update these to change the color scheme)
    THEME: {
        PRIMARY_COLOR: '#1e40af',
        SECONDARY_COLOR: '#0f766e',
        DANGER_COLOR: '#dc2626',
        SUCCESS_COLOR: '#16a34a',
        BACKGROUND: '#f8fafc',
        TEXT_DARK: '#1e293b',
        TEXT_LIGHT: '#64748b',
        BORDER_COLOR: '#e2e8f0'
    },
    
    // Logging
    LOGGING: {
        ENABLED: true,
        LOG_SEARCHES: true,
        LOG_LEVEL: 'info' // 'debug', 'info', 'warn', 'error'
    }
};

// ============================================
// HOW TO USE THIS CONFIGURATION FILE:
// ============================================

/*
1. UPDATE APP MESSAGES:
   Change UI.MESSAGES to customize error/success messages

2. ADD MORE CERTIFICATES:
   Add entries to CERTIFICATES object:
   'REG123-BIRTH456': { image: 'Image/Birth-C.PNG', verified: true }

3. DISABLE DEMO MODE:
   Set DEMO_MODE to false (requires exact certificate number matches)

4. CHANGE DEFAULT IMAGE:
   Update IMAGE.DEFAULT_CERTIFICATE path

5. CUSTOMIZE THEME:
   Modify THEME colors to match your brand

6. ENABLE LOGGING:
   Set LOGGING.ENABLED to true for debugging

*/

// Export for use in script.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
