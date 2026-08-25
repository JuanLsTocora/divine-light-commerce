# Getsemaní: nombre, mapa en el footer y precios en pesos

## 1. Cambio de nombre

Reemplazar "Luz Divina" por **Artículos Religiosos Getsemaní** en:

- Barra superior (`Navbar`) y footer
- Títulos y descripciones SEO de todas las páginas (inicio, catálogo, producto, carrito, nosotros, contacto)
- Línea de copyright
- Texto por defecto del mensaje de WhatsApp

Quitar la línea "Fe, devoción y tradición desde 1962" debajo del nombre en el footer.

## 2. Footer: mapa + contacto por WhatsApp

En la sección seleccionada del footer (la del mensaje de WhatsApp), dejar dos columnas:

- **Izquierda:** mapa incrustado de Google Maps de **Carrera 20A #50-66, Barrio Álamos Norte, Neiva (Huila)**, con bordes dorados y esquinas redondeadas igual al resto del sitio.
- **Derecha:** el bloque "Escríbenos por WhatsApp" con el campo de mensaje y el botón Enviar, ahora apuntando al número **+57 315 733 5368**, más la dirección escrita y el teléfono visibles debajo.

En móvil las dos columnas se apilan (mapa arriba, formulario abajo). También se actualiza el número de WhatsApp y la dirección en la página `/contacto` para que coincidan.

## 3. Todos los precios en pesos colombianos

- Convertir los precios del catálogo de euros a COP (aprox. 1 EUR = 4.500 COP) y redondear a miles, por ejemplo:
  - Virgen Inmaculada: 405.000
  - Rosario de olivo: 110.000
  - Vela Sagrada Familia: 81.000
  - Biblia de cuero: 292.500 → 295.000
  - Cáliz y patena: 1.440.000
  - Crucifijo de pared: 652.500 → 655.000
  - Sagrado Corazón: 337.500 → 340.000
  - Rosario de cristal: 171.000 → 170.000
- Mostrar siempre el formato colombiano: `$ 405.000` (separador de miles con punto, sin decimales).
- Aplicarlo en tarjetas de producto, detalle de producto, filtro de precio máximo del catálogo y resumen del carrito (subtotal, envío, total).
- Ajustar el umbral de envío gratis a un valor en pesos (envío gratis en compras superiores a $250.000) y actualizar el texto "Envío gratis +50€".

## Detalles técnicos

- Nuevo helper de formato en `src/lib/products.ts` (`formatCOP`) usando `Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 })`, reutilizado en `ProductCard`, `producto.$id`, `catalogo` y `carrito`.
- El mapa se incrusta con un `iframe` de `google.com/maps?q=...&output=embed` (sin necesidad de API key), con `loading="lazy"` y `title` descriptivo.
- Rango del slider de precio máximo del catálogo se recalcula sobre los nuevos valores en pesos.
