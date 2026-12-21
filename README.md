# Invitaciones web

Invitaciones digitales para bodas, XV años, cumpleaños y posadas. Puro HTML, CSS y JavaScript: no hay que instalar nada ni compilar.

| Carpeta | Evento | Cómo se abre |
|---|---|---|
| `xv-valentina/` | XV años | Sobre con sello |
| `boda-mariana-y-diego/` | Boda | Sobre con sello |
| `cumple-andrea-30/` | Cumpleaños (noche disco) | Caja de regalo |
| `posada-familia-montes/` | Posada navideña | Piñata que se rompe |

`index.html` es el catálogo con los demos y el botón de WhatsApp para cotizar. `css/base.css` y `js/invitacion.js` son compartidos por todas.

## Qué trae cada invitación

- Portada animada (sobre, regalo o piñata) con ráfaga de confeti al abrir. Ese toque también permite que suene la música, porque los navegadores bloquean el autoplay
- Música de fondo: pon la canción como `musica.mp3` dentro de la carpeta del evento. Si no hay archivo, el botón de música no aparece
- Foto de portada con movimiento lento, brillos, hojas o confeti cayendo según el tema
- Galería que avanza sola; al tocar una foto se ve en grande
- Cuenta regresiva y botón para agregar a Google Calendar
- Lugares con mapa de Google y botones para Google Maps y Waze
- Itinerario como línea de tiempo que se dibuja al bajar
- Código de vestimenta y mesa de regalos; botón para copiar la CLABE solo si el cliente la pide
- Pase personalizado y confirmación por WhatsApp; en Premium también se guarda en Google Sheets
- Firma al final: "Hecho por Jozet Ramírez · Servicios Tecnológicos" con link a WhatsApp

Las secciones aparecen con animación al ir bajando. Si el celular tiene activado "reducir movimiento", todo se muestra sin animaciones.

## Hacer una invitación nueva

1. Copia la carpeta del demo que más se parezca y renómbrala, por ejemplo `xv-camila/`.
2. En su `index.html`, edita los datos de la etiqueta `<body>`:
   - `data-evento`: cómo se llama el evento en el mensaje de WhatsApp ("los XV años de Camila")
   - `data-fecha`: fecha y hora con zona horaria, por ejemplo `2027-05-08T19:00:00-06:00` (`-06:00` es el centro de México y Veracruz; Quintana Roo es `-05:00`)
   - `data-duracion`: cuántas horas dura, para el calendario
   - `data-lugar`: dirección para el calendario
   - `data-whatsapp`: número que recibe las confirmaciones, con 52 al inicio (ejemplo `527831234567`)
   - `data-pases`: lugares por defecto si el link no trae un número
   - `data-sheets` (solo Premium): link de la hoja de confirmaciones, ver abajo
3. Cambia los textos, nombres, horarios y direcciones. Los colores y fuentes están al inicio, en `:root`.
4. Cambia las fotos: guarda las del cliente en la carpeta (por ejemplo `portada.jpg`, `foto-1.jpg`) y pon ese nombre en el `src` de cada `<img>`.

Las fotos de los demos son de [Unsplash](https://unsplash.com) (licencia libre) y se cargan desde su servidor. En una invitación real usa las fotos del cliente. Revisa cada foto antes de ponerla: sin botellas ni copas, sin santos ni vírgenes, nada de Día de Muertos ni Halloween.

Para quitar la firma (se cobra aparte), borra la línea `<p class="hecho">` del final.

## Links personalizados por invitado

Agrega `?invitado=...&pases=...` al link:

```
https://tusitio.com/xv-camila/?invitado=Familia%20López&pases=4
```

La invitación muestra "Familia López, esta invitación es para 4 personas", y el formulario solo deja confirmar hasta 4.

Para sacar todos los links de golpe, en Google Sheets o Excel pon los nombres en la columna A, los pases en la B y en la C:

```
="https://tusitio.com/xv-camila/?invitado="&ENCODEURL(A2)&"&pases="&B2
```

## Resumen de confirmaciones en Google Sheets (plan Premium)

Además del WhatsApp, cada confirmación se guarda en una hoja de Google que el cliente puede ver. Se hace una hoja por evento:

1. En Google Drive crea una hoja nueva, por ejemplo "Confirmaciones XV Camila".
2. Abre Extensiones > Apps Script, borra lo que trae, pega el contenido de `apps-script/confirmaciones.gs` y guarda.
3. Implementar > Nueva implementación > tipo "Aplicación web". Ejecutar como: tú. Acceso: cualquier persona. Autoriza con tu cuenta (Google avisa que la app no está verificada porque es tuya: Configuración avanzada > Ir al proyecto).
4. Copia la URL que termina en `/exec` y ponla en la invitación: `<body ... data-sheets="https://script.google.com/macros/s/.../exec">`.
5. Manda tú una confirmación de prueba desde la invitación. Con ella se crean dos pestañas: "Confirmaciones" (una fila por respuesta) y "Resumen" (cuántos dijeron que sí y cuántas personas vienen). Borra la fila de prueba y la pestaña vacía "Hoja 1".
6. Comparte la hoja con el cliente como lector y guarda la URL `/exec` junto con los datos del cliente: cada evento tiene la suya.

**Probado el 21 de diciembre de 2026** con una hoja real, desde la invitación publicada en GitHub Pages: llegaron las dos confirmaciones (una "sí" con 3 personas y una "no"), un mensaje `=1+1` se guardó como texto y no como fórmula, y el Resumen dio 2 respuestas, 1 sí, 3 personas y 1 no.

Si las confirmaciones no llegan:

- En Apps Script abre "Ejecuciones" (barra izquierda): ahí sale cada vez que corrió `doPost` y el error si falló.
- Revisa que la implementación tenga acceso "Cualquier persona". Con acceso solo para tu cuenta, los invitados no pueden guardar nada.
- Si cambias el código, no basta con guardar: Implementar > Gestionar implementaciones > editar (lápiz) > Versión: Nueva versión. Así la URL `/exec` sigue igual y corre el código nuevo.

Si alguien confirma dos veces quedan dos filas: borra la repetida. La hoja tiene nombres de invitados, compártela solo con el cliente.

## Dónde publicarlas sin comprar un dominio por cliente

1. **GitHub Pages (gratis, ya activado).** Este repositorio es público y cada carpeta queda como un link propio:
   `https://brody730.github.io/invitaciones-web/xv-camila/`
   Para un cliente nuevo agregas su carpeta y haces push; en un par de minutos está en línea. Al ser público, cualquiera puede ver el código en GitHub (igual que en cualquier página web desde el navegador).
2. **Cloudflare Pages o Netlify (gratis).** Si algún día quieres el repositorio privado otra vez, estos lo publican igual y te dan un subdominio como `https://invitaciones-jozet.pages.dev/xv-camila/`.
3. **Un solo dominio para tu negocio** (un `.com` anda por los 10–15 dólares al año), con una carpeta por cliente:
   `https://tunegocio.com/xv-camila/`
   Lo pagas una vez para todos tus clientes y lo conectas a Cloudflare Pages o Netlify. Un dominio con el nombre del cliente se cobra aparte.

## Antes de entregar una invitación

- Cambia el número de WhatsApp de confirmaciones (los demos traen uno falso, `520000000000`).
- La transferencia con CLABE va solo si el cliente la pide y te manda sus datos (se avisa desde la cotización). Si no, borra ese bloque de la sección de regalos: los demos traen una CLABE de ejemplo, puros ceros.
- Para que WhatsApp muestre una foto al compartir el link, agrega en el `<head>`:
  `<meta property="og:image" content="https://tusitio.com/xv-camila/portada.jpg">` (tiene que ser link completo, no ruta relativa).
- Las páginas llevan `noindex` para que Google no las muestre en búsquedas, pero cualquiera con el link las puede ver.

## Ideas para la siguiente versión

- QR en el pase para revisar la entrada
