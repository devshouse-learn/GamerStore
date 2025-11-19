#!/bin/bash

# GamerStore - Script de Prueba Rápida

#

# Este script crea un servidor local simple para probar la tienda

# Ideal para desarrollo y pruebas

# ============================================

# OPCIÓN 1: Python (Recomendado - Lo más simple)

# ============================================

# Si tienes Python 3 instalado:

echo "🎮 Iniciando GamerStore con Python..."
cd /ruta/a/GamerStore
python -m http.server 8000

# Luego abre: http://localhost:8000

# Presiona Ctrl+C para detener

# ============================================

# OPCIÓN 2: Node.js http-server

# ============================================

# Si tienes Node.js instalado:

npm install -g http-server

# En la carpeta GamerStore:

http-server -p 8000 -o index.html

# Abrirá automáticamente en http://localhost:8000

# ============================================

# OPCIÓN 3: PHP (Si tienes PHP instalado)

# ============================================

cd /ruta/a/GamerStore
php -S localhost:8000

# Luego abre: http://localhost:8000

# Presiona Ctrl+C para detener

# ============================================

# OPCIÓN 4: Abrir directamente (Sin servidor)

# ============================================

# Simplemente haz doble clic en index.html

# O abre en el navegador:

# file:///C:/Users/IBACREA/Documents/devshouse/GamerStore/index.html

# Nota: Algunos features pueden no funcionar perfectamente

# sin un servidor local debido a restricciones CORS

# ============================================

# LISTA DE PRUEBAS RECOMENDADAS

# ============================================

: '
📋 PRUEBAS FUNCIONALES

1. PRODUCTOS Y FILTROS
   ✓ Abre la tienda
   ✓ Verifica que se cargan 200 productos
   ✓ Filtra por categoría
   ✓ Filtra por rango de precio
   ✓ Busca productos por nombre
   ✓ Filtra por disponibilidad
   ✓ Haz clic "Limpiar Filtros"

2. CARRITO
   ✓ Agrega un producto al carrito
   ✓ Verifica el contador en navbar
   ✓ Abre el carrito
   ✓ Aumenta cantidad
   ✓ Disminuye cantidad
   ✓ Elimina producto
   ✓ Cierra carrito

3. AUTENTICACIÓN
   ✓ Haz clic en "Iniciar Sesión"
   ✓ Prueba Login (email/pass)
   ✓ Prueba Registro (datos nuevos)
   ✓ Prueba Invitado
   ✓ Verifica que aparece tu nombre/estado

4. IDIOMAS
   ✓ Haz clic en "ES" (español por defecto)
   ✓ Verifica que todo está en español
   ✓ Haz clic en "EN" (inglés)
   ✓ Verifica que todo está en inglés
   ✓ Recarga la página
   ✓ Verifica que el idioma se mantiene

5. RESPONSIVIDAD
   ✓ Abre DevTools (F12)
   ✓ Abre "Modo Responsive"
   ✓ Prueba ancho 480px (mobile)
   ✓ Prueba ancho 768px (tablet)
   ✓ Prueba ancho 1200px (desktop)
   ✓ Verifica que todo se ve bien

6. INFORMACIÓN EMPRESARIAL
   ✓ Scroll hacia abajo
   ✓ Lee sección "Acerca De"
   ✓ Verifica estadísticas
   ✓ Haz clic en links sociales
   ✓ Lee footer

7. PERSISTENCIA
   ✓ Agrega productos al carrito
   ✓ Recarga la página (F5)
   ✓ Verifica que carrito se mantiene
   ✓ Inicia sesión
   ✓ Recarga
   ✓ Verifica que usuario se mantiene

8. NAVEGACIÓN
   ✓ Haz clic en "Inicio"
   ✓ Haz clic en "Productos"
   ✓ Haz clic en "Acerca De"
   ✓ Verifica smooth scroll
   ✓ Verifica que navbar es sticky

9. MODALES
   ✓ Abre modal de carrito
   ✓ Cierra con X
   ✓ Abre modal de autenticación
   ✓ Cierra con X
   ✓ Haz clic fuera del modal (debe cerrar)

10. NOTIFICACIONES
    ✓ Agrega producto (debe aparecer notificación)
    ✓ Cambia cantidad (debe haber notificación)
    ✓ Desplázate arriba derecha
    ✓ Verifica que desaparece sola
    '

# ============================================

# PRUEBAS EN DIFERENTES NAVEGADORES

# ============================================

: '
🌐 NAVEGADORES A PROBAR

- Chrome/Chromium (Recomendado)
- Firefox
- Safari
- Edge
- Opera
- Mobile Safari (iPhone)
- Chrome Mobile (Android)
  '

# ============================================

# HERRAMIENTAS ÚTILES PARA PRUEBAS

# ============================================

: '
🛠️ DevTools Recomendados

1. Chrome DevTools

   - F12 para abrir
   - Tab "Elements" para HTML
   - Tab "Console" para errores
   - Tab "Network" para requests
   - Tab "Application" para LocalStorage

2. Validadores en línea

   - validator.w3.org (HTML)
   - jigsaw.w3.org (CSS)
   - jshint.com (JavaScript)

3. Lighthouse

   - DevTools -> Lighthouse
   - Corre auditoría de performance
   - Sugiere mejoras

4. WebPageTest
   - webpagetest.org
   - Prueba desde múltiples ubicaciones
   - Analiza performance
     '

# ============================================

# CASOS DE USO A PROBAR

# ============================================

: '
🎯 ESCENARIOS DE USUARIO

Escenario 1: Comprador Casual

1. Abre la tienda
2. Busca "Monitor"
3. Filtra por precio < $400
4. Agrega el más barato
5. Continúa como invitado
6. Ve el carrito

Escenario 2: Comprador Registrado

1. Abre la tienda
2. Se registra con email
3. Busca "RTX 4090"
4. Agrega al carrito
5. Ve "Proceder al Pago"
6. Recarga página
7. Verifica que todo se mantiene

Escenario 3: Usuario en Móvil

1. Abre en smartphone
2. Navega por menú
3. Busca productos
4. Agrega al carrito
5. Cambia idioma
6. Lee "Acerca De"

Escenario 4: Multiidioma

1. Busca "Monitor" en ES
2. Cambia a EN
3. Busca "Monitor"
4. Ve traducción "Monitors"
5. Filtra categorías
6. Ve categorías en inglés
   '

# ============================================

# CHECKLIST DE VERIFICACIÓN FINAL

# ============================================

: '
✅ CHECKLIST FINAL

FUNCIONALIDAD
[ ] Todos los 200 productos cargan
[ ] Filtros funcionan correctamente
[ ] Búsqueda encuentra productos
[ ] Carrito agrega/elimina items
[ ] Autenticación funciona
[ ] Idiomas cambian todo el texto

DISEÑO
[ ] Colores son correctos (naranja, azul, verde)
[ ] Layout es centrado y organizado
[ ] Responsive en mobile/tablet/desktop
[ ] Imágenes se cargan (placeholders)
[ ] Animaciones son suaves

PERFORMANCE
[ ] Página carga rápido (< 2 segundos)
[ ] No hay errores en consola
[ ] Smooth scroll funciona
[ ] Sin lag en animaciones
[ ] LocalStorage funciona

SEGURIDAD
[ ] No hay datos sensibles expuestos
[ ] Formularios validan inputs
[ ] Stock no va negativo
[ ] Contraseñas no se muestran

DATOS
[ ] 200 productos presentes
[ ] Precios correctos
[ ] Stock correcto
[ ] Categorías correctas
[ ] Imágenes presentes

USUARIO
[ ] Interfaz es intuitiva
[ ] Botones están claros
[ ] Mensajes son comprensibles
[ ] Navbar es accesible
[ ] Footer tiene links
'

# ============================================

# DEBUGGING TIPS

# ============================================

: '
🐛 SI ALGO NO FUNCIONA

1. Consola Vacía

   - Abre DevTools (F12)
   - Ve a "Console"
   - Busca mensajes de error
   - Copia el error en Google

2. Carrito No Se Guarda

   - Verifica que LocalStorage está habilitado
   - DevTools -> Application -> LocalStorage
   - Debe haber entradas de "gamerstore\_"

3. Imágenes No Cargan

   - Son placeholders de internet
   - Requieren conexión
   - Reemplaza URLs con imágenes locales

4. Estilos No Aplican

   - Verifica ruta en HTML: assets/css/styles.css
   - Debe estar en carpeta correcta
   - Verifica que no hay typos

5. JavaScript No Funciona

   - Verifica ruta en HTML: assets/js/
   - Debe cargar products-data.js primero
   - Luego app.js
   - Mira Console para errores

6. Búsqueda No Funciona

   - Verifica que productos tienen nameEs
   - Verifica input tiene id="searchInput"
   - Mira si hay errores en consola

7. Filtros Lentos
   - Con 200 productos es normal
   - Si muy lento, revisa navegador
   - Prueba en navegador diferente
     '

# ============================================

# NEXT STEPS

# ============================================

: '
🚀 PRÓXIMOS PASOS

1. PERSONALIZACIÓN

   - Cambia colores primarios
   - Agrega tu logo
   - Personaliza textos
   - Reemplaza imágenes

2. INTEGRACIÓN

   - Conecta con backend
   - Agrega base de datos
   - Implementa pagos
   - Configura emails

3. DESPLIEGUE

   - Sube a servidor
   - Configura dominio
   - Instala SSL/HTTPS
   - Optimiza SEO

4. MONETIZACIÓN

   - Pasarela de pagos
   - Sistema de afiliados
   - Descuentos/Cupones
   - Programa de puntos

5. MARKETING
   - Google Analytics
   - SEO optimization
   - Redes sociales
   - Email marketing
     '

# ============================================

# CONTACTO Y SOPORTE

# ============================================

: '
📞 AYUDA

Documentación:

- README.md - Guía completa
- GUIA_RAPIDA.md - Quick start
- INDICE_COMPLETO.md - Índice detallado

Ejemplos:

- CONFIGURACIONES.js - Cómo configurar
- EJEMPLOS_INTEGRACION.js - APIs externas

Archivos Clave:

- index.html - Estructura
- styles.css - Estilos
- app.js - Lógica
- products-data.js - Datos
  '

echo "✅ GamerStore está listo para probar!"
echo "📖 Lee los archivos .md para más información"
echo "🚀 ¡Diviértete con tu tienda gaming!"
