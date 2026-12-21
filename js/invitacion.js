// Funciones comunes de las invitaciones. Se configuran con atributos data-* en <body>:
// data-evento, data-fecha (con zona horaria), data-duracion (horas), data-lugar, data-whatsapp, data-pases,
// data-espera (milisegundos que dura la animación de abrir; opcional),
// data-sheets (link del Apps Script que guarda confirmaciones en Google Sheets; opcional).
(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);
  const body = document.body, d = body.dataset;
  const fecha = new Date(d.fecha);
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Pase personalizado: invitacion.html?invitado=Familia%20López&pases=4
  const q = new URLSearchParams(location.search);
  const invitado = (q.get('invitado') || '').trim().slice(0, 60);
  const pases = Math.min(20, Math.max(1, parseInt(q.get('pases') || d.pases, 10) || 1));

  // Ráfaga de confeti con los colores de la variable CSS --rafaga
  const rafaga = (x = innerWidth / 2, y = innerHeight / 2, n = 80) => {
    if (quieto) return;
    const colores = getComputedStyle(body).getPropertyValue('--rafaga').split(',').map(c => c.trim()).filter(Boolean);
    const capa = document.createElement('div');
    capa.className = 'rafaga';
    capa.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i'), a = Math.random() * Math.PI * 2, r = 90 + Math.random() * 240;
      p.style.cssText = `left:${x}px;top:${y}px;background:${colores[i % colores.length] || '#fff'};--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r - 140}px;--g:${260 + Math.random() * 320}px;--rot:${Math.random() * 900 - 450}deg;--dl:${Math.random() * 0.12}s`;
      capa.append(p);
    }
    body.append(capa);
    setTimeout(() => capa.remove(), 3000);
  };

  // Abrir: el sobre (o la piñata) se anima con la clase "abriendo" y luego se quita la portada.
  // Ese clic también es lo que deja sonar la música: los navegadores bloquean el autoplay.
  const musica = $('#musica'), btnMusica = $('[data-musica]');
  $$('[data-abrir]').forEach(b => b.addEventListener('click', () => {
    if (body.classList.contains('abriendo')) return;
    body.classList.add('abriendo');
    musica?.play().catch(() => {});
    setTimeout(() => { body.classList.add('abierta'); rafaga(); }, quieto ? 0 : +d.espera || 1900);
  }));
  if (musica && btnMusica) {
    const sinMusica = () => { btnMusica.hidden = true; }; // si no hay archivo de música, no se muestra el botón
    if (musica.error) sinMusica();
    musica.addEventListener('error', sinMusica);
    musica.addEventListener('play', () => btnMusica.setAttribute('aria-pressed', 'true'));
    musica.addEventListener('pause', () => btnMusica.setAttribute('aria-pressed', 'false'));
    btnMusica.addEventListener('click', () => (musica.paused ? musica.play().catch(sinMusica) : musica.pause()));
  }

  // Cuenta regresiva (cada número que cambia "salta")
  const cuenta = $('[data-cuenta]');
  if (cuenta) {
    const tick = () => {
      const s = Math.max(0, Math.floor((fecha - Date.now()) / 1000));
      const v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
      for (const k in v) {
        const el = cuenta.querySelector(`[data-${k}]`), t = String(v[k]).padStart(2, '0');
        if (el.textContent === t) continue;
        el.textContent = t;
        el.classList.remove('cambia');
        void el.offsetWidth; // reinicia la animación
        el.classList.add('cambia');
      }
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
      const si = f.asiste.value === 'si', mensaje = f.mensaje.value.trim();
      const texto = [
        `Hola, esta es mi confirmación para ${d.evento}.`,
        `Nombre: ${f.nombre.value.trim()}`,
        si ? `Asistencia: sí, ${f.asistentes.value} de ${pases} ${pases === 1 ? 'lugar' : 'lugares'}` : 'Asistencia: no podré ir',
        mensaje && `Mensaje: ${mensaje}`,
      ].filter(Boolean).join('\n');
      // Plan Premium: también se guarda en la hoja de Google del cliente (apps-script/confirmaciones.gs)
      if (d.sheets) navigator.sendBeacon(d.sheets, new URLSearchParams({
        nombre: f.nombre.value.trim(), asistencia: si ? 'sí' : 'no', personas: si ? f.asistentes.value : 0,
        invitado, pases, mensaje,
      }));
      window.open(`https://wa.me/${d.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
      if (si) {
        const r = e.submitter?.getBoundingClientRect();
        rafaga(r ? r.left + r.width / 2 : undefined, r ? r.top : undefined, 60);
      }
    });
  }

  // Copiar CLABE u otros datos
  $$('[data-copiar]').forEach(b => b.addEventListener('click', () => {
    navigator.clipboard?.writeText(b.dataset.copiar).then(() => { b.textContent = 'Copiado'; });
  }));

  // Partículas decorativas que caen
  $$('[data-particulas]').forEach(c => {
    for (let i = 0; i < +c.dataset.particulas; i++) {
      const p = document.createElement('i');
      p.style.cssText = `--x:${Math.random() * 100}%;--t:${7 + Math.random() * 9}s;--r:${-Math.random() * 16}s;--s:${0.4 + Math.random() * 0.9}`;
      c.append(p);
    }
  });

  // Las secciones aparecen al bajar; el índice --n escalona a los hijos
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visto');
      io.unobserve(e.target);
    }), { threshold: 0.12 });
    $$('main > section, main > .adorno, footer').forEach(s => {
      s.classList.add('revela');
      [...s.children].forEach((c, i) => c.style.setProperty('--n', i));
      io.observe(s);
    });
    $$('.itinerario').forEach(l => [...l.children].forEach((c, i) => c.style.setProperty('--k', i)));
  }

  // Galería: avanza sola hasta que la tocan; al tocar una foto se ve en grande
  const visor = document.createElement('dialog');
  visor.className = 'visor';
  visor.innerHTML = '<img alt="">';
  visor.addEventListener('click', () => visor.close());
  body.append(visor);
  $$('.galeria').forEach(g => {
    let tocada = false;
    g.addEventListener('pointerdown', () => { tocada = true; });
    setInterval(() => {
      if (tocada || quieto || visor.open) return;
      const alFinal = g.scrollLeft + g.clientWidth >= g.scrollWidth - 8;
      g.scrollTo({ left: alFinal ? 0 : g.scrollLeft + g.children[0].offsetWidth, behavior: 'smooth' });
    }, 3200);
    g.querySelectorAll('img').forEach(img => {
      const ver = () => { visor.firstChild.src = img.src; visor.firstChild.alt = img.alt; visor.showModal(); };
      img.tabIndex = 0;
      img.addEventListener('click', ver);
      img.addEventListener('keydown', e => { if (e.key === 'Enter') ver(); });
    });
  });
})();
