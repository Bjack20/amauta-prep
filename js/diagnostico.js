/* diagnostico.js: lógica pura (sin DOM) + interfaz */
const CICLOS = { c1: 'Ciclo regular Mañana (4 meses)', c4: 'Intensivo verano (2 meses)', c5: 'Intensivo de ingreso (1 mes)' };

function calcularPuntaje(respuestas, preguntas) {
  return preguntas.reduce((t, p, i) => t + (respuestas[i] === p.correcta ? 1 : 0), 0);
}
function recomendarCiclo(puntaje) {
  const id = puntaje <= 1 ? 'c1' : puntaje <= 3 ? 'c4' : 'c5';
  return { id, nombre: CICLOS[id] };
}
if (typeof module !== 'undefined') module.exports = { calcularPuntaje, recomendarCiclo };

(async function () {
  if (typeof document === 'undefined') return;
  const cont = document.getElementById('preguntas');
  if (!cont) return;
  let preguntas;
  try { preguntas = await (await fetch('data/preguntas.json')).json(); }
  catch (e) { cont.textContent = 'No se pudo cargar el test. Intenta de nuevo más tarde.'; return; }
  preguntas.forEach((p, i) => {
    const fs = document.createElement('fieldset');
    const lg = document.createElement('legend'); lg.textContent = `${i + 1}. ${p.pregunta}`; fs.append(lg);
    p.opciones.forEach((o, j) => {
      const d = document.createElement('div'); d.className = 'form-check';
      const inp = document.createElement('input'); inp.type = 'radio'; inp.name = 'q' + i; inp.id = `q${i}o${j}`; inp.value = j; inp.className = 'form-check-input';
      const lb = document.createElement('label'); lb.htmlFor = inp.id; lb.className = 'form-check-label'; lb.textContent = o;
      d.append(inp, lb); fs.append(d);
    });
    cont.append(fs);
  });
  document.getElementById('form-diag').addEventListener('submit', e => {
    e.preventDefault();
    const resp = preguntas.map((_, i) => { const c = document.querySelector(`input[name="q${i}"]:checked`); return c ? +c.value : null; });
    const aviso = document.getElementById('diag-aviso');
    aviso.hidden = !resp.includes(null);
    if (!aviso.hidden) return;
    const pts = calcularPuntaje(resp, preguntas), rec = recomendarCiclo(pts);
    const out = document.getElementById('resultado');
    out.replaceChildren();
    const p = document.createElement('p'); p.className = 'fw-semibold mb-2';
    p.textContent = `Obtuviste ${pts} de ${preguntas.length}. Te recomendamos: ${rec.nombre}.`;
    const a = document.createElement('a'); a.className = 'btn btn-accion'; a.href = 'contacto.html?ciclo=' + rec.id; a.textContent = 'Prematricularme en este ciclo';
    out.append(p, a);
  });
})();
