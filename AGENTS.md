# Reglas permanentes de Guanaprints

## Catálogos en teléfonos

- En TODOS los catálogos presentes y futuros, mostrar UN SOLO producto por fila
  en pantallas de hasta 767 px de ancho. Nunca mostrar dos productos lado a lado
  en teléfonos. Esto también aplica a las tarjetas de categorías.
- Cargar `assets/catalogo-mobile.css` al final del `<head>` de cada página HTML,
  con la ruta relativa correcta. Mantener esta hoja compartida en nuevas páginas.
- Mostrar las fotografías completas, grandes y sin recortar el producto. No
  reducir las imágenes para acomodar más productos en una fila en teléfonos.
- Mantener texto de producto legible, como mínimo 16 px, títulos de tarjeta
  de 20 px y controles táctiles de al menos 48 px de alto.
- Verificar que no haya desplazamiento horizontal a 360, 390 y 480 px de ancho.
- No modificar la cantidad de columnas de escritorio por esta regla de móvil.

## Contenido comercial

- Los relojes miden 29 cm de diámetro.
- Cada producto debe tener un copy propio basado en su imagen, persuasivo y
  emocional, y hashtags del tema/personaje/artista además de los generales.
- Las consultas y pedidos se realizan por WhatsApp; cobertura nacional.

## Fichas, búsqueda y publicación

- Los 240 relojes tienen fichas propias en `relojes/modelos/`. Conservar sus
  direcciones y códigos cuando se actualicen contenidos.
- `contenido/copys-productos.json` conserva los copys y hashtags aprobados.
  `relojes/manifest.json` conserva el inventario y las imágenes originales.
- Regenerar páginas con `python scripts/actualizar_catalogo.py` (requiere Pillow).
- Los listados deben mantener búsqueda por producto, fotografía, texto claro,
  enlace a la ficha y acceso a WhatsApp. Ocultar el precio en tarjetas del catálogo;
  mostrarlo en la ficha una vez seleccionado el diseño. Nunca añadir carrito ni compra directa.
- Mantener `sitemap.xml`, los feeds de Meta y las fuentes editoriales apuntando
  a las fichas actuales. No sustituirlas por fragmentos `#` de categorías.
- Mostrar fotografías o diseños existentes sin inventar fotos del taller,
  testimonios, horarios, dirección exacta ni condiciones comerciales.

## Exclusiones y rutas retiradas (2 de noviembre de 2026)

- BOD-144 es una invitación infantil excluida expresamente del catálogo de bodas y del buscador. Mantenerla fuera de ambos y fuera de la indexación pública; conservar el archivo histórico sin mostrarlo como oferta actual.
- El buscador de revisión incluye 649 diseños (240 relojes + 163 invitaciones + 47 religiosos + 161 bar y restaurante + 37 esferas + 1 reno). No reintroducir BOD-144 al regenerar.
- La categoría /corte-laser/ fue retirada. Enlazar a /guias/cotizar-corte-grabado-laser-mdf/ en navegación y conocimiento; conservar redirección 301.
- Jamás eliminar con JavaScript el enlace flotante de WhatsApp. Los cambios de código en GitHub no prueban que Cloudflare los haya desplegado.

## Auditoría de clasificación de invitaciones (2026-11-02)

- Los modelos INV15-69 (primera comunión), INV15-70 (boda) e INV15-175 (baby shower) **deben figurar en el buscador y en la categoría correcta**, nunca como quince años.
- Los 17 modelos reclasificados permanecen activos con nuevas fichas canónicas y fotos originales; sus URL históricas redirigen por HTML y se excluyen del sitemap.
- Solo se excluyen del inventario activo BOD-144 y los cuatro duplicados BOD-192, BOD-300, INV15-193, INV15-55.
- Mantener los 649 productos activos y comprobar las categorías; nunca restaurar categorías erróneas al regenerar.
- Los cambios en GitHub no acreditan por sí mismos que Cloudflare Pages los esté sirviendo públicamente.


## Clasificación visual final de invitaciones

- Catálogo activo: 84 bodas, 66 quince años, 8 baby shower, 3 primera comunión, 1 cumpleaños y 1 aniversario (163 invitaciones y 403 productos con 240 relojes).
- Duplicados retirados: BOD-192, BOD-300, INV15-193 e INV15-55. Conservar los archivos históricos y enlazar al diseño vigente.
- Los 17 modelos reclasificados conservan fotografías y códigos originales; sus enlaces de venta se actualizan a la categoría correcta.

## Reglas de interfaz de invitaciones (2026-11-02)

- No usar emojis decorativos en botones de la web: usar SVG accesibles y coherentes con el estilo premium.
- Contadores en español con concordancia: «1 invitación» y «2 invitaciones».
- Preservar el botón flotante visible en cada página de invitaciones; verificarlo en `scripts/verificar_clasificacion.py`.

## Rendimiento móvil del catálogo y control de regresiones (2026-11-02)

- Conservar `width` y `height` en todas las fotografías de las cinco páginas de celebraciones y las 17 fichas reclasificadas, manteniendo su proporción y sin recortar los productos.
- La primera imagen visible de una categoría debe usar `loading="eager"` y `fetchpriority="high"`; las demás, `loading="lazy"`. Las fotos principales de las 17 fichas reclasificadas deben tener prioridad alta.
- No añadir `loading="eager"` a todas las 649 fotografías del buscador.
- Mantener el índice normalizado de búsqueda en memoria, sin volver a procesar los textos de los 649 productos por cada tecla.
- Conservar la regla `Cache-Control: no-cache, must-revalidate` para `/assets/catalogo-buscar.js` mientras su URL con versión no se actualice al modificar el script.
- `scripts/verificar_clasificacion.py` protege la asignación de categorías, el inventario y los atributos de carga de imágenes de estas 22 páginas.
- Las mejoras técnicas no acreditan por sí mismas un resultado específico de Lighthouse, Core Web Vitals o una publicación en Cloudflare.

## Verificación de producción y teléfonos (noviembre de 2026)

- El código aprobado en GitHub, GitHub Pages y Cloudflare Pages son estados diferentes: no afirmar que la web está desplegada por haber pasado CI.
- `python scripts/verificar_publicacion.py` comprueba por HTTP las rutas públicas, las redirecciones históricas, el buscador, el sitemap y el problema de `www`.
- `python scripts/verificar_navegador.py` realiza pruebas en Chrome de los resultados de búsqueda y la burbuja WhatsApp; `node scripts/verificar_movil.cjs` prueba ancho 360/390/480 px, una tarjeta por fila, ausencia de desbordamiento y WhatsApp visible.
- A 2 de noviembre de 2026, `www.guanaprints.com` respondía 200 sin redirigir al dominio raíz. No modificar esta configuración fuera de Cloudflare; la corrección definitiva requiere una regla 301 a `https://guanaprints.com/` que preserve rutas y parámetros.
- Mantener enlace directo a `/invitaciones/` en la navegación de las 15 páginas principales y no volver a presentar la antigua categoría `/corte-laser/`; su servicio se informa mediante la guía vigente.

## Favicon oficial de Guanaprints (3 de noviembre de 2026)

- El favicon proviene del Torogoz original proporcionado por el propietario; **no redibujarlo ni sustituirlo por otro símbolo**.
- Conservar `/favicon.ico` (16 y 32 px), `/favicon-32x32.png` y sus etiquetas `<link rel="icon">` en las páginas principales.
- El favicon raíz funciona también para las fichas que no declaran un icono propio.
- El generador `scripts/actualizar_catalogo.py` debe conservar las etiquetas al crear nuevas fichas.
- No eliminar `www` de los DNS: su tráfico se redirige a la raíz mediante Cloudflare.

## Condición comercial autorizada — 24 de diciembre de 2026
- Todos los productos se venden más envío, en cantidades individuales y múltiples. Nunca prometer envío gratis ni indicar una tarifa sin cotizar. Confirmar el costo de entrega por WhatsApp; conservar precios base, plazos y SKU.
