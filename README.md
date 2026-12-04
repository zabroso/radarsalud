# radarsalud

Mockup en React de un sistema de licitaciones públicas, con datos ficticios.

**Demo:** https://zabroso.github.io/radarsalud/

## Módulos
- **Buscador** con filtros duros y scraper simulado de la información completa de cada licitación.
- **Selector inteligente**: puntaje de afinidad, requisitos clave y alertas por licitación.
- **Gestión de licitación**: autocompletado de anexos (RUT empresa y representante legal) y análisis de bases contra reglas configurables.
- **Seguimiento de contratos**: hitos, estados de pago, garantías, obligaciones y alertas.

## Desarrollo
    npm install
    npm run build    # genera index.html (un solo archivo) en la raíz

- `src/data.js` — datos inventados, scraper simulado, reglas y contratos
- `src/App.jsx` — vistas
- `src/styles.css`
