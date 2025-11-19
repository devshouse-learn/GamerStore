# 🚀 Guía Rápida de GamerStore

## ⚡ Inicio Rápido

### 1. Abrir la Tienda

Simplemente abre `index.html` en tu navegador favorito. ¡No necesita instalación!

```
GamerStore/
└── index.html  ← Abre esto en el navegador
```

## 🎮 Funcionalidades Principales

### 📦 Productos (200 disponibles)

- Todos los componentes para gaming
- Imágenes de placeholder (personalízalas)
- Precios reales y stock disponible
- Categorías organizadas

### 🔍 Filtros

```
1. Categoría - Filtra por tipo de producto
2. Precio - Rango máximo ajustable
3. Disponibilidad - Mostrar stock disponible
4. Búsqueda - Busca por nombre
```

### 🛒 Carrito

- Agregar/eliminar productos
- Ajustar cantidades
- Ver total automático
- Validación de stock

### 👤 Autenticación

```
Opción 1: Iniciar Sesión
  └─ Email + Contraseña

Opción 2: Registrarse
  └─ Nuevo usuario

Opción 3: Continuar como Invitado
  └─ Sin crear cuenta
```

### 🌐 Idiomas

- **ES** - Español (por defecto)
- **EN** - Inglés

Todo se traduce automáticamente:

- Textos
- Botones
- Placeholders
- Categorías

### ℹ️ Información de la Empresa

Sección "Acerca De" con:

- Sobre la empresa
- Ventajas competitivas
- Estadísticas
- Redes sociales

## 🎨 Personalización

### Cambiar Precios

Edita `assets/js/products-data.js`:

```javascript
{ id: 1, category: "Monitores", price: 299.99, ... }
                                 ^^^^^^^^
                          Cambia aquí el precio
```

### Cambiar Stock

```javascript
{ id: 1, category: "Monitores", stock: 15, ... }
                                          ^^
                                Cambia el stock
```

### Cambiar Colores

Edita `assets/css/styles.css`:

```css
:root {
  --primary-color: #ff6b35; /* Naranja */
  --secondary-color: #004e89; /* Azul */
  --accent-color: #1ec8a1; /* Verde */
}
```

### Cambiar Imágenes

Reemplaza la URL en `products-data.js`:

```javascript
image: "https://tu-imagen.jpg"  ← Cambia aquí
```

## 📱 Compatibilidad

✅ Desktop
✅ Tablet  
✅ Mobile
✅ Todos los navegadores modernos

## 💾 Datos Guardados

La tienda guarda automáticamente:

- Idioma preferido
- Carrito de compras
- Usuario logueado

**Ubicación**: LocalStorage del navegador

## 🔧 Estructura de Archivos

```
GamerStore/
├── index.html              ← Página principal
├── README.md              ← Documentación completa
├── GUIA_RAPIDA.md         ← Esta guía
└── assets/
    ├── css/
    │   └── styles.css     ← Estilos (responsive)
    ├── js/
    │   ├── app.js         ← Lógica principal
    │   └── products-data.js ← 200 productos
    └── images/           ← (opcional) Imágenes propias
```

## 🎯 Pasos para Usar

### 1️⃣ Primer Acceso

```
1. Abre index.html
2. Ves la página de inicio
3. Haz clic en "Ver Productos"
```

### 2️⃣ Buscar Productos

```
1. Usa los filtros a la izquierda
2. Busca por nombre
3. Filtra por categoría o precio
4. Haz clic en el producto
```

### 3️⃣ Agregar al Carrito

```
1. Haz clic en "Agregar"
2. Se guarda automáticamente
3. Ver carrito en la navbar
```

### 4️⃣ Autenticarse

```
1. Haz clic en "Iniciar Sesión"
2. Elige tu opción (Login/Registro/Invitado)
3. Completa el formulario
4. ¡Listo! Aparece tu nombre
```

### 5️⃣ Ver Carrito

```
1. Haz clic en el icono del carrito
2. Ve todos tus productos
3. Ajusta cantidades
4. Ve el total
```

### 6️⃣ Cambiar Idioma

```
1. Haz clic en "ES" o "EN" (navbar)
2. La página se traduce al instante
```

## 📊 Estadísticas de Productos

| Categoría       | Cantidad | Precios     |
| --------------- | -------- | ----------- |
| Monitores       | 8        | $279 - $799 |
| Teclados        | 8        | $59 - $199  |
| Ratones         | 8        | $59 - $119  |
| Auriculares     | 8        | $89 - $249  |
| Alfombrillas    | 8        | $29 - $79   |
| Sillas          | 8        | $279 - $499 |
| Mesas           | 8        | $199 - $599 |
| Y muchas más... | 136+     | Variados    |

**Total: 200+ productos**

## ⚙️ Funciones Técnicas

### JavaScript Vanilla

- Sin jQuery
- Sin Framework
- Compatible con navegadores antiguos

### CSS Responsive

- Mobile First
- Grid layout
- Flexbox

### LocalStorage

- Carrito persistente
- Usuario guardado
- Idioma recordado

## 🎨 Temas y Estilos

### Colores Gaming

- **Primario**: Naranja vibrante (#ff6b35)
- **Secundario**: Azul profundo (#004e89)
- **Acento**: Verde neón (#1ec8a1)

### Animaciones

- Fade in/out
- Slide
- Hover effects
- Transiciones suaves

## 🚨 Notas Importantes

1. **Imágenes**: Usa placeholders

   - Reemplaza con URLs reales
   - O usa imágenes locales

2. **Checkout**: Botón simbólico

   - No hay procesamiento de pago real
   - Integra Stripe, PayPal, etc.

3. **Base de Datos**: No incluida

   - Usa la tienda como fronted
   - Conecta con backend si necesitas

4. **HTTPS**: No requerido localmente
   - Pero recomendado en producción

## 🎓 Para Desarrolladores

### Agregar Producto

```javascript
{
  id: 201,
  category: "Monitores",
  name: "Nuevo Monitor",
  nameEs: "Nuevo Monitor",
  price: 349.99,
  stock: 10,
  image: "https://..."
}
```

### Agregar Categoría

```javascript
categories.push("Nueva Categoría");
categoryTranslations["Nueva Categoría"] = "New Category";
```

### Personalizar Modal

Edita la estructura HTML en `index.html` y los estilos en `styles.css`.

## 🐛 Troubleshooting

**El carrito no se guarda**
→ Verifica que LocalStorage esté habilitado

**Las imágenes no cargan**
→ Reemplaza con URLs válidas

**Idioma no cambia**
→ Recarga la página después de seleccionar

**Está lento**
→ Optimiza las imágenes

## 📞 Ayuda

Para preguntas sobre:

- **Funcionalidades**: Lee README.md
- **Personalización**: Edita assets/
- **Estructura**: Revisa index.html
- **Estilos**: Revisa assets/css/styles.css

## ✨ Que Disfrutes

¡Tu tienda gaming está lista para usar!

Personaliza, comparte y ¡diviértete! 🎮

---

**GamerStore** - Hecha con ❤️ para gamers
