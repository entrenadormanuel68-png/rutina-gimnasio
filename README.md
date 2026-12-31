# Rutina gimnasio

App web instalable (PWA) para seguir la rutina de gimnasio de 5 días, de lunes a viernes, con 75-90 minutos por sesión. Funciona en el móvil y sin conexión.

**Dirección:** https://entrenadormanuel68-png.github.io/rutina-gimnasio/

## Qué hace

- **Dos semanas que alternan (A y B):** cada una tiene 5 días, de lunes a viernes. El sábado y el domingo son descanso. Arriba hay un selector **Auto / A / B**. En «Auto» la app alterna sola cada semana (semana A del 28/12/2026, B la siguiente, y así). También puedes fijar A o B a mano.
  - **Semana A:** Push A, Pull A, Piernas A, Torso y Piernas B.
  - **Semana B:** Push B (pecho superior), Pull B (espalda y trapecio), Piernas C (cuádriceps y aductores), Torso B (pecho, espalda, brazos y antebrazo) y Piernas D (isquios, glúteos y core).
  - Cada día lleva calentamiento, ejercicios, elíptica final y estiramientos.
- **Checklist:** marca cada paso como hecho y muestra el progreso de la sesión.
- **Kilos por serie:** anota el peso de cada serie y muestra los kilos de la última vez. Si un ejercicio está en las dos semanas, se acuerda de lo último que hiciste.
- **Descanso entre series:** pulsa «Serie hecha» y arranca una cuenta atrás (60, 90 o 120 s, ajustable). Al terminar suena y vibra.
- **Tiempos:** mide el tiempo de cada ejercicio, el tiempo entre series y la duración de la sesión, y la compara con el objetivo de 75-90 min.
- **Cuentas atrás:** calentar (10 min), elíptica final (10-15 min) y estirar (5 min).
- **Tarjetas de ejercicios:** el botón «Tarjeta del día» abre la imagen con los ejercicios del día de la semana que estés viendo. «Hoja completa» abre la de toda esa semana.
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
- `img/`: tarjetas de ejercicios (una por día y la hoja completa; las `B-…` son de la semana B).

## Publicación

Se publica con GitHub Pages desde la rama `main`, carpeta raíz. Para actualizar la app basta con subir los cambios a `main`. Si cambias archivos, sube también el número de versión `V` en `sw.js` para que el móvil descargue la versión nueva.
