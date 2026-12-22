# Rutina gimnasio

App web instalable (PWA) para seguir la rutina de gimnasio de 5 días, de lunes a viernes, con 75-90 minutos por sesión. Funciona en el móvil y sin conexión.

**Dirección:** https://entrenadormanuel68-png.github.io/rutina-gimnasio/

## Qué hace

- **Plan semanal:** Lunes Push A, martes Pull A, miércoles Piernas A, jueves Torso y viernes Piernas B. Cada día tiene calentamiento, ejercicios, elíptica final y estiramientos. El sábado y el domingo son descanso.
- **Checklist:** marca cada paso como hecho y muestra el progreso de la sesión.
- **Kilos por serie:** anota el peso de cada serie y muestra los kilos de la última vez.
- **Descanso entre series:** pulsa «Serie hecha» y arranca una cuenta atrás (60, 90 o 120 s, ajustable). Al terminar suena y vibra.
- **Tiempos:** mide el tiempo de cada ejercicio, el tiempo entre series y la duración de la sesión, y la compara con el objetivo de 75-90 min.
- **Cuentas atrás:** calentar (10 min), elíptica final (10-15 min) y estirar (5 min).
- **Tarjetas de ejercicios:** el botón «Tarjeta del día» abre la imagen con los ejercicios del día. «Hoja completa» abre la de toda la semana.
- **Copiar resumen:** copia la sesión con kilos y tiempos para guardarla donde quieras.

Los kilos y los tiempos se guardan solo en el navegador del móvil donde se usa la app. No se envían a ningún servidor.

## Cómo instalarla en el móvil

1. Abre la dirección de arriba en **Chrome**.
2. Pulsa **⋮ → Instalar aplicación** (o **Añadir a la pantalla de inicio**).
3. Abre la app desde el nuevo icono.

## Archivos

- `index.html`: la app.
- `manifest.webmanifest`, `icon-*.png`: datos e iconos para instalarla.
- `sw.js`: permite usarla sin conexión.
- `img/`: tarjetas de ejercicios (una por día y la hoja completa).

## Publicación

Se publica con GitHub Pages desde la rama `main`, carpeta raíz. Para actualizar la app basta con subir los cambios a `main`. Si cambias archivos, sube también el número de versión `V` en `sw.js` para que el móvil descargue la versión nueva.
