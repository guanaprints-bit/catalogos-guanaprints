# Unificación visual (23 de diciembre de 2026)
- 26 entradas de catálogo, incluidas portada, buscador, colecciones de relojes, invitaciones, Bar y restaurante, Religiosos y Navidad.
- Paleta aprobada: fondo #faf7f2, texto #1d1b19 y acento #c4553a; botones de cotización verde oscuro, títulos Fraunces y textos Inter.
- Nueva hoja común, cargada antes del CSS móvil; no altera el contenido comercial, fotografías, códigos, cantidades de tarjetas ni enlaces de fichas. El menú móvil incorpora enlaces homogéneos y la nueva página de relojes con logo. Se conserva el escritorio.
- Se excluye el material de campaña para redes (/relojes/campanas/), no es un catálogo de productos. Las fichas individuales y páginas de información mantienen su apariencia anterior.
- Prueba local con Chrome: 14 páginas x 4 resoluciones (360, 390, 480 y 1280 px): 56/56 comprobaciones de fondo, desbordamiento, una columna móvil, menú móvil y object-fit. Se bloquearon solicitudes de imágenes, fuentes externas y JS no disponible en la copia local, por lo que no se acredita apariencia de fotografías ni funcionalidad de filtros, ni despliegue. Se comprobó por igualdad textual que todas las etiquetas img y cantidades de tarjetas permanecen intactas en las 26 páginas.
- Generador idempotente; se comprobó en 14 archivos locales. Se añade a la regeneración de catálogos.
- Pendiente prueba integral de navegación y conversiones en una vista previa de publicación con activos reales.
