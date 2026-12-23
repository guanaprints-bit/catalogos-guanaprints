# Rendimiento de catálogos — 23-12-2026
La rama de revisión conserva las imágenes originales, enlaces, códigos, copys y metadatos de producto. No se midieron bytes transferidos ni métricas de campo.
| Página | HTML antes (caracteres) | Tarjetas antes del filtro | Tarjetas visibles iniciales con JS |
|---|---:|---:|---:|
| Bar y restaurante | 177331 | 161 | 12 |
| Religiosos | 49984 | 47 | 12 |
| Esferas | 38274 | 37 | 12 |
| Bodas | 178995 | 84 | 12 (ya paginado) |
| 15 años | 152201 | 66 | 12 (ya paginado) |
| Buscar | 22090 | 649 en índice | 12 (ya paginado) |

Paginación de 12 en 12; búsquedas por términos normalizados, grupo y código exacto cuando existe. Todos los productos permanecen en HTML; ninguna ficha sale del inventario. Con JavaScript deshabilitado las tarjetas quedan visibles. Primera imagen de bodas y quince años marcada eager y alta prioridad; las demás conservan lazy loading. Se restaura el orden de las hojas móviles en las entradas principales. Ocho pruebas de lógica superadas; esta modificación busca reducir el trabajo de layout inicial, no equivale a una reducción medida de transferencia o de LCP. Pendientes: browser real 360/390/480, red y peso de imágenes, tres corridas por página, regeneración completa del sitio.
