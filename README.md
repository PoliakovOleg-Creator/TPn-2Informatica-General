# RLH_PORTAL.EXE — Sitio web sobre Rafael Lozano-Hemmer

Sitio web sobre el artista **Rafael Lozano-Hemmer** (México, 1967), creador de instalaciones interactivas que usan sensores, cámaras, luz y sonido en el espacio público. La estética mezcla los portales web japoneses de los 2000 (banners y carteles clickeables) con las ventanas de Windows 95: una interfaz llena de información que se activa cuando la persona interactúa, igual que las obras del artista.

## Integrantes
- Oleg Poliakov
- Naum Alvarez

**Materia:** Informática General 2026 — Cátedra Drelichman, Paleo, Nadel, Morales  
**Carrera:** Área Transdepartamental de Artes Multimediales, Universidad Nacional de las Artes (UNA)  
**Trabajo:** TP2 — Sitio web para un artista o colectivo artístico

## Sitio publicado
[Ver el sitio en GitHub Pages](https://poliakovoleg-creator.github.io/TPn-2Informatica-General/)

## Tecnologías utilizadas
- HTML5 semántico
- CSS3 (hojas externas: `css/style.css` y `css/secciones.css`)
- Framework CSS: **Bootstrap 5.3** (grilla, menú desplegable en celular, tablas y formularios)
- JavaScript (vanilla)
- Librería JavaScript: **VenoBox** (galería de obras)
- Git, GitHub y GitHub Pages

## Estructura del sitio
| Sección | Páginas |
|---|---|
| Inicio | `index.html` |
| 1. Trayectoria y concepto | `biografia.html`, `concepto.html` |
| 2. Obras y sistemas | `obras.html`, `sistemas.html` |
| 3. Exposiciones y archivo | `exposiciones.html`, `archivo.html` |
| Contacto | `contacto.html` |
| Créditos | `creditos.html` |

## Funcionalidades principales
1. **Galería interactiva** (`obras.html`): obras que se abren ampliadas con la librería VenoBox.
2. **Formulario de contacto con validación** (`contacto.html` + `js/contacto.js`): revisa campos obligatorios, largo mínimo y máximo y el formato del correo con una expresión regular. Muestra cada error debajo del campo.
3. **Filtro de obras por tecnología** (`archivo.html` + `js/filtro.js`): botones que muestran solo las obras de una tecnología (biometría, vigilancia, luz y proyección, voz y red) y un contador de obras visibles.

## Uso de Inteligencia Artificial (resumen)
Usamos herramientas de IA (Claude, ChatGPT) para ordenar la investigación, revisar textos y pedir sugerencias de código. Todo el código fue revisado, adaptado a lo visto en clase y probado por el equipo en compu y celular antes de subirlo. El detalle y la reflexión crítica están en el PDF.

## Documentación
[PDF de documentación del proyecto](LINK_AL_PDF)
