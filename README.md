# 🎮 GamerStore - Tienda Gaming Online

Una tienda gaming completa y moderna con **200 productos**, soporte para **español e inglés**, autenticación de usuarios y modo invitado.

## 🚀 Características

### ✅ Productos

- **200+ productos gamer** con categorías como:
  - Monitores Gaming
  - Teclados Mecánicos
  - Ratones Gaming
  - Auriculares
  - Componentes PC (GPUs, CPUs, RAM, SSD)
  - Sillas Gaming
  - Consolas
  - Y mucho más

### ✅ Sistema de Filtros

- Filtro por categoría
- Filtro por precio (rango dinámico)
- Filtro por disponibilidad (Disponible/Limitado)
- Búsqueda en tiempo real
- Limpiar filtros

### ✅ Carrito de Compras

- Agregar/eliminar productos
- Ajustar cantidades
- Mostrar stock disponible
- Total automático
- Validación de stock

### ✅ Autenticación

- **Iniciar Sesión**: Login con email y contraseña
- **Registrarse**: Crear nueva cuenta
- **Modo Invitado**: Navegar sin crear cuenta
- Interfaz intuitiva con pestañas

### ✅ Idiomas

- **Español (ES)** - Idioma por defecto
- **Inglés (EN)** - Totalmente traducido
- Selector de idiomas en la navbar

### ✅ Información de la Empresa

- Sección "Acerca de" con:
  - Misión y visión
  - Ventajas competitivas
  - Estadísticas de la empresa
  - Información de contacto

### ✅ Diseño Responsive

- ✓ Desktop (1200px+)
- ✓ Tablet (768px - 1199px)
- ✓ Mobile (< 768px)
- Interfaz optimizada para todos los dispositivos

### ✅ Componentes Incluidos

- Navbar sticky con carrito y autenticación
- Hero section inspirador
- Grid de productos dinámico
- Modales para carrito y autenticación
- Footer con categorías e información
- Sistema de notificaciones

## 📁 Estructura de Carpetas

```
GamerStore/
├── index.html
├── assets/
│   ├── css/
│   │   └── styles.css (Estilos responsive)
│   ├── js/
│   │   ├── app.js (Lógica principal)
│   │   └── products-data.js (200 productos)
│   └── images/
└── README.md
```

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Diseño responsive y animaciones
- **JavaScript Vanilla** - Sin dependencias externas
- **Font Awesome** - Iconos
- **LocalStorage** - Almacenamiento de datos

## 🎨 Paleta de Colores

- **Primario**: #ff6b35 (Naranja Gaming)
- **Secundario**: #004e89 (Azul Oscuro)
- **Acento**: #1ec8a1 (Verde Gaming)
- **Fondo**: #0a0e27 (Negro Profundo)

## 📋 Contenido de los 200 Productos

### Categorías (26 categorías):

1. **Monitores** (8) - 144Hz a 4K
2. **Teclados** (8) - Mecánicos y inalámbricos
3. **Ratones** (8) - Gaming profesional
4. **Auriculares** (8) - 7.1 Surround y inalámbricos
5. **Alfombrillas** (8) - Diferentes tamaños
6. **Sillas** (8) - Gaming ergonómicas
7. **Mesas** (8) - Gaming ajustables
8. **Cascos PC** (8) - Torres gaming
9. **Tarjetas Gráficas** (8) - RTX y RX
10. **Procesadores** (8) - Intel y AMD
11. **Memoria RAM** (8) - DDR4 y DDR5
12. **SSD** (8) - NVMe Gen4/Gen5
13. **Fuentes de Poder** (8) - Gold, Platinum
14. **Refrigeración** (8) - AIO y aire
15. **Motherboards** (8) - Z790, X870
16. **Controles** (8) - Consolas varias
17. **Accesorios** (8) - Cables, hubs
18. **Reposabrazo** (4) - Ergonómicos
19. **Iluminación** (8) - LED RGB
20. **Soportes** (8) - Monitores, torres
21. **Consolas** (6) - PS5, Xbox, Switch
22. **Juegos** (8) - AAA títulos
23. **Accesorios Consola** (8) - Chargers, cases
24. **Streaming** (8) - Micrófonos, webcams
25. **Energía** (8) - UPS, baterías
26. **Mantenimiento** (6) - Limpieza, pasta térmica

## 🔧 Características Técnicas

### Sistema de Autenticación

```javascript
- Login: Almacena usuario en estado
- Registro: Validación de contraseñas
- Invitado: Acceso sin datos
- Persistencia en LocalStorage
```

### Sistema de Carrito

```javascript
- Agregar productos
- Ajustar cantidades
- Validar stock disponible
- Calcular total automático
- Persistencia entre sesiones
```

### Sistema de Filtros

```javascript
- Filtro por categoría
- Rango de precio dinámico
- Estado de disponibilidad
- Búsqueda full-text
- Resultados en tiempo real
```

### Sistema de Idiomas

```javascript
- Español por defecto
- Inglés como alternativa
- Traducción de todos los textos
- Placeholders en ambos idiomas
- Persistencia de preferencia
```

## 💾 Almacenamiento Local

Se guarda automáticamente:

- Idioma seleccionado
- Carrito de compras
- Usuario logueado
- Preferencias de filtros

## 📱 Responsividad

### Desktop (1200px+)

- Grid de 5-6 productos por fila
- Navbar completa
- Interfaz completa

### Tablet (768px - 1199px)

- Grid de 3-4 productos por fila
- Navbar compacta
- Modales optimizadas

### Mobile (< 768px)

- Grid de 2 productos por fila
- Navbar colapsada
- Interfaz táctil optimizada
- Botones grandes

## 🎯 Cómo Usar

### 1. Abrir la tienda

```bash
# Simplemente abre index.html en un navegador
```

### 2. Navegar productos

- Usa los filtros para encontrar lo que buscas
- Busca por nombre en el buscador
- Filtra por categoría o precio

### 3. Autenticarse

- Elige entre Login, Registro o Modo Invitado
- Los datos se guardan automáticamente

### 4. Comprar

- Agrega productos al carrito
- Revisa cantidades y total
- Procede a pago (simulado)

### 5. Cambiar idioma

- Haz clic en ES o EN en la navbar
- La interfaz se traduce automáticamente

## 📊 Información de Stock

Cada producto tiene:

- Nombre en español e inglés
- Precio en USD
- Cantidad disponible
- Categoría
- Imagen de placeholder

Stock disponible:

- Verde: Producto disponible (>5 unidades)
- Amarillo: Stock limitado (1-5 unidades)
- Rojo: Agotado (0 unidades)

## 🔐 Seguridad

- Sin datos reales de usuarios
- LocalStorage para datos locales
- Validación de formularios
- Protección contra stock negativo

## 🎬 Animaciones

- Fade-in de modales
- Slide de productos
- Hover effects en tarjetas
- Transiciones suaves
- Animación de notificaciones

## 📝 Notas Importantes

1. **Imágenes**: Usa placeholders de via.placeholder.com

   - Reemplaza con URLs reales según necesites

2. **Datos**: Los 200 productos están en products-data.js

   - Edita fácilmente precios y stock

3. **Checkout**: El botón de "Proceder al Pago" es simbólico

   - Integra tu pasarela de pago real

4. **Backend**: La app es 100% frontend
   - Agrega un backend según necesites

## 🚀 Mejoras Futuras

- [ ] Integración con base de datos
- [ ] Sistema de pagos real
- [ ] Registro de órdenes
- [ ] Sistema de reseñas
- [ ] Wishlist/Favoritos
- [ ] Historial de compras
- [ ] Descuentos y cupones
- [ ] Panel de administrador

## 📧 Contacto & Información

**GamerStore**

- 📍 Región del Mercado Gaming
- 💬 Soporte 24/7
- 🎮 Desde 2015 en el mercado
- 👥 50,000+ clientes felices

---

**Desarrollado con ❤️ para gamers**
© 2024 GamerStore. Todos los derechos reservados.
