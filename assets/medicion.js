/* Guanaprints: intentos de contacto. Sin etiquetas ni transmisión por defecto. */
(function () {
  'use strict';
  if (window.__gpMedicion) return;
  window.__gpMedicion = true;
  const CATEGORIAS = new Set(['barberia','colegios','deportes','el-salvador','musica','para-tu-bar','peliculas','religiosos','universidades','bodas','15-anos','baby-shower','primera-comunion','cumpleanos','aniversarios','articulos-religiosos','bar-y-restaurante','esferas','renos','relojes','relojes-con-foto','navidad','invitaciones']);
  const SKU = /^(?:BAR|COL|DEP|ESV|MUS|PTB|PEL|REL|UNI|BOD|INV15|EN|RN)-\d{1,5}$/;
  function categoria(ruta, caja) {
    const dato = caja?.dataset?.category || '';
    if (CATEGORIAS.has(dato)) return dato;
    const partes = ruta.split('/').filter(Boolean);
    if (partes[0] === 'religiosos') return 'articulos-religiosos';
    if (partes[0] === 'navidad' && partes[1] === 'renos-personalizados') return 'renos';
    return partes.find(p => CATEGORIAS.has(p)) || '';
  }
  function eventoPara(enlace) {
    let destino; try { destino = new URL(enlace.href, document.baseURI); } catch (_) { return null; }
    if (destino.protocol !== 'https:' || destino.hostname !== 'wa.me' || destino.pathname.replace(/\D/g,'') !== '50372892625') return null;
    const ruta = location.pathname;
    const caja = enlace.closest('.product, .card, [data-product-list] article');
    let ubicacion = 'contenido';
    if (enlace.matches('#gp-whatsapp-fixed, .floating-whatsapp, .floating')) ubicacion = 'flotante';
    else if (enlace.matches('.fav-enviar')) ubicacion = 'guardados';
    else if (enlace.matches('.search-whatsapp-bubble') || enlace.closest('[data-search-empty]')) ubicacion = 'busqueda_sin_resultados';
    else if (enlace.closest('.product')) ubicacion = 'ficha';
    else if (caja) ubicacion = 'tarjeta';
    else if (enlace.closest('header, nav, [role="navigation"]')) ubicacion = 'menu';
    else if (enlace.closest('footer')) ubicacion = 'pie';
    const datos = { event:'contacto_whatsapp', gp_tipo:caja?'producto':'general', gp_ruta:/^\/[a-z0-9/_.-]*$/i.test(ruta)&&ruta.length<=200?ruta:'/', gp_ubicacion:ubicacion };
    const cat = categoria(ruta,caja);
    if (cat) datos.gp_categoria=cat;
    const sku = String(enlace.dataset?.code || caja?.querySelector('.code')?.textContent || '').trim().replace(/^Modelo\s*:?\s*/i,'').toUpperCase();
    if (SKU.test(sku)) datos.gp_sku=sku;
    return datos;
  }
  document.addEventListener('click', function (ev) {
    const enlace=ev.target.closest?.('a[href]');
    if (!enlace) return;
    const datos=eventoPara(enlace); if (!datos) return;
    const cfg=window.GP_MEDICION || {};
    if (cfg.debug === true) document.dispatchEvent(new CustomEvent('gp:medicion', {detail:{...datos}}));
    if (cfg.enabled === true && cfg.consent === true && cfg.provider === 'dataLayer' && Array.isArray(window.dataLayer)) {
      window.dataLayer.push(datos);
    }
  }, {capture:true,passive:true});
})();
