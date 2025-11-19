# Pruebas - Sistema de Cupones y Métodos de Pago

## ✅ Checklist de Pruebas

### 1. Sistema de Cupones

#### Verificación de Cupones Válidos

- [ ] **GAMING2024** - 15% descuento

  - Agregar productos por $60
  - Aplicar cupón
  - Verificar que se calcula 15% de descuento
  - Total debería ser: $51.00

- [ ] **WELCOME10** - 10% descuento (nuevos usuarios)

  - Agregar productos por $50
  - Aplicar cupón
  - Verificar que se calcula 10% de descuento
  - Total debería ser: $45.00

- [ ] **GAMER50** - $50 descuento fijo

  - Agregar productos por $350
  - Aplicar cupón
  - Verificar que se resta exactamente $50
  - Total debería ser: $300.00

- [ ] **VERANO30** - 30% descuento
  - Agregar monitores y periféricos por $200
  - Aplicar cupón
  - Verificar que se calcula 30%
  - Total debería ser: $140.00

#### Validaciones de Cupones

- [ ] Intentar aplicar código inválido (ej: "INVALIDO")

  - Debe mostrar: "Código de cupón inválido"

- [ ] Intentar aplicar cupón con compra menor al mínimo

  - Ej: GAMER50 requiere $300, intentar con $200
  - Debe mostrar: "Compra mínima requerida: $300.00"

- [ ] Los códigos deben ser case-insensitive

  - "gaming2024" debe funcionar igual que "GAMING2024"

- [ ] El cupón debe desaparecer del input después de aplicarse

#### Mostrar/Ocultar Línea de Descuento

- [ ] Sin cupón: La línea "Descuento:" NO debe aparecer
- [ ] Con cupón: La línea "Descuento:" DEBE aparecer
- [ ] La cantidad debe mostrar en color verde (clase: discount-text)

### 2. Métodos de Pago

#### Verificación de Todos los Métodos

- [ ] **Tarjeta de Crédito** (💳)

  - Comisión: 0%
  - Tiempo: Inmediato
  - Seleccionar y verificar que aparece el elemento

- [ ] **Tarjeta de Débito** (🏦)

  - Comisión: 0%
  - Tiempo: 1-2 días
  - Seleccionar y verificar que aparece

- [ ] **PayPal** (🔵)

  - Comisión: 2.9%
  - Tiempo: 1-3 días
  - Seleccionar y ver notificación de comisión

- [ ] **Transferencia Bancaria** (🏧)

  - Comisión: 0%
  - Tiempo: 2-5 días
  - Seleccionar y verificar

- [ ] **Criptomonedas** (₿)

  - Comisión: 0%
  - Tiempo: Inmediato
  - Seleccionar y verificar

- [ ] **Cuotas Sin Interés** (📅)

  - Comisión: 0%
  - Tiempo: Inmediato
  - Seleccionar y verificar

- [ ] **Billetera Digital** (📱)
  - Comisión: 0%
  - Tiempo: Inmediato
  - Seleccionar y verificar

#### Comportamiento de Comisiones

- [ ] Sin método seleccionado, click en "Proceder al Pago"

  - Debe mostrar error: "Por favor selecciona un método de pago"

- [ ] Seleccionar PayPal (2.9% comisión)
  - Agregar productos por $100
  - Debe aparecer notificación: "Comisión de 2.9% será añadida: $2.90"

### 3. Integración Cupones + Métodos de Pago

#### Cálculo Total Correcto

- [ ] Agregar productos por $500
- [ ] Aplicar "GAMING2024" (15% = $75)
- [ ] Subtotal debe mostrar: $500.00
- [ ] Descuento debe mostrar: -$75.00
- [ ] Total debe mostrar: $425.00
- [ ] Seleccionar PayPal (sin comisión adicional en display de total)

#### Orden de Cálculo Correcta

La fórmula debe ser:

```
1. Subtotal = suma de productos
2. Descuento = aplicar cupón al subtotal
3. Total = Subtotal - Descuento
4. (Comisión se informa por separado)
```

### 4. UI/UX

#### Secciones Visibles

- [ ] Sección "Código de Cupón:" aparece en modal del carrito
- [ ] Input de cupón está presente
- [ ] Botón "Aplicar" está funcional
- [ ] Sección "Método de Pago:" aparece debajo
- [ ] Select de métodos de pago contiene 7 opciones
- [ ] Resumen de carrito actualiza correctamente

#### Estilos Aplicados

- [ ] Cupón tiene borde izquierdo verde (accent-color)
- [ ] Métodos de Pago tiene borde izquierdo naranja (primary-color)
- [ ] Los inputs tienen bordes y styling gaming
- [ ] El texto "Descuento" aparece en verde cuando hay cupón

#### Responsividad

- [ ] En móvil (<480px), los inputs se adaptan bien
- [ ] En tablet (768px), la layout es equilibrada
- [ ] En desktop (>1200px), todo se ve bien

### 5. Local Storage

#### Persistencia

- [ ] Agregar productos y cupón
- [ ] Recargar página
- [ ] Verificar que se mantiene el carrito
- [ ] Verificar que NO se mantiene el cupón (por seguridad)
- [ ] Verificar que el método de pago seleccionado se guarda

### 6. Mensajes y Notificaciones

#### Mensajes de Cupón

- [ ] Error: "Código de cupón inválido" (rojo)
- [ ] Error: "Este cupón ya no está activo" (rojo)
- [ ] Error: "Este cupón ha expirado" (rojo)
- [ ] Error: "Compra mínima requerida: $X.XX" (rojo)
- [ ] Éxito: "15% de descuento aplicado" (verde)
- [ ] Éxito: "$50 de descuento aplicado" (verde)

#### Mensajes de Pago

- [ ] Al seleccionar PayPal: Notificación de comisión (top-right)
- [ ] Al hacer checkout: "¡Compra realizada exitosamente!" (verde)
- [ ] Sin método: "Por favor selecciona un método de pago" (rojo)
- [ ] Carrito vacío: "Tu carrito está vacío" (rojo)

---

## 🧪 Casos de Prueba Específicos

### Test Case 1: Compra con Descuento Porcentual

1. Agregar 2x Monitor Gaming 144Hz 24" ($299.99 c/u = $599.98)
2. Aplicar cupón "VERANO30"
3. Verificar:
   - Subtotal: $599.98
   - Descuento: -$179.99 (30%)
   - Total: $419.99

### Test Case 2: Compra con Descuento Fijo

1. Agregar 1x RTX 4090 ($1999.99)
2. Aplicar cupón "TECH100"
3. Verificar:
   - Subtotal: $1999.99
   - Descuento: -$100.00
   - Total: $1899.99

### Test Case 3: Múltiples Cambios

1. Agregar Monitor ($299.99)
2. Aplicar "GAMING2024" (15% = -$45.00)
3. Total: $254.99
4. Cambiar a Tarjeta de Débito (0% comisión)
5. Agregar otro monitor ($299.99)
6. Total debe actualizarse a ($299.99 + $299.99 = $599.98)
7. Con cupón: 15% = -$89.99
8. Total: $509.99

### Test Case 4: Validación de Mínimo

1. Agregar productos por $25
2. Intentar aplicar "WELCOME10" (requiere $30)
3. Debe mostrar error

### Test Case 5: Cambio de Método Sin Cupón

1. Agregar productos por $500
2. Seleccionar PayPal
3. Notificación: "Comisión de 2.9% será añadida: $14.50"
4. Cambiar a Tarjeta Crédito
5. Notificación desaparece

---

## 📊 Tabla de Cupones para Referencia Rápida

| Código     | Tipo | Cantidad | Mínimo | Estado    |
| ---------- | ---- | -------- | ------ | --------- |
| GAMING2024 | 15%  | 85/100   | $50    | ✅ Activo |
| WELCOME10  | 10%  | 489/500  | $30    | ✅ Activo |
| GAMER50    | $50  | 42/50    | $300   | ✅ Activo |
| MEGA25     | 25%  | 62/75    | $150   | ✅ Activo |
| VERANO30   | 30%  | 178/200  | $100   | ✅ Activo |
| TECH100    | $100 | 28/30    | $1000  | ✅ Activo |
| SILLAS20   | 20%  | 87/100   | $200   | ✅ Activo |
| VIP15      | 15%  | ∞        | $0     | ✅ Activo |

---

## 🐛 Posibles Problemas a Verificar

- [ ] El cupón no se aplica cuando debería
- [ ] El descuento se calcula incorrectamente
- [ ] Las comisiones de pago no aparecen
- [ ] El total no se actualiza al cambiar cantidad
- [ ] El cupón persiste después de limpiar carrito
- [ ] Los métodos de pago no se seleccionan bien
- [ ] Las notificaciones no aparecen
- [ ] El checkout no funciona correctamente

---

## ✨ Notas Importantes

1. **Seguridad**: Los cupones se guardan en localStorage por referencia, NO se persisten con el carrito
2. **Comisiones**: Solo PayPal cobra comisión (2.9%)
3. **Validación**: Todos los cupones requieren compra mínima excepto VIP15
4. **Lenguaje**: Todos los mensajes deben respetar el idioma seleccionado (ES/EN)
5. **Performance**: Las imágenes de Unsplash pueden tardar en cargar (usar caché)
