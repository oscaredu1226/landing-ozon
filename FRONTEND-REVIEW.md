# Frontend OZON

Revisión y actualización: 16 de octubre de 2026.

## Estructura revisada

Aplicación Angular 22 con rutas de carga diferida, componentes standalone y formularios reactivos. Las páginas comparten cabecera, pie, tarjetas, preguntas, recorrido de atención, contacto y botones de WhatsApp. El proyecto React es una referencia anterior; los cambios se aplicaron a `angular/`.

Los principales problemas estaban en la cascada de estilos: relleno que reaparecía en tarjetas de tratamiento, alturas HTML que impedían aplicar la proporción de las imágenes, columnas demasiado estrechas y tamaños de texto distintos para componentes equivalentes.

## Dirección de diseño

Se conserva la identidad de OZON: Manrope, logos originales, ilustraciones suministradas, fotografías existentes y el recorrido numerado. La portada concentra el cambio visual con una fotografía a todo el ancho y texto legible sobre ella. Las demás secciones priorizan lectura, alineación y espacio útil.

| Rol | Valor |
| --- | --- |
| Fondo | `#FFFFFF` |
| Texto | `#163E49` |
| Acción | `#007E8A` |
| Marca oscura | `#004B60` |
| Superficie | `#EDF5F4` |
| Texto secundario | `#4D6770` |

Manrope se conserva como única familia. Los tamaños cambian mediante puntos de corte, sin depender del ancho de la ventana para escalar la fuente. Contenedor común de 1280 px, texto alineado a la izquierda y tarjetas con radio de 8 px.

```text
Escritorio                       Móvil
Cabecera fija                    Cabecera + menú modal
Foto de portada + texto          Foto + texto + acciones apiladas
Cuatro puntos de atención        Puntos de atención en columna
Tipos de dolor: cuatro columnas  Tipos de dolor: dos columnas
Tratamientos: cuatro columnas    Tratamientos: una columna
Beneficios en fila               Beneficios en columna
Recorrido horizontal conectado   Recorrido vertical conectado
Especialista                     Especialista
Testimonios | Preguntas          Testimonios, luego preguntas
Franja de cita y contacto        Acciones y contacto apilados
Pie de página                    Pie de página
```

Las referencias anteriores pedían tarjetas e iconos numerados. Se mantienen como parte de la identidad del proyecto. Los degradados decorativos y adornos circulares se sustituyeron por superficies de color; los degradados restantes sirven para dar contraste al texto sobre fotografías.

## Revisión de las guías

Fuente consultada: [Web Interface Guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md).

Hallazgos corregidos, con ubicación en los archivos actuales:

- `src/app/core/layout/header/header.component.ts:35` - Menú convertido a diálogo nativo: foco contenido, Escape, restitución del foco y desbloqueo del scroll al pasar a escritorio.
- `src/app/core/layout/header/header.component.html:12` - Enlace de navegación activo identificado con `aria-current`.
- `src/styles.css:42` - Espacio de desplazamiento para la cabecera fija.
- `src/styles.css:139` - Enlace para saltar al contenido visible por encima de la cabecera.
- `src/app/features/appointments/components/appointment-form/appointment-form.component.html:8` - Campos con nombre, estado inválido y errores asociados mediante `aria-describedby`.
- `src/app/features/appointments/components/appointment-form/appointment-form.component.ts:46` - Envío inválido lleva el foco al primer campo que debe corregirse.
- `src/app/shared/ui/whatsapp-button/whatsapp-button.component.html:6` - Nombre accesible incluso al mostrar solamente el icono.
- `src/app/shared/ui/cards/cards.component.css:35` - Proporción de fotografías estable, sin estirarlas con la altura del atributo HTML.
- `src/app/shared/ui/process-timeline/process-timeline.component.html:1` - Número de columnas basado en los pasos reales; recorrido vertical en pantallas estrechas.
- `src/app/shared/sections/contact-strip/contact-strip.component.css:60` - Contacto deja de comprimir cinco columnas en tablet.

Se conservan el foco visible, los controles HTML nativos, las dimensiones de imágenes y la adaptación a movimiento reducido. La revisión de código y navegador no equivale a una certificación de accesibilidad ni a una prueba en dispositivos físicos.

## Contenido existente pendiente de confirmar

- `src/app/features/contact/domain/contact.data.ts:18` - Cierre a las 7 p. m.; la franja de contacto indica 8 p. m. en `src/app/shared/sections/contact-strip/contact-strip.component.html:57`. Falta confirmar el horario correcto.
- `src/app/core/layout/footer/footer.component.html:58` - Teléfono fijo de ejemplo; confirmar antes de publicar.
- `src/app/features/contact/domain/contact.data.ts:55` - Correo pendiente, mientras que el pie muestra `informes@ozon.pe` en `src/app/core/layout/footer/footer.component.html:62`; confirmar el correo oficial.
- `src/app/features/specialist/pages/specialist-page/specialist-page.component.html:14` - Especialidad y registros profesionales pendientes de información verificada. El nombre sigue siendo Dr. Oscar Juan Soto Caminada.
- `src/app/features/appointments/pages/appointment-page/appointment-page.component.html:8` - La solicitud conserva el modo de demostración y almacenamiento en la sesión; no reserva una cita real.

## Verificación

- `npm run build`: correcto, sin superar los presupuestos configurados.
- `npm run test -- --watch=false`: los dos tests existentes pasan.
- Playwright CLI con Chromium: 13 rutas a 320, 390, 768, 1024 y 1440 px.
- 285 comprobaciones correctas: ancho de página, ajuste del texto, carga de imágenes, encabezado principal, cabecera fija, menú, teclado, preguntas, filtros, detalle de tratamiento, destinos de WhatsApp y Maps, validación y confirmación del formulario de demostración.
- Sin errores de ejecución de JavaScript detectados en ese recorrido.
- Capturas revisadas de portada móvil y escritorio, menú, tratamientos, testimonios/preguntas y contacto en tablet. Las capturas y registros quedan en `.playwright-cli/`, fuera de Git.

Repetir el recorrido con el servidor iniciado:

```powershell
playwright-cli -s=ozon open http://localhost:4200
playwright-cli -s=ozon run-code --filename=qa/frontend-check.js
```

No se añadieron fotografías, testimonios, datos médicos ni servicios externos. No se desplegó ni publicó el proyecto.
