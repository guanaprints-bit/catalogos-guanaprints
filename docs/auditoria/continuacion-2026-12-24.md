# Continuación de auditoría — 24 de diciembre de 2026

Rama de revisión; no fusionar ni publicar sin autorización.

## Atención posventa
- Incorporada la regla autorizada: revisar cada caso de producto dañado al recibirlo o defecto de fabricación y acordar la solución con el cliente, por WhatsApp.
- Preguntas frecuentes (contenido y FAQPage JSON-LD), Pedidos y entregas y registro de políticas coherentes. No se añade plazo de garantía, devolución automática ni compensación nueva.
- Precios, plazos y condiciones de envío no modificados.

## Integridad del buscador
- 649 registros: 240 relojes, 163 invitaciones, 47 religiosos, 161 bar y restaurante, 37 esferas, 1 reno.
- 649 IDs y URLs únicos; todas las filas tienen nombre, ruta, imagen, texto alternativo, dimensiones y enlace al número de WhatsApp indicado. No se verificaron por HTTP todas las rutas ni imágenes.
- Los cinco códigos excluidos continúan ausentes; INV15-69, INV15-70 e INV15-175 tienen clasificación correcta.
- 47 artículos religiosos no tienen SKU en el índice. Conservan ID y URL propios.
- BAR-001 y BAR-002 se comparten entre relojes de barbería y productos de bar y restaurante. Se preservan códigos históricos, se muestran etiquetas de categoría en los resultados de códigos compartidos y se verifica el filtro por categoría. No se modifican fichas ni inventario.
- `node scripts/verificar_busqueda_codigos.cjs`: 22 comprobaciones funcionales (DOM simulado, índice real); prueba de sintaxis JS aprobada. No equivale a una prueba de navegador real.

## Pendientes
- Validar visualmente a 360/390/480 px, fotografías y botón fijo; Chromium local no pudo arrancar por falta del binario. No declarar conformidad visual.
- Contradicción de envío gratis en invitaciones y FAQ, precio de invitaciones reclasificadas y condiciones de pedidos múltiples: requieren confirmación.
- Verificar instalación real de Metricool y transmisión de evento de contacto, sin confundir clic con conversación o venta.
- Sustituir muestras de relojes únicamente por archivos autorizados; no inventar testimonios.
