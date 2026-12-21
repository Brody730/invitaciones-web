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
- Código de vestimenta, regalos con botón para copiar la CLABE
- Pase personalizado y confirmación por WhatsApp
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
3. Cambia los textos, nombres, horarios y direcciones. Los colores y fuentes están al inicio, en `:root`.
4. Cambia las fotos: guarda las del cliente en la carpeta (por ejemplo `portada.jpg`, `foto-1.jpg`) y pon ese nombre en el `src` de cada `<img>`.

Las fotos de los demos son de [Unsplash](https://unsplash.com) (licencia libre) y se cargan desde su servidor. En una invitación real usa las fotos del cliente.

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

## Dónde publicarlas sin comprar un dominio por cliente

Este repositorio es privado. Ojo: lo privado es el repositorio; una vez publicada, cualquier página web deja ver su código desde el navegador.

1. **Cloudflare Pages o Netlify (gratis, recomendado).** Se conectan a este repositorio privado y lo publican. Te dan un subdominio gratis, por ejemplo `https://invitaciones-jozet.pages.dev/xv-camila/`, y cada carpeta queda como un link propio. Para un cliente nuevo agregas su carpeta y haces push.
   Si quieres un link con el nombre del cliente (`https://xv-camila.pages.dev`), crea un proyecto aparte para ese cliente.
2. **GitHub Pages.** Funciona igual con carpetas, pero con un repositorio privado necesita GitHub Pro (de pago). Gratis solo con repositorio público.
3. **Un solo dominio para tu negocio** (un `.com` anda por los 10–15 dólares al año), con una carpeta por cliente:
   `https://tunegocio.com/xv-camila/`
   Lo pagas una vez para todos tus clientes y lo conectas a Cloudflare Pages o Netlify. Un dominio con el nombre del cliente se cobra aparte.

## Antes de entregar una invitación

- Cambia el número de WhatsApp de confirmaciones (los demos traen uno falso, `520000000000`).
- Para que WhatsApp muestre una foto al compartir el link, agrega en el `<head>`:
  `<meta property="og:image" content="https://tusitio.com/xv-camila/portada.jpg">` (tiene que ser link completo, no ruta relativa).
- Las páginas llevan `noindex` para que Google no las muestre en búsquedas, pero cualquiera con el link las puede ver.

## Ideas para la siguiente versión

- Guardar las confirmaciones en una hoja de Google Sheets para darle al cliente un resumen (paquete Premium)
- QR en el pase para revisar la entrada
