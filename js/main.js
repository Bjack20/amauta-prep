/* main.js: formulario, catálogo (fetch + filtro) y lightbox */
const $ = (s, r = document) => r.querySelector(s);
const CAT_IMG = { 'Ciclos regulares': 'cat-1', 'Ciclos intensivos': 'cat-2', 'Reforzamiento': 'cat-3', 'Simulacros y asesoría': 'cat-4' };
const REGLAS = {
  dni: [/^\d{8}$/, 'Ingresa un DNI de 8 dígitos.'],
  celular: [/^9\d{8}$/, 'Ingresa 9 dígitos que empiecen con 9.'],
  correo: [/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, 'Ingresa un correo con formato válido.']
};

function validarCampo(el) {
  const v = el.value.trim();
  let msg = '';
  if (el.required && !v) msg = 'Este campo es obligatorio.';
  else if (REGLAS[el.name] && !REGLAS[el.name][0].test(v)) msg = REGLAS[el.name][1];
  el.classList.toggle('is-invalid', !!msg);
  el.classList.toggle('is-valid', !msg);
  el.setAttribute('aria-invalid', msg ? 'true' : 'false');
  const fb = $('#e-' + el.id);
  if (fb) fb.textContent = msg;
  return !msg;
}

function iniciarFormulario() {
  const form = $('#form-pre');
  const ciclo = new URLSearchParams(location.search).get('ciclo');
  if (ciclo && $('#ciclo option[value="' + ciclo + '"]')) $('#ciclo').value = ciclo;
  form.querySelectorAll('input,select').forEach(el => el.addEventListener('blur', () => validarCampo(el)));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const campos = [...form.querySelectorAll('input,select')];
    const malos = campos.filter(el => !validarCampo(el));
    const estado = $('#estado');
    if (malos.length) {
      estado.className = 'alert alert-danger';
      estado.textContent = `Corrige ${malos.length} campo(s) para continuar.`;
      malos[0].focus();
      return;
    }
    estado.className = 'alert alert-success';
    estado.textContent = 'Prematrícula enviada (simulación). Gracias, te contactaremos pronto.';
    form.reset();
    campos.forEach(el => el.classList.remove('is-valid'));
  });
}

async function iniciarCatalogo() {
  let datos;
  try {
    const r = await fetch('data/productos.json');
    if (!r.ok) throw new Error(r.status);
    datos = await r.json();
  } catch (e) { $('#error').hidden = false; return; }
  const selCat = $('#f-cat'), selTurno = $('#f-turno');
  [...new Set(datos.map(d => d.categoria))].forEach(c => selCat.append(new Option(c, c)));
  const pintar = () => {
    const lista = datos.filter(d => (!selCat.value || d.categoria === selCat.value) &&
      (!selTurno.value || d.turno === selTurno.value || d.turno === 'Todos'));
    const cont = $('#lista');
    cont.replaceChildren();
    lista.forEach(d => {
      const col = document.createElement('div'); col.className = 'col-md-6 col-lg-4';
      const card = document.createElement('article'); card.className = 'card h-100';
      const im = document.createElement('img'); im.className = 'card-img-top'; im.src = 'img/' + (CAT_IMG[d.categoria] || 'cat-1') + '.svg'; im.alt = ''; im.width = 400; im.height = 200; im.loading = 'lazy'; card.append(im);
      const body = document.createElement('div'); body.className = 'card-body d-flex flex-column';
      const h = document.createElement('h2'); h.className = 'h5'; h.textContent = d.nombre;
      const badge = document.createElement('p'); badge.className = 'small mb-2'; badge.textContent = `${d.categoria} · ${d.turno} · ${d.duracion}`;
      const p = document.createElement('p'); p.textContent = d.descripcion;
      const pr = document.createElement('p'); pr.className = 'precio mt-auto'; pr.textContent = 'S/ ' + d.precio;
      const a = document.createElement('a'); a.className = 'btn btn-accion'; a.href = 'contacto.html?ciclo=' + encodeURIComponent(d.id); a.textContent = 'Prematrícula';
      body.append(h, badge, p, pr, a); card.append(body); col.append(card); cont.append(col);
    });
    $('#conteo').textContent = `${lista.length} resultado(s)`;
  };
  selCat.addEventListener('change', pintar);
  selTurno.addEventListener('change', pintar);
  pintar();
}

function iniciarLightbox() {
  const modal = new bootstrap.Modal($('#lightbox'));
  const btns = [...document.querySelectorAll('.mosaico .foto')];
  let i = 0;
  const mostrar = n => { i = (n + btns.length) % btns.length; $('#lb-t').textContent = btns[i].dataset.cap; const im = btns[i].querySelector('img'); $('#lb-img').src = im.src; $('#lb-img').alt = im.alt; };
  btns.forEach((b, n) => b.addEventListener('click', () => { mostrar(n); modal.show(); }));
  $('#lb-prev').addEventListener('click', () => mostrar(i - 1));
  $('#lb-next').addEventListener('click', () => mostrar(i + 1));
  $('#lightbox').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') mostrar(i - 1); if (e.key === 'ArrowRight') mostrar(i + 1); });
}
