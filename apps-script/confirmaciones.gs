// Guarda las confirmaciones de una invitación en esta hoja de Google (plan Premium).
// Una hoja por evento. Cómo instalarlo: README.md, sección "Resumen de confirmaciones".

function doPost(e) {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  const hoja = libro.getSheetByName('Confirmaciones') || preparar_(libro);
  const p = e.parameter;
  // Lo que llega viene de cualquier persona con el link: se recorta y no se deja escribir fórmulas
  const limpio = v => { v = String(v ?? '').slice(0, 300); return /^[=+\-@]/.test(v) ? "'" + v : v; };
  const numero = v => Math.min(20, Math.max(0, parseInt(v, 10) || 0));
  hoja.appendRow([new Date(), limpio(p.nombre), p.asistencia === 'sí' ? 'sí' : 'no', numero(p.personas),
    limpio(p.invitado), numero(p.pases), limpio(p.mensaje)]);
  return ContentService.createTextOutput('ok');
}

function preparar_(libro) {
  // shortcut: si las dos primeras confirmaciones llegan al mismo segundo, la segunda falla al crear la pestaña;
  // por eso el README pide mandar una de prueba al instalar. Si algún día pasa, usar LockService.
  const hoja = libro.insertSheet('Confirmaciones', 0);
  hoja.appendRow(['Fecha', 'Nombre', '¿Viene?', 'Personas', 'Link de', 'Lugares', 'Mensaje']);
  hoja.setFrozenRows(1);
  const resumen = libro.insertSheet('Resumen', 0);
  resumen.getRange('A1:B4').setValues([
    ['Respuestas', '=COUNTA(Confirmaciones!B2:B)'],
    ['Dijeron que sí', '=COUNTIF(Confirmaciones!C2:C,"sí")'],
    ['Personas que vienen', '=SUM(Confirmaciones!D2:D)'],
    ['No podrán ir', '=COUNTIF(Confirmaciones!C2:C,"no")'],
  ]);
  return hoja;
}
