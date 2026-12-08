/* =========================================================
   OrbitCX UI · v2 — núcleo compartido
   ---------------------------------------------------------
   Lo cargan todos los módulos de la suite, dentro del <head>:
     <script src="../orbitcx-ui/v2/orbit.js"></script>

   Hace cuatro cosas:
   1. Inserta los íconos de línea en la página. Después se usan con
      OrbitCX.icono('panel'), que devuelve el <svg> listo para el HTML.
   2. Inserta el fondo: estrellas y el horizonte de la Tierra.
   3. Arma el menú lateral de la suite con OrbitCX.shell({...}).
   4. Abre y cierra el menú en el celular.

   Todo queda disponible en el objeto global OrbitCX.
   La v2 es solo en modo oscuro: no hay botón de tema.
   ========================================================= */

(function () {

  const html = document.documentElement;


  /* =========================================================
     1. ÍCONOS
     Son íconos de Lucide (lucide.dev, licencia ISC) copiados
     acá como SVG, así la suite no depende de ninguna librería.
     Cada entrada es: nombre en español → dibujo del ícono.
     Para sumar uno, copiar el contenido del <svg> de lucide.dev.
     ========================================================= */

  const ICONOS = {
    // Navegación general
    inicio: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    panel: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    reportes: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    documento: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>',
    menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',

    // Nebula: base de conocimiento
    libro: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    wifi: '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
    guion: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    pasos: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
    tv: '<rect width="20" height="15" x="2" y="7" rx="2"/><path d="m17 2-5 5-5-5"/>',
    router: '<rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6.01 18H6"/><path d="M10.01 18H10"/><path d="M15 10v4"/><path d="M17.84 7.17a4 4 0 0 0-5.66 0"/><path d="M20.66 4.34a8 8 0 0 0-11.31 0"/>',
    capas: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    paquete: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    enchufe: '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
    herramienta: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    escalar: '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
    ubicacion: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    contacto: '<path d="M16 2v2"/><path d="M8 2v2"/><path d="M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/><circle cx="12" cy="11" r="3"/><rect x="3" y="4" width="18" height="18" rx="2"/>',
    campana: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',

    // Comet: tickets
    bandeja: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    ticket: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
    tablero: '<path d="M6 5v11"/><path d="M12 5v6"/><path d="M18 5v14"/>',
    mas: '<path d="M5 12h14"/><path d="M12 5v14"/>',

    // Mission Control: operación
    llamadas: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    canales: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    equipo: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',

    // Constellation: rendimiento
    trofeo: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    subir: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    reglas: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    estrella: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
    usuario: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',

    // Estados y datos
    alerta: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    escudo: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    reloj: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    calendario: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    sube: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    baja: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    telefono: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',

    // Acciones
    buscar: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    filtro: '<path d="M22 3H2l8 9.46V19l4 2v-8.54z"/>',
    copiar: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    editar: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    borrar: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    descargar: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    enlace: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    recargar: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    cerrar: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    siguiente: '<path d="m9 18 6-6-6-6"/>',
    anterior: '<path d="m15 18-6-6 6-6"/>'
  };

  /* Arma el <svg> invisible con todos los íconos como <symbol>. */
  function armarSpriteIconos() {
    const simbolos = Object.entries(ICONOS)
      .map(([nombre, dibujo]) => `<symbol id="i-${nombre}" viewBox="0 0 24 24">${dibujo}</symbol>`)
      .join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${simbolos}</defs></svg>`;
  }

  /* Devuelve el HTML de un ícono, ej: OrbitCX.icono('ticket').
     Si el nombre no existe devuelve texto vacío (y avisa en la consola). */
  function icono(nombre) {
    if (!ICONOS[nombre]) {
      if (nombre) console.warn(`OrbitCX: no existe el ícono "${nombre}"`);
      return '';
    }
    return `<svg class="ox-icon" aria-hidden="true"><use href="#i-${nombre}"/></svg>`;
  }


  /* =========================================================
     2. FONDO
     Las estrellas y la imagen del horizonte. El tamaño lo decide
     data-sky en <html>: "full" en la página de inicio de cada
     módulo y "low" (bajo y tenue) en las pantallas de trabajo.
     ========================================================= */

  const FONDO_HTML = `
    <div class="ox-sky" aria-hidden="true">
      <div class="ox-sky-stars"></div>
      <div class="ox-sky-photo"></div>
    </div>`;


  /* =========================================================
     3. MENÚ LATERAL DE LA SUITE
     ========================================================= */

  /* Los cuatro módulos. Los links son relativos porque los repos se
     publican uno al lado del otro: matias209.github.io/orbitcx-nebula/, etc. */
  const MODULOS = [
    { id: 'nebula',        nombre: 'Nebula',          link: '../orbitcx-nebula/index.html' },
    { id: 'comet',         nombre: 'Comet',           link: '../orbitcx-comet/index.html' },
    { id: 'mission',       nombre: 'Mission Control', link: '../orbitcx-mission-control/index.html' },
    { id: 'constellation', nombre: 'Constellation',   link: '../orbitcx-constellation/index.html' }
  ];

  // Logo de OrbitCX: un planeta con su órbita, en línea fina
  const LOGO_SVG = `
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="5.5" fill="currentColor"/>
      <ellipse cx="16" cy="16" rx="14" ry="5.5" transform="rotate(-24 16 16)" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".55"/>
    </svg>`;

  /* Escapa el texto para que no se interprete como HTML. */
  function esc(texto) {
    const reemplazos = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return String(texto == null ? '' : texto).replace(/[&<>"']/g, letra => reemplazos[letra]);
  }

  /* Nombre del archivo de la página actual, ej: "guiones.html". */
  function paginaActual() {
    return location.pathname.split('/').pop() || 'index.html';
  }

  /* Iniciales para el avatar: "Sofía Rivas" → "SR". */
  function iniciales(nombre) {
    return nombre.split(' ').filter(Boolean).slice(0, 2).map(parte => parte[0].toUpperCase()).join('');
  }

  function armarSecciones(nav, pagina) {
    return nav.map(item => {
      const activa = item.href && item.href.split('#')[0] === pagina;
      const clases = ['ox-nav-item', activa ? 'is-active' : '', item.href ? '' : 'is-off'].join(' ').trim();
      const contador = item.count ? `<span class="ox-count">${esc(item.count)}</span>` : '';
      const actual = activa ? ' aria-current="page"' : '';
      return `<a class="${clases}" href="${esc(item.href || '#')}"${actual}>${icono(item.icon)}${esc(item.label)}${contador}</a>`;
    }).join('');
  }

  /* Links a los otros tres módulos, cada uno con su punto de color. */
  function armarOtrosModulos(moduloActual) {
    return MODULOS
      .filter(modulo => modulo.id !== moduloActual)
      .map(modulo => `<a class="ox-nav-item" href="${modulo.link}"><i class="ox-dot" style="--c: var(--ox-${modulo.id})"></i>${modulo.nombre}</a>`)
      .join('');
  }

  function armarPie(opciones) {
    const usuario = opciones.user ? `
      <div class="ox-user">
        <span class="ox-avatar">${esc(iniciales(opciones.user.nombre))}</span>
        <span><b>${esc(opciones.user.nombre)}</b><small><i class="ox-online"></i>${esc(opciones.user.rol)}</small></span>
      </div>` : '';
    const organizacion = opciones.org ? `<small>${esc(opciones.org)}</small>` : '';
    return `<div class="ox-side-foot">${usuario}${organizacion}</div>`;
  }

  /* Arma el menú lateral.
     opciones:
       module: 'nebula' | 'comet' | 'mission' | 'constellation'
       title:  nombre del módulo, debajo de "OrbitCX"
       nav:    [{ icon, label, href, count }]
               icon: nombre de un ícono de ICONOS (ej: 'bandeja')
               href: null = sección en gris
       home:   página de inicio del módulo (por defecto index.html)
       user:   { nombre, rol } de la persona que usa la demo (opcional)
       org:    texto chico al pie del menú (opcional)
       sky:    'full' | 'low'. Si no se indica: 'full' en la página
               de inicio y 'low' en las demás. */
  function shell(opciones) {
    const menu = document.getElementById('ox-side');
    if (!menu) return;

    const inicio = opciones.home || 'index.html';
    const pagina = paginaActual();

    // Color del módulo (--ox-accent) y tamaño del fondo
    html.setAttribute('data-module', opciones.module);
    html.setAttribute('data-sky', opciones.sky || (pagina === inicio ? 'full' : 'low'));

    menu.innerHTML = `
      <a class="ox-logo" href="${esc(inicio)}">${LOGO_SVG}<span><b>OrbitCX</b><small>${esc(opciones.title)}</small></span></a>
      <nav class="ox-nav" aria-label="Secciones de ${esc(opciones.title)}">${armarSecciones(opciones.nav || [], pagina)}</nav>
      <nav class="ox-nav" aria-label="Otros módulos de OrbitCX">
        <p class="ox-side-label">Otros módulos</p>
        ${armarOtrosModulos(opciones.module)}
      </nav>
      ${armarPie(opciones)}`;
  }


  /* =========================================================
     4. MENÚ EN EL CELULAR
     En pantallas chicas el menú se esconde y se abre con cualquier
     botón que tenga el atributo data-ox-menu. Se escucha en todo el
     documento (una sola vez), así sigue funcionando aunque la página
     vuelva a dibujar el botón.
     ========================================================= */

  function manejarMenuCelular(evento) {
    const app = document.querySelector('.ox-app');
    if (!app) return;

    if (evento.target.closest('[data-ox-menu]')) {
      app.classList.toggle('is-menu-open');
      return;
    }
    // Un clic afuera del menú, o en uno de sus links, lo cierra
    const afuera = !evento.target.closest('.ox-side');
    const enUnLink = evento.target.closest('.ox-side a');
    if (app.classList.contains('is-menu-open') && (afuera || enUnLink)) {
      app.classList.remove('is-menu-open');
    }
  }


  /* =========================================================
     ARRANQUE
     ========================================================= */

  function iniciar() {
    // Íconos y fondo, una sola vez
    if (!document.getElementById('i-panel')) {
      document.body.insertAdjacentHTML('afterbegin', armarSpriteIconos() + FONDO_HTML);
    }
    document.addEventListener('click', manejarMenuCelular);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();

  // Lo que pueden usar los módulos
  window.OrbitCX = { shell, esc, icono, iconos: Object.keys(ICONOS), modulos: MODULOS };
})();
