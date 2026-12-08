# OrbitCX: portada y sistema de diseño de la suite

> La puerta de entrada a **OrbitCX** y la estética que comparten sus cuatro módulos.

**[Ver la portada de la suite](https://matias209.github.io/orbitcx-ui/)** | **[Ver el sistema de diseño](https://matias209.github.io/orbitcx-ui/patrones.html)**

![Captura de la portada de OrbitCX](docs/captura.webp)

---

## Qué es OrbitCX

Una suite de cuatro herramientas de Customer Experience para un contact center. Cada una nace de un problema real y funciona con los datos de **Big Tower**, una empresa de telecomunicaciones ficticia.

| Módulo | Qué hace | Links |
|---|---|---|
| **Nebula** | Base de conocimiento | [Demo](https://matias209.github.io/orbitcx-nebula/) · [Código](https://github.com/matias209/orbitcx-nebula) |
| **Comet** | Helpdesk de tickets con prioridad y SLA | [Demo](https://matias209.github.io/orbitcx-comet/) · [Código](https://github.com/matias209/orbitcx-comet) |
| **Mission Control** | Panel de supervisión del contact center | [Demo](https://matias209.github.io/orbitcx-mission-control/) · [Código](https://github.com/matias209/orbitcx-mission-control) |
| **Constellation** | Puntaje y evaluación de agentes | [Demo](https://matias209.github.io/orbitcx-constellation/) · [Código](https://github.com/matias209/orbitcx-constellation) |

## Por qué existe este repo

Cada módulo vive en su propio repo. Si cada uno tuviera sus propios estilos, con el tiempo parecerían cuatro productos distintos. Este repo es la **única fuente** de la estética: se cambia un color acá y cambia en toda la suite.

## Qué incluye

```
orbitcx-ui/
├── index.html        portada de la suite
├── patrones.html     sistema de diseño: colores, tipografía, íconos y pantallas de ejemplo
├── v2/               la versión que usan los módulos
│   ├── orbit.css     variables de color (tokens), vidrio, componentes y patrones con prefijo ox-
│   ├── orbit.js      íconos, fondo y menú lateral de la suite
│   └── assets/planeta.jpg
└── v1/               la primera versión, se conserva para no romper enlaces viejos
```

- **Tokens:** todos los colores son variables CSS (`--ox-bg`, `--ox-accent`, `--ox-danger`...). Nunca se escribe un color a mano en un módulo.
- **Un color por módulo:** cada módulo pone `data-module="nebula"` en el `<html>`. El menú es del mismo azul en toda la suite; el color del módulo aparece en sus datos.
- **Vidrio:** las tarjetas son semitransparentes y desenfocan el fondo (`backdrop-filter`). Las tablas y listas largas usan un vidrio más opaco para que se lean bien.
- **Fondo:** el horizonte de la Tierra se ve completo en la página de inicio de cada módulo y bajo y tenue en las pantallas de trabajo.
- **Patrones:** tabla con filtros, formulario, tablero Kanban, detalle con línea de tiempo, página de texto y estado vacío. Están todos en `patrones.html`.

## Cómo lo usa un módulo

```html
<link rel="stylesheet" href="../orbitcx-ui/v2/orbit.css">
<script src="../orbitcx-ui/v2/orbit.js"></script>
```

La ruta es relativa a propósito: en GitHub Pages los repos quedan uno al lado del otro (`matias209.github.io/orbitcx-ui/` y `matias209.github.io/orbitcx-nebula/`), igual que en las carpetas locales. Un cambio que rompa algo va en una versión nueva (`v3/`), así los módulos que usan la anterior siguen funcionando.

Para armar el menú lateral:

```js
OrbitCX.shell({
  module: 'nebula',
  title: 'Nebula',
  org: 'Big Tower, Contact Center',
  nav: [{ icon: 'inicio', label: 'Inicio', href: 'index.html' }]
});
```

Y para usar un ícono en cualquier parte: `OrbitCX.icono('ticket')`. La lista completa está en `OrbitCX.iconos` y en `patrones.html`.

## Tipografía e íconos

- **Geist** para el texto y **Geist Mono** para los códigos, cargadas desde jsDelivr.
- **Íconos de [Lucide](https://lucide.dev)** (licencia ISC), copiados como SVG dentro de `orbit.js`: no se carga ninguna librería.

---

Hecho por **Matías Samuel Díaz**. [Portfolio](https://matias209.github.io/portfolio/) | [LinkedIn](https://linkedin.com/in/matias-díaz-sánchez)
