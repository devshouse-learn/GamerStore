// ============================================
// CONFIGURACIÓN Y PERSONALIZACIONES GAMERSTORE
// ============================================

// 📌 INFORMACIÓN SOBRE LA TIENDA
// ============================================
// Edita estos datos para personalizar tu tienda

const STORE_CONFIG = {
    name: "GamerStore",
    description: "La mejor tienda de productos gaming en línea",
    year_founded: 2015,

    // Información de contacto
    contact: {
        email: "contacto@gamerstore.com",
        phone: "+34 900 123 456",
        address: "Calle Gaming 123, Madrid, España"
    },

    // Redes sociales
    social: {
        facebook: "https://facebook.com/gamerstore",
        twitter: "https://twitter.com/gamerstore",
        instagram: "https://instagram.com/gamerstore"
    },

    // Políticas
    policies: {
        return_days: 30,
        shipping_cost: 5.99,
        free_shipping_over: 100,
        warranty_months: 12
    }
};

// 🎨 PERSONALIZACIÓN DE COLORES
// ============================================
// Cambia los valores en CSS :root para modificar los colores

const COLORS = {
    primary: "#ff6b35",      // Naranja primario
    secondary: "#004e89",    // Azul secundario
    accent: "#1ec8a1",       // Verde acento
    dark_bg: "#0a0e27",      // Fondo oscuro
    light_bg: "#1a1f3a",     // Fondo claro
    text_light: "#e0e0e0",   // Texto claro
    text_dark: "#333",       // Texto oscuro
    success: "#00d084",      // Verde éxito
    warning: "#ffa500",      // Amarillo advertencia
    error: "#ff4444"         // Rojo error
};

// 📦 EJEMPLO: AGREGAR UN NUEVO PRODUCTO
// ============================================

const NUEVO_PRODUCTO_EJEMPLO = {
    id: 201,
    category: "Monitores",           // Categoría existente
    name: "Monitor Pro Gaming 360Hz", // Nombre en inglés
    nameEs: "Monitor Pro Gaming 360Hz", // Nombre en español
    price: 899.99,                   // Precio en USD
    stock: 5,                        // Cantidad disponible
    image: "https://via.placeholder.com/300x300?text=Monitor+360Hz"
};

// 📝 EJEMPLO: AGREGAR UNA NUEVA CATEGORÍA
// ============================================

// 1. Agregar a la lista de categorías
const NEW_CATEGORIES = [
    "Sillas",
    "Mesas",
    // ... otras categorías
    "Virtual Reality"  // ← Nueva categoría
];

// 2. Agregar traducción
const NEW_CATEGORY_TRANSLATIONS = {
    // ... otras traducciones
    "Virtual Reality": "Virtual Reality"
};

// 💰 CONFIGURAR DESCUENTOS
// ============================================

const DISCOUNTS = {
    // Descuento por cantidad
    bulk_discounts: {
        "3_items": 0.05,        // 5% con 3 items
        "5_items": 0.10,        // 10% con 5 items
        "10_items": 0.15        // 15% con 10 items
    },

    // Cupones
    coupons: {
        "GAMING2024": 0.20,     // 20% de descuento
        "WELCOME10": 0.10,      // 10% de descuento
        "SUMMER25": 0.25        // 25% de descuento
    },

    // Envío gratis
    free_shipping_threshold: 100,

    // Descuento por región
    regional_discounts: {
        "Spain": 0.05,
        "Europe": 0.03
    }
};

// 📊 CONFIGURAR NOTIFICACIONES
// ============================================

const NOTIFICATIONS = {
    success: {
        backgroundColor: "var(--success)",
        duration: 3000,
        icon: "fas fa-check-circle"
    },

    error: {
        backgroundColor: "var(--error)",
        duration: 4000,
        icon: "fas fa-exclamation-circle"
    },

    info: {
        backgroundColor: "var(--accent)",
        duration: 3000,
        icon: "fas fa-info-circle"
    },

    warning: {
        backgroundColor: "var(--warning)",
        duration: 3500,
        icon: "fas fa-warning"
    }
};

// 🔐 CONFIGURAR VALIDACIÓN DE FORMULARIOS
// ============================================

const FORM_VALIDATION = {
    // Email
    email_regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    email_error: "Por favor ingresa un email válido",

    // Contraseña
    password_min_length: 8,
    password_requires: {
        uppercase: true,
        lowercase: true,
        numbers: true,
        special: false
    },
    password_error: "La contraseña debe tener al menos 8 caracteres",

    // Nombre
    name_min_length: 3,
    name_max_length: 50,
    name_error: "El nombre debe tener entre 3 y 50 caracteres"
};

// 🛍️ CONFIGURAR CARRITO
// ============================================

const CART_CONFIG = {
    // Límite de items
    max_items_per_product: 10,
    min_order: 0,
    max_order_value: 50000,

    // Envío
    shipping: {
        standard: { cost: 5.99, days: 3 },
        express: { cost: 12.99, days: 1 },
        overnight: { cost: 24.99, days: 0 }
    },

    // Impuestos
    tax_rate: 0.21,  // 21% IVA en España

    // Métodos de pago
    payment_methods: [
        "credit_card",
        "debit_card",
        "paypal",
        "bank_transfer",
        "crypto"
    ]
};

// 🌍 CONFIGURAR IDIOMAS
// ============================================

const LANGUAGE_CONFIG = {
    default: "es",
    supported: ["es", "en"],

    // Puedes agregar más idiomas
    available_translations: {
        "es": "Español",
        "en": "English",
        // "fr": "Français",
        // "de": "Deutsch",
        // "pt": "Português"
    }
};

// 📧 CONFIGURAR EMAIL
// ============================================

const EMAIL_CONFIG = {
    from: "noreply@gamerstore.com",
    support_email: "soporte@gamerstore.com",

    templates: {
        welcome: "Bienvenido a GamerStore",
        order_confirmation: "Confirmación de tu pedido",
        shipping_notification: "Tu pedido ha sido enviado",
        order_delivered: "Tu pedido ha sido entregado",
        support_response: "Respuesta del equipo de soporte"
    }
};

// 📱 CONFIGURAR RESPONSIVE
// ============================================

const BREAKPOINTS = {
    mobile: 480,
    tablet: 768,
    desktop: 1024,
    large_desktop: 1200
};

// ⚙️ CONFIGURAR PERFORMANCE
// ============================================

const PERFORMANCE = {
    // Cacheo
    cache_products: true,
    cache_duration: 3600000, // 1 hora

    // Lazy loading
    lazy_load_images: true,

    // Compresión
    compress_images: true,

    // Optimización
    minify_css: true,
    minify_js: true,

    // CDN
    use_cdn: true,
    cdn_url: "https://cdn.gamerstore.com"
};

// 🎮 CONFIGURAR GAMIFICACIÓN
// ============================================

const GAMIFICATION = {
    // Puntos de recompensa
    points_system: {
        enabled: true,
        points_per_dollar: 1,     // 1 punto por $1
        redeem_rate: 0.01         // 100 puntos = $1
    },

    // Niveles de cliente
    loyalty_levels: {
        bronze: { min_points: 0, discount: 0.02 },      // 2%
        silver: { min_points: 500, discount: 0.05 },    // 5%
        gold: { min_points: 1000, discount: 0.10 },     // 10%
        platinum: { min_points: 2000, discount: 0.15 }  // 15%
    },

    // Insignias
    badges: {
        first_purchase: "Tu primera compra",
        big_spender: "Gran comprador",
        newsletter: "Suscriptor",
        referrer: "Padrino"
    }
};

// 📊 CONFIGURAR ANALYTICS
// ============================================

const ANALYTICS = {
    enabled: true,

    // Google Analytics
    google_analytics: {
        id: "UA-XXXXXXXXX-X",
        enabled: false  // Cambia a true y agrega tu ID
    },

    // Eventos a rastrear
    events: [
        "product_view",
        "add_to_cart",
        "remove_from_cart",
        "checkout",
        "purchase",
        "login",
        "register"
    ],

    // Rastreo de conversión
    conversion_tracking: true
};

// 🔔 CONFIGURAR SUSCRIPCIÓN
// ============================================

const SUBSCRIPTION = {
    newsletter: {
        enabled: true,
        frequency: "weekly",  // daily, weekly, monthly
        template: "marketing"
    },

    notifications: {
        email: true,
        sms: false,
        push: true
    }
};

// 🌐 CONFIGURAR SEO
// ============================================

const SEO_CONFIG = {
    site_title: "GamerStore - Tienda Gaming Online",
    site_description: "La mejor tienda de productos gaming con más de 200 artículos",
    site_keywords: "gaming, tienda, productos, PC, consolas",
    site_author: "GamerStore Team",
    site_url: "https://gamerstore.com",

    og_tags: {
        image: "https://gamerstore.com/og-image.jpg",
        type: "website",
        locale: "es_ES"
    }
};

// 🎯 CONFIGURAR A/B TESTING
// ============================================

const AB_TESTING = {
    enabled: false,

    tests: {
        button_color: {
            variant_a: "#ff6b35",
            variant_b: "#ff5722"
        },

        cta_text: {
            variant_a: "Comprar Ahora",
            variant_b: "Agregar al Carrito"
        },

        price_display: {
            variant_a: "$299.99",
            variant_b: "$300"
        }
    }
};

// 💡 CONFIGURACIÓN AVANZADA
// ============================================

const ADVANCED_CONFIG = {
    // API
    api_endpoint: "https://api.gamerstore.com/v1",
    api_timeout: 5000,

    // Base de datos
    database: {
        type: "mongodb",  // o "mysql", "postgresql"
        host: "localhost",
        port: 27017
    },

    // Autenticación
    auth: {
        jwt_secret: "tu-clave-secreta",
        token_expiry: 86400,  // 24 horas
        refresh_token_expiry: 604800  // 7 días
    },

    // Seguridad
    security: {
        cors_enabled: true,
        https_required: true,
        rate_limiting: true,
        max_requests_per_minute: 60,
        csrf_protection: true
    },

    // Rate limiting
    rate_limit: {
        login_attempts: 5,
        login_window: 900000,  // 15 minutos
        api_requests: 100
    }
};

// 🚀 CÓMO USAR ESTAS CONFIGURACIONES
// ============================================

/*
1. COLORES:
   - Busca :root en assets/css/styles.css
   - Cambia los valores de --primary-color, etc.

2. PRODUCTOS:
   - Edita assets/js/products-data.js
   - Agrega/elimina productos del array

3. CATEGORÍAS:
   - Modifica el array 'categories' en products-data.js
   - Agrega traducciones en 'categoryTranslations'

4. DESCUENTOS:
   - Integra lógica en assets/js/app.js
   - Función: calculateDiscount()

5. NOTIFICACIONES:
   - Ya implementadas en app.js
   - Usa: showNotification(message, type)

6. IDIOMAS:
   - Agrega nuevos en 'LANGUAGE_CONFIG'
   - Traduce todos los textos en HTML

7. EMAIL & BACKEND:
   - Requiere un servidor
   - Integra con NodeJS, Python, etc.

8. ANALYTICS:
   - Registra en Google Analytics
   - Agrega el tracking ID

9. SEO:
   - Agrega meta tags en index.html <head>
   - Usa los valores de SEO_CONFIG

10. A/B TESTING:
    - Crea variantes en AB_TESTING
    - Implementa lógica de mostrar aleatoriamente
*/

// 📝 EJEMPLO: USAR CONFIGURACIÓN EN CÓDIGO
// ============================================

// Obtener moneda del carrito
// const currency = "$";
// const tax = CART_CONFIG.tax_rate * 100;
// console.log(`Impuesto: ${tax}%`);

// Validar email
// function validateEmail(email) {
//     return FORM_VALIDATION.email_regex.test(email);
// }

// Calcular envío gratis
// function hasFreShipping(total) {
//     return total >= CART_CONFIG.shipping.standard.cost;
// }

// ============================================
// FIN DE CONFIGURACIONES
// ============================================

// NOTA: Guarda esta información en un archivo
// separado para no perderla. Úsala como
// referencia para personalizar tu tienda.
