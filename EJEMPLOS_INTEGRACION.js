/**
 * EJEMPLOS DE INTEGRACIÓN - GamerStore
 * 
 * Este archivo contiene ejemplos de cómo integrar
 * servicios externos a tu tienda GamerStore
 */

// ============================================
// 1. INTEGRACIÓN CON BASE DE DATOS
// ============================================

/**
 * EJEMPLO: Guardar producto en base de datos
 */
async function guardarProducto(producto) {
    try {
        const response = await fetch('https://tu-api.com/productos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer tu-token'
            },
            body: JSON.stringify(producto)
        });

        if (!response.ok) {
            throw new Error('Error al guardar producto');
        }

        const data = await response.json();
        console.log('Producto guardado:', data);
        return data;
    } catch (error) {
        console.error('Error:', error);
    }
}

/**
 * EJEMPLO: Obtener productos desde base de datos
 */
async function cargarProductosDesdeAPI() {
    try {
        const response = await fetch('https://tu-api.com/productos', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('Error al cargar productos');
        }

        const productos = await response.json();
        console.log('Productos cargados:', productos);
        return productos;
    } catch (error) {
        console.error('Error:', error);
    }
}

// ============================================
// 2. INTEGRACIÓN CON PASARELA DE PAGOS
// ============================================

/**
 * EJEMPLO: Integración con Stripe
 */
async function procesarPagoStripe(monto, token) {
    try {
        const response = await fetch('https://tu-servidor.com/pagar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                monto: monto * 100, // Stripe usa centavos
                token: token,
                moneda: 'usd',
                descripcion: 'Compra en GamerStore'
            })
        });

        const resultado = await response.json();

        if (resultado.exito) {
            mostrarNotificacion('Pago procesado correctamente');
            return resultado;
        } else {
            mostrarNotificacion('Error en el pago: ' + resultado.error, 'error');
            return null;
        }
    } catch (error) {
        console.error('Error:', error);
        mostrarNotificacion('Error procesando pago', 'error');
    }
}

/**
 * EJEMPLO: Integración con PayPal
 */
async function procesarPagoPayPal(monto) {
    try {
        // Crear orden en PayPal
        const response = await fetch('https://api.paypal.com/v2/checkout/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer tu-token-paypal'
            },
            body: JSON.stringify({
                intent: 'CAPTURE',
                purchase_units: [{
                    amount: {
                        currency_code: 'USD',
                        value: monto.toString()
                    }
                }],
                payer: {
                    name: {
                        given_name: 'Nombre',
                        surname: 'Apellido'
                    },
                    email_address: 'cliente@ejemplo.com'
                }
            })
        });

        const orden = await response.json();
        return orden;
    } catch (error) {
        console.error('Error PayPal:', error);
    }
}

// ============================================
// 3. INTEGRACIÓN CON EMAIL
// ============================================

/**
 * EJEMPLO: Enviar email de confirmación
 */
async function enviarEmailConfirmacion(email, orden) {
    try {
        const response = await fetch('https://tu-api.com/enviar-email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                para: email,
                asunto: 'Confirmación de tu pedido #' + orden.id,
                template: 'confirmacion_pedido',
                datos: {
                    numero_pedido: orden.id,
                    total: orden.total,
                    items: orden.items,
                    fecha: new Date().toLocaleDateString('es-ES')
                }
            })
        });

        if (!response.ok) {
            throw new Error('Error al enviar email');
        }

        console.log('Email enviado');
        return true;
    } catch (error) {
        console.error('Error:', error);
    }
}

/**
 * EJEMPLO: Enviar email de bienvenida
 */
async function enviarEmailBienvenida(email, nombre) {
    try {
        const response = await fetch('https://tu-api.com/enviar-email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                para: email,
                asunto: '¡Bienvenido a GamerStore!',
                template: 'bienvenida',
                datos: {
                    nombre: nombre
                }
            })
        });

        return await response.json();
    } catch (error) {
        console.error('Error:', error);
    }
}

// ============================================
// 4. INTEGRACIÓN CON AUTENTICACIÓN
// ============================================

/**
 * EJEMPLO: Autenticación JWT
 */
async function login(email, password) {
    try {
        const response = await fetch('https://tu-api.com/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (data.token) {
            // Guardar token
            localStorage.setItem('auth_token', data.token);
            localStorage.setItem('usuario', JSON.stringify(data.usuario));

            // Actualizar estado
            state.currentUser = data.usuario;
            updateAuthUI();

            return true;
        } else {
            mostrarNotificacion('Credenciales inválidas', 'error');
            return false;
        }
    } catch (error) {
        console.error('Error:', error);
        mostrarNotificacion('Error en autenticación', 'error');
    }
}

/**
 * EJEMPLO: Registro con verificación de email
 */
async function registro(nombre, email, password) {
    try {
        const response = await fetch('https://tu-api.com/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nombre: nombre,
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (data.exito) {
            mostrarNotificacion('Revisa tu email para confirmar tu cuenta');
            return true;
        } else {
            mostrarNotificacion(data.error, 'error');
            return false;
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

/**
 * EJEMPLO: OAuth con Google
 */
async function loginGoogle(tokenGoogle) {
    try {
        const response = await fetch('https://tu-api.com/auth/google', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                token: tokenGoogle
            })
        });

        const data = await response.json();

        if (data.token) {
            localStorage.setItem('auth_token', data.token);
            state.currentUser = data.usuario;
            updateAuthUI();
            return true;
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

// ============================================
// 5. INTEGRACIÓN CON ANÁLISIS
// ============================================

/**
 * EJEMPLO: Google Analytics
 */
function setupGoogleAnalytics() {
    // Agregar script de GA en el HTML <head>
    const script = document.createElement('script');
    script.src = 'https://www.googletagmanager.com/gtag/js?id=GA_ID';
    script.async = true;
    document.head.appendChild(script);

    // Inicializar GA
    window.dataLayer = window.dataLayer || [];
    function gtag() {
        dataLayer.push(arguments);
    }
    gtag('js', new Date());
    gtag('config', 'GA_ID');
}

/**
 * EJEMPLO: Rastrear evento
 */
function rastrearEvento(categoria, accion, label) {
    if (window.gtag) {
        gtag('event', accion, {
            'event_category': categoria,
            'event_label': label
        });
    }
}

/**
 * EJEMPLO: Rastrear compra
 */
function rastrearCompra(orden) {
    if (window.gtag) {
        gtag('event', 'purchase', {
            'transaction_id': orden.id,
            'value': orden.total,
            'currency': 'USD',
            'items': orden.items.map(item => ({
                'item_id': item.id,
                'item_name': item.name,
                'price': item.price,
                'quantity': item.quantity
            }))
        });
    }
}

// ============================================
// 6. INTEGRACIÓN CON ENVÍOS
// ============================================

/**
 * EJEMPLO: Calcular envío con DHL
 */
async function calcularEnvioDHL(peso, codigoPostal) {
    try {
        const response = await fetch('https://api.dhl.com/envios', {
            method: 'POST',
            headers: {
                'Authorization': 'Bearer tu-api-key-dhl'
            },
            body: JSON.stringify({
                peso: peso,
                destino: codigoPostal
            })
        });

        const datos = await response.json();
        return datos;
    } catch (error) {
        console.error('Error:', error);
    }
}

/**
 * EJEMPLO: Crear etiqueta de envío
 */
async function crearEtiquetaEnvio(orden) {
    try {
        const response = await fetch('https://api.correos.com/etiquetas', {
            method: 'POST',
            headers: {
                'Authorization': 'Bearer tu-token'
            },
            body: JSON.stringify({
                numero_pedido: orden.id,
                destino: orden.direccion,
                peso: orden.peso,
                contenido: orden.descripcion
            })
        });

        const etiqueta = await response.json();
        return etiqueta;
    } catch (error) {
        console.error('Error:', error);
    }
}

// ============================================
// 7. INTEGRACIÓN CON REDES SOCIALES
// ============================================

/**
 * EJEMPLO: Compartir en Facebook
 */
function compartirEnFacebook(url, titulo) {
    const enlace = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
    window.open(enlace, 'facebook-share-dialog', 'width=800,height=600');
}

/**
 * EJEMPLO: Compartir en Twitter
 */
function compartirEnTwitter(texto, url) {
    const enlace = `https://twitter.com/intent/tweet?text=${encodeURIComponent(texto)}&url=${encodeURIComponent(url)}`;
    window.open(enlace, 'twitter-share', 'width=800,height=600');
}

/**
 * EJEMPLO: Compartir en WhatsApp
 */
function compartirEnWhatsApp(texto) {
    const enlace = `https://wa.me/?text=${encodeURIComponent(texto)}`;
    window.open(enlace);
}

// ============================================
// 8. INTEGRACIÓN CON NOTIFICACIONES
// ============================================

/**
 * EJEMPLO: Notificaciones Push
 */
function solicitarPermisoPush() {
    if ('Notification' in window) {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                console.log('Permisos de notificación otorgados');
            }
        });
    }
}

/**
 * EJEMPLO: Enviar notificación
 */
function enviarNotificacion(titulo, opciones) {
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(titulo, opciones);
    }
}

// ============================================
// 9. INTEGRACIÓN CON BÚSQUEDA
// ============================================

/**
 * EJEMPLO: Búsqueda Elastica
 */
async function buscarEnElasticsearch(query) {
    try {
        const response = await fetch('https://tu-elasticsearch.com/productos/_search', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                query: {
                    multi_match: {
                        query: query,
                        fields: ['nombre', 'descripcion', 'categoria']
                    }
                }
            })
        });

        const resultados = await response.json();
        return resultados.hits.hits;
    } catch (error) {
        console.error('Error:', error);
    }
}

// ============================================
// 10. INTEGRACIÓN CON CDN
// ============================================

/**
 * EJEMPLO: Servir imágenes desde CDN
 */
function obtenerURLImagen(nombreArchivo, tamano = 'medium') {
    const CDN_URL = 'https://cdn.gamerstore.com';
    const tamanos = {
        small: '200x200',
        medium: '300x300',
        large: '500x500'
    };

    return `${CDN_URL}/imagenes/${tamanos[tamano]}/${nombreArchivo}`;
}

/**
 * EJEMPLO: Subir archivo a CDN
 */
async function subirImagenCDN(archivo) {
    const formData = new FormData();
    formData.append('archivo', archivo);

    try {
        const response = await fetch('https://tu-api.com/upload', {
            method: 'POST',
            body: formData,
            headers: {
                'Authorization': 'Bearer tu-token'
            }
        });

        const resultado = await response.json();
        return resultado.url;
    } catch (error) {
        console.error('Error:', error);
    }
}

// ============================================
// CÓMO USAR ESTOS EJEMPLOS
// ============================================

/*
1. AUTENTICACIÓN:
   - Reemplaza URLs con tus endpoints
   - Agrega tokens de autenticación
   - Personaliza campos según tu API

2. PAGOS:
   - Obtén credenciales de Stripe/PayPal
   - Implementa verificación de seguridad
   - Agrega manejo de errores

3. EMAIL:
   - Usa Sendgrid, Mailgun, o similar
   - Crea templates personalizados
   - Configura SMTP

4. ANÁLISIS:
   - Obtén ID de Google Analytics
   - Rastrea eventos importantes
   - Configura metas de conversión

5. ENVÍOS:
   - Integra API de correo/paquetería
   - Calcula costos automáticos
   - Genera etiquetas de envío

6. REDES SOCIALES:
   - Agrega botones de compartir
   - Integra login social
   - Rastrear social metrics

7. NOTIFICACIONES:
   - Solicita permisos al usuario
   - Envía notificaciones relevantes
   - Gestiona preferencias

8. BÚSQUEDA:
   - Implementa índices
   - Optimiza queries
   - Agrega facetas

9. CDN:
   - Carga imágenes rápidamente
   - Optimiza para móvil
   - Cachea globalmente

10. SEGURIDAD:
    - Valida en servidor
    - Usa HTTPS
    - Protege APIs
    - Implementa CORS
*/

// ============================================
// FUNCIÓN AUXILIAR: Realizar Fetch Seguro
// ============================================

/**
 * Wrapper para hacer fetches con manejo de errores
 */
async function fetchSeguro(url, opciones = {}) {
    const configuracion = {
        timeout: 5000,
        ...opciones
    };

    const timeout = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Timeout')), configuracion.timeout)
    );

    try {
        const response = await Promise.race([
            fetch(url, opciones),
            timeout
        ]);

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error en fetch:', error);
        throw error;
    }
}

// ============================================
// NOTAS IMPORTANTES
// ============================================

/*
⚠️ SEGURIDAD:
- Nunca expongas tokens en el cliente
- Usa variables de entorno en servidor
- Valida datos en ambos lados
- Usa HTTPS en producción

⚠️ PERFORMANCE:
- Cachea respuestas cuando sea posible
- Usa compresión gzip
- Minifica código
- Optimiza imágenes

⚠️ ERRORES:
- Implementa reintentos
- Log de errores
- Mensajes amigables
- Fallback graceful

⚠️ TESTEO:
- Prueba con datos reales
- Simula errores de red
- Prueba casos extremos
- Tests unitarios e integración
*/
