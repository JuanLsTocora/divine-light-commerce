# Precios en COP, envíos, WhatsApp con contexto y página de Ubicación

## 1. Precios en pesos consistentes

Ya existe `formatCOP` en `src/lib/products.ts` y se usa en tarjetas, detalle, catálogo y carrito. Se unifica el resto:

- Un único helper de moneda (`formatCOP`) usado en todo el sitio, sin valores escritos a mano.
- Revisar textos sueltos con precios (por ejemplo "Envío gratis desde $250.000" en el detalle de producto y avisos del footer) para que salgan del mismo valor de configuración, no de texto fijo.
- Formato uniforme: `$ 405.000`, sin decimales, separador de miles con punto.

## 2. Opciones de envío y cálculo en el checkout

Nuevas opciones de envío (definidas en un solo lugar reutilizable):

- Recoger en tienda (Carrera 20A #50-66, Neiva) — $0
- Envío en Neiva — $8.000
- Envío nacional — $18.000
- Envío gratis automático (en Neiva y nacional) cuando el subtotal supera $250.000

En `/carrito`:

- Bloque "Opciones de envío" con selección tipo radio, nombre, tiempo estimado y costo de cada opción.
- El resumen muestra Subtotal, Envío (con el nombre de la opción elegida, o "Gratis"), y Total, recalculados al instante.
- Aviso de cuánto falta para alcanzar el envío gratis.
- El costo queda visible antes del botón "Confirmar pedido", y la opción elegida aparece en la confirmación.

## 3. WhatsApp con el producto o el carrito precargado

- Un helper de WhatsApp central con el número +57 315 733 5368.
- En el detalle de producto: botón "Preguntar por WhatsApp" que precarga nombre del producto, cantidad, precio y enlace de la página.
- En el carrito: botón "Pedir por WhatsApp" que precarga la lista de artículos (cantidad × nombre, precio), la opción de envío elegida y el total.
- En el footer se mantiene el campo libre; si el usuario no escribe nada, se envía el mensaje por defecto.

## 4. Página de Ubicación dedicada

Nueva ruta `/ubicacion`:

- Mapa embebido grande de Carrera 20A #50-66, Barrio Álamos Norte, Neiva (Huila).
- Dirección completa, referencia de barrio y botón "Abrir en Google Maps".
- Horario de atención: lunes a viernes 8:00 a. m. – 7:00 p. m., sábados 8:00 a. m. – 6:00 p. m., domingos y festivos cerrado.
- Teléfono/WhatsApp y correo, con botón directo al chat.
- Enlace en el menú de las tres rayas y en el footer, más el botón "Regresar al inicio" al final.
- Metadatos SEO propios (título, descripción, og).

## Detalles técnicos

- Nuevo `src/lib/shipping.ts`: opciones de envío, umbral de envío gratis y función de cálculo; se importa en `/carrito` y en textos de producto.
- Nuevo `src/lib/whatsapp.ts`: número y constructores de mensaje (`productMessage`, `cartMessage`) usados en producto, carrito y footer.
- Nueva ruta `src/routes/ubicacion.tsx` con `head()` propio; enlaces añadidos en `Navbar.tsx` y `Footer.tsx`.
- El pago sigue siendo simulado (sin pasarela real); solo se calcula y muestra el envío.
