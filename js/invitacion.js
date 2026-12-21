// Funciones comunes de las invitaciones. Se configuran con atributos data-* en <body>:
// data-evento, data-fecha (con zona horaria), data-duracion (horas), data-lugar, data-whatsapp, data-pases.
(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);
  const body = document.body, d = body.dataset;
  const fecha = new Date(d.fecha);

  // Pase personalizado: invitacion.html?invitado=Familia%20López&pases=4
  const q = new URLSearchParams(location.search);
  const invitado = (q.get('invitado') || '').trim().slice(0, 60);
  const pases = Math.min(20, Math.max(1, parseInt(q.get('pases') || d.pases, 10) || 1));

  // El clic en "Abrir invitación" es lo que deja sonar la música: los navegadores bloquean el autoplay.
  const musica = $('#musica'), btnMusica = $('[data-musica]');
  $('[data-abrir]')?.addEventListener('click', () => {
    body.classList.add('abierta');
    musica?.play().catch(() => {});
  });
  if (musica && btnMusica) {
    const sinMusica = () => { btnMusica.hidden = true; }; // si no hay archivo de música, no se muestra el botón
    if (musica.error) sinMusica();
    musica.addEventListener('error', sinMusica);
    musica.addEventListener('play', () => btnMusica.setAttribute('aria-pressed', 'true'));
    musica.addEventListener('pause', () => btnMusica.setAttribute('aria-pressed', 'false'));
    btnMusica.addEventListener('click', () => (musica.paused ? musica.play().catch(sinMusica) : musica.pause()));
  }

  // Cuenta regresiva
  const cuenta = $('[data-cuenta]');
  if (cuenta) {
    const tick = () => {
      const s = Math.max(0, Math.floor((fecha - Date.now()) / 1000));
      const v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
      for (const k in v) cuenta.querySelector(`[data-${k}]`).textContent = String(v[k]).padStart(2, '0');
    };
    tick();
    setInterval(tick, 1000);
  }

  // Agregar a Google Calendar
  const utc = t => t.toISOString().replace(/[-:]|\.\d{3}/g, '');
  const fin = new Date(+fecha + (parseFloat(d.duracion) || 5) * 36e5);
  $$('[data-calendario]').forEach(a => {
    a.href = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
      action: 'TEMPLATE', text: d.evento[0].toUpperCase() + d.evento.slice(1), dates: `${utc(fecha)}/${utc(fin)}`, location: d.lugar || '', details: location.href,
    });
  });

  // Nombre del invitado y lugares reservados (textContent: lo que venga en el link nunca se interpreta como HTML)
  if (invitado) {
    $$('[data-invitado]').forEach(e => { e.textContent = invitado; });
    $$('[data-num-pases]').forEach(e => { e.textContent = `${pases} ${pases === 1 ? 'persona' : 'personas'}`; });
    $('[data-pase]')?.removeAttribute('hidden');
  }

  // Confirmación por WhatsApp
  const form = $('[data-rsvp]');
  if (form) {
    const f = form.elements;
    for (let i = 1; i <= pases; i++) f.asistentes.add(new Option(i, i));
    f.nombre.value = invitado;
    form.addEventListener('change', () => { f.asistentes.closest('label').hidden = f.asiste.value === 'no'; });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const mensaje = f.mensaje.value.trim();
      const texto = [
        `Hola, esta es mi confirmación para ${d.evento}.`,
        `Nombre: ${f.nombre.value.trim()}`,
        f.asiste.value === 'si'
          ? `Asistencia: sí, ${f.asistentes.value} de ${pases} ${pases === 1 ? 'lugar' : 'lugares'}`
          : 'Asistencia: no podré ir',
        mensaje && `Mensaje: ${mensaje}`,
      ].filter(Boolean).join('\n');
      window.open(`https://wa.me/${d.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
    });
  }

  // Copiar CLABE u otros datos
  $$('[data-copiar]').forEach(b => b.addEventListener('click', () => {
    navigator.clipboard?.writeText(b.dataset.copiar).then(() => { b.textContent = 'Copiado'; });
  }));

  // Partículas decorativas
  $$('[data-particulas]').forEach(c => {
    for (let i = 0; i < +c.dataset.particulas; i++) {
      const p = document.createElement('i');
      p.style.cssText = `--x:${Math.random() * 100}%;--t:${7 + Math.random() * 9}s;--r:${-Math.random() * 16}s;--s:${0.4 + Math.random() * 0.9}`;
      c.append(p);
    }
  });
})();
