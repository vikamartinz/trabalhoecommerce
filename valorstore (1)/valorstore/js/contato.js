

function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showErr(id, errId) {
  const el  = document.getElementById(id);
  const err = document.getElementById(errId);
  if (el)  el.classList.add('error');
  if (err) err.classList.add('visible');
}

function clearErr(id, errId) {
  const el  = document.getElementById(id);
  const err = document.getElementById(errId);
  if (el)  el.classList.remove('error');
  if (err) err.classList.remove('visible');
}

document.getElementById('contato-form').addEventListener('submit', function (e) {
  e.preventDefault();
  let ok = true;

  const nome    = document.getElementById('c-nome').value.trim();
  const email   = document.getElementById('c-email').value.trim();
  const assunto = document.getElementById('c-assunto').value;
  const msg     = document.getElementById('c-msg').value.trim();

  if (nome.length < 2) { showErr('c-nome', 'c-nome-err'); ok = false; }
  else clearErr('c-nome', 'c-nome-err');

  if (!validarEmail(email)) { showErr('c-email', 'c-email-err'); ok = false; }
  else clearErr('c-email', 'c-email-err');

  if (!assunto) { showErr('c-assunto', 'c-assunto-err'); ok = false; }
  else clearErr('c-assunto', 'c-assunto-err');

  if (msg.length < 20) { showErr('c-msg', 'c-msg-err'); ok = false; }
  else clearErr('c-msg', 'c-msg-err');

  if (ok) {
    document.getElementById('contato-form').style.display = 'none';
    document.getElementById('contato-sucesso').style.display = 'flex';
  }
});


['c-nome','c-email','c-assunto','c-msg'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', () => clearErr(id, id + '-err'));
});
