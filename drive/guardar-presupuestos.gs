// ServDigiMed · Guarda en tu Drive la copia en PDF y PNG de cada presupuesto de la calculadora.
// Pega este código en script.google.com con la cuenta de Google donde quieres la carpeta.
const CLAVE = '__CLAVE__';            // la misma clave que aparece en la calculadora (Ajustes)
const CARPETA = 'Presupuestos ServDigiMed';

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.key !== CLAVE) return out({ ok: false, error: 'La clave no coincide' });
    const it = DriveApp.getFoldersByName(CARPETA);
    const carpeta = it.hasNext() ? it.next() : DriveApp.createFolder(CARPETA);
    if (d.test) return out({ ok: true, folder: carpeta.getUrl() });
    const nombre = String(d.name || 'Presupuesto').replace(/[\\/:*?"<>|]/g, '-').slice(0, 120);
    const files = [];
    [['pdf', 'application/pdf'], ['png', 'image/png']].forEach(function (x) {
      if (!d[x[0]]) return;
      const fn = nombre + '.' + x[0];
      const viejos = carpeta.getFilesByName(fn);
      while (viejos.hasNext()) viejos.next().setTrashed(true);   // reemplaza la versión anterior
      const blob = Utilities.newBlob(Utilities.base64Decode(d[x[0]]), x[1], fn);
      files.push(carpeta.createFile(blob).getUrl());
    });
    return out({ ok: true, folder: carpeta.getUrl(), files: files });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
