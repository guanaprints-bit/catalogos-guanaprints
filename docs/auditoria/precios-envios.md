# Revisión de precios y envío — 2026-12-23
Se revisaron 11 fichas representativas: una por cada tipo listado abajo, además de portada, preguntas frecuentes, pedidos y entregas, fuentes generadoras y una muestra del feed Meta de bodas. No se ha realizado el recorrido local de las 649 fichas. Los datos no constituyen nuevas condiciones comerciales.

| Categoría | Precio visible en ficha (USD) | Schema de precio fijo | Envío gratis en ficha |
|---|---|---|---|
| bodas | 1.5 | 1.5 | Sí |
| 15-anos | 1.5 | 1.5 | Sí |
| baby-shower | No encontrado | 1.5 | Sí |
| primera-comunion | No encontrado | 1.5 | Sí |
| cumpleanos | No encontrado | 1.5 | Sí |
| aniversarios | No encontrado | 1.5 | Sí |
| bar-y-restaurante | No encontrado | No fijo / sin oferta | No encontrado |
| articulos-religiosos | 20, 14, 8 | No fijo / sin oferta | No encontrado |
| esferas | 3 | 3 | No encontrado |
| renos | 3 | 3 | No encontrado |
| barberia | 20 | 20 | Sí |

## Hallazgos
1. Las seis muestras de invitaciones prometen envío gratis y contradicen FAQ y Pedidos y entregas, que lo limitan a relojes. La guía de corte láser y el generador de descubrimiento también contienen afirmaciones generales de envío gratis. No se deben propagar hasta confirmar la condición correcta.
2. En las cuatro muestras reclasificadas (baby shower, primera comunión, cumpleaños, aniversarios) aparecen ofertas de $1.50 en JSON-LD, sin precio visible detectado en el cuerpo de la ficha. Revisar y armonizar una vez que el propietario confirme el precio.
3. Relojes: precio de referencia $20, MDF 29 cm, envío nacional gratis, 6 días hábiles desde aprobación del arte incluyendo entrega. El precio final se confirma por WhatsApp. La escala sugerida no se activa hasta aprobación explícita. Confirmar si envío y plazo incluyen pedidos múltiples.
4. Las muestras de esferas y renos coinciden en $3 por unidad. Artículos religiosos difieren por medida; la muestra de Virgen de Guadalupe G3D muestra $8, $14 y $20. Bar y restaurante no muestra precio en la muestra consultada.
5. Precio por pieza de invitación $1.50 y plazo de bodas de 8 días hábiles se observan en el sitio; falta confirmar las condiciones por tipo y cantidad.
6. El archivo contenido/politicas-comerciales.json separa datos observados, desconocidos y propuestas no autorizadas. No se conecta todavía a generadores ni al sitio público para evitar convertirlos en compromisos comerciales.

## Prueba reproducible
Ejecutar `node scripts/verificar_auditoria_precios.cjs` y `node scripts/auditar_precios.cjs` desde el clon completo. La auditoría lista rutas faltantes, precios fijos de schema sin coincidencia visible y promesas de envío gratis en invitaciones; los hallazgos requieren revisión humana. No modifica archivos ni realiza solicitudes a clientes. Por ahora se ejecutaron cuatro pruebas unitarias y las 11 muestras de la tabla; queda pendiente el recorrido integral de fichas y feeds.
