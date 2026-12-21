# Invitaciones web

Invitaciones digitales para XV años, bodas, bautizos y posadas. Puro HTML, CSS y JavaScript: no hay que instalar nada ni compilar.

| Carpeta | Evento |
|---|---|
| `xv-valentina/` | XV años |
| `boda-mariana-y-diego/` | Boda |
| `bautizo-santiago/` | Bautizo |
| `posada-familia-montes/` | Posada navideña |

`index.html` es el catálogo con los cuatro demos. `css/base.css` y `js/invitacion.js` son compartidos por todas.

## Qué trae cada invitación

- Portada con botón "Abrir invitación" (ese clic es lo que permite que suene la música; los navegadores bloquean el autoplay)
- Música de fondo: pon la canción como `musica.mp3` dentro de la carpeta del evento. Si no hay archivo, el botón de música no aparece
- Cuenta regresiva y botón para agregar a Google Calendar
- Lugares con mapa de Google y botones para Google Maps y Waze
- Itinerario, código de vestimenta y colores reservados
- Mesa de regalos, lluvia de sobres y botón para copiar la CLABE
- Pase personalizado y confirmación por WhatsApp

## Hacer una invitación nueva

1. Copia la carpeta del demo que más se parezca y renómbrala, por ejemplo `xv-camila/`.
2. En su `index.html`, edita los datos de la etiqueta `<body>`:
   - `data-evento`: cómo se llama el evento en el mensaje de WhatsApp ("los XV años de Camila")
   - `data-fecha`: fecha y hora con zona horaria, por ejemplo `2027-05-08T19:00:00-06:00` (`-06:00` es el centro de México; Quintana Roo es `-05:00`, Baja California `-08:00` o `-07:00` en verano)
   - `data-duracion`: cuántas horas dura, para el calendario
   - `data-lugar`: dirección para el calendario
   - `data-whatsapp`: número que recibe las confirmaciones, con 52 al inicio (ejemplo `525512345678`)
   - `data-pases`: lugares por defecto si el link no trae un número
3. Cambia los textos, nombres, horarios y direcciones en el HTML. Los colores y fuentes están al inicio, en `:root`.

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

No necesitas un dominio por evento. Opciones gratis, de la más simple a la más pro:

1. **GitHub Pages (gratis).** Activa Pages en este repositorio y cada carpeta queda como un link propio:
   `https://TU-USUARIO.github.io/invitaciones-web/xv-camila/`
   Para un cliente nuevo solo agregas una carpeta y haces push. Limitación: en cuentas gratis el repositorio tiene que ser público.
2. **Cloudflare Pages o Netlify (gratis).** Un proyecto por cliente te da un subdominio con su nombre, sin comprar nada:
   `https://xv-camila.pages.dev` o `https://boda-mariana-y-diego.netlify.app`
   Funcionan con repositorios privados. Netlify también tiene "Netlify Drop": arrastras la carpeta y te da el link.
3. **Un solo dominio para tu negocio** (un `.com` anda por los 10–15 dólares al año) y una carpeta por cliente:
   `https://tunegocio.com/xv-camila/`
   Se ve más profesional y lo pagas una vez para todos tus clientes. Lo conectas a GitHub Pages, Cloudflare Pages o Netlify.

Mi recomendación para empezar: GitHub Pages con carpetas por cliente, y cuando tengas varios clientes, comprar un dominio para tu marca.

## Antes de entregar una invitación

- Cambia el número de WhatsApp (los demos traen uno falso, `520000000000`).
- Para que WhatsApp muestre una foto al compartir el link, agrega en el `<head>`:
  `<meta property="og:image" content="https://tusitio.com/xv-camila/portada.jpg">` (tiene que ser link completo, no ruta relativa).
- Las páginas llevan `noindex` para que Google no las muestre en búsquedas, pero cualquiera con el link las puede ver. Si el repositorio es público, también se ven los nombres, direcciones y datos bancarios en GitHub.

## Ideas para la siguiente versión

- Guardar las confirmaciones en una hoja de Google Sheets en vez de (o además de) WhatsApp
- Galería de fotos de la quinceañera o de los novios
- QR en el pase para revisar la entrada
