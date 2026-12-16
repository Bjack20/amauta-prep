# Academia Amauta Prep

Sitio web de **Academia Amauta Prep**, academia preuniversitaria ficticia de Trujillo (La Libertad).
Proyecto final del curso **Desarrollo Web I** · IESTP «María Rosario Araoz Pinto» · Programa de Desarrollo de Sistemas de Información · Docente: Mag. Charles García Donayres.

- **Autor:** Javier Navarro (completar sección/ciclo si corresponde)
- **Proyecto asignado:** 7. Academia Amauta Prep
- **Sitio publicado:** https://bjack20.github.io/amauta-prep/
- **Repositorio:** https://github.com/Bjack20/amauta-prep

> La empresa, los precios, los docentes, los testimonios y las personas son **ficticios**, creados con fines académicos.

## Tecnologías
HTML5 semántico · CSS3 (variables, Flexbox, Grid) · Bootstrap 5.3 · JavaScript (DOM, validación con expresiones regulares, `fetch`) · datos en JSON · Git y GitHub · GitHub Pages.

## Estructura
```
index.html, nosotros.html, catalogo.html, galeria.html,
testimonios.html, faq.html, contacto.html
css/styles.css          Estilos propios y variables de marca
js/main.js              Catálogo con filtros, validación del formulario, lightbox
js/diagnostico.js       Test diagnóstico (lógica separada del DOM)
data/productos.json     12 ciclos y cursos en 4 categorías
data/preguntas.json     5 preguntas del test con su clave
img/                    Ilustraciones originales (SVG)
reports/                Reportes de Lighthouse
sitemap.xml, robots.txt
```

## Cómo ejecutarlo en local
El catálogo y el test usan `fetch`, por lo que **no funcionan abriendo el HTML con doble clic**.
1. Abre la carpeta en VS Code.
2. Instala la extensión *Live Server* y pulsa «Go Live».

## Funcionalidad propia: test diagnóstico de 5 preguntas
- Las preguntas y las claves se cargan desde `data/preguntas.json`.
- `calcularPuntaje()` y `recomendarCiclo()` son funciones puras, separadas del DOM.
- El resultado se anuncia en una región `aria-live` y enlaza a la prematrícula con el ciclo recomendado ya seleccionado.

| Puntaje | Ciclo recomendado |
|---|---|
| 0–1 | Ciclo regular Mañana (4 meses) |
| 2–3 | Intensivo verano (2 meses) |
| 4–5 | Intensivo de ingreso (1 mes) |

## Calidad (Lighthouse)
| Categoría | Antes | Después |
|---|---|---|
| Performance | 90 | (completar) |
| Accessibility | 100 | (completar) |
| Best Practices | 96 | (completar) |
| SEO | 100 | (completar) |

Modo de medición: (completar: Mobile o Desktop). Reportes en `reports/`.
Auditoría con WAVE: (completar con el resultado real).

## Declaración de uso de inteligencia artificial
Se usó un asistente de IA (Claude, de Anthropic) como apoyo en este proyecto.

**Qué se hizo con IA**
- Estructura inicial del sitio (7 páginas), hoja de estilos y scripts de JavaScript.
- Contenido de ejemplo: descripciones de los ciclos, preguntas del test, preguntas frecuentes y testimonios ficticios.
- Ilustraciones vectoriales (SVG) creadas con código, y avatares ilustrados.
- Guía de comandos de Git y orientación para usar Lighthouse.

**Qué se verificó**
(completar con lo que hiciste de verdad, por ejemplo: probé el sitio en Live Server y en GitHub Pages; revisé el catálogo, el filtro, el test, el formulario y el carrusel; ejecuté Lighthouse; revisé los textos.)

**Qué se corrigió**
(completar, por ejemplo: footer mal ubicado en páginas cortas, imágenes recortadas o superpuestas, testimonios escasos, URLs del sitemap.)

Los prompts y las correcciones están en [`bitacora-ia.md`](bitacora-ia.md).

## Créditos de imágenes
Todas las imágenes son ilustraciones originales en SVG creadas para este proyecto académico con asistencia de IA. Los testimonios y las personas representadas son ficticios.
