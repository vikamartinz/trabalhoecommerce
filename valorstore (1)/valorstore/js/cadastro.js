

function showError(inputId, errId) {
  const input = document.getElementById(inputId);
  const err   = document.getElementById(errId);
  if (input) input.classList.add('error');
  if (err)   err.classList.add('visible');
}

function clearError(inputId, errId) {
  const input = document.getElementById(inputId);
  const err   = document.getElementById(errId);
  if (input) input.classList.remove('error');
  if (err)   err.classList.remove('visible');
}


}


function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function validarIdade(dataNasc) {
  if (!dataNasc) return false;
  const hoje   = new Date();
  const nasc   = new Date(dataNasc);
  const anos   = hoje.getFullYear() - nasc.getFullYear();
  const m      = hoje.getMonth() - nasc.getMonth();
  return anos > 13 || (anos === 13 && m >= 0);
}



document.getElementById('cpf').addEventListener('input', function () {
  this.value = formatarCPF(this.value);
});

document.getElementById('cep').addEventListener('input', function () {
  this.value = formatarCEP(this.value);
});


const campos = ['nome', 'username', 'email', 'cpf', 'senha', 'confirma-senha', 'nascimento', 'rank', 'cep'];
campos.forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('input', () => {
      const errId = id === 'confirma-senha' ? 'confirma-err'
                  : id === 'nascimento'     ? 'nasc-err'
                  : id + '-err';
      clearError(id, errId);
    });
  }
});

// --- Submit ---

document.getElementById('cadastro-form').addEventListener('submit', function (e) {
  e.preventDefault();

  let valido = true;

  // Nome
  const nome = document.getElementById('nome').value.trim();
  if (nome.length < 3 || !nome.includes(' ')) {
    showError('nome', 'nome-err');
    valido = false;
  } else {
    clearError('nome', 'nome-err');
  }

  // Username / nick
  const username = document.getElementById('username').value.trim();
  if (username.length < 3) {
    showError('username', 'username-err');
    valido = false;
  } else {
    clearError('username', 'username-err');
  }


  const email = document.getElementById('email').value.trim();
  if (!validarEmail(email)) {
    showError('email', 'email-err');
    valido = false;
  } else {
    clearError('email', 'email-err');
  }


  const cpf = document.getElementById('cpf').value;
  if (!validarCPF(cpf)) {
    showError('cpf', 'cpf-err');
    valido = false;
  } else {
    clearError('cpf', 'cpf-err');
  }

 
  const senha = document.getElementById('senha').value;
  if (senha.length < 8) {
    showError('senha', 'senha-err');
    valido = false;
  } else {
    clearError('senha', 'senha-err');
  }


  const confirma = document.getElementById('confirma-senha').value;
  if (confirma !== senha) {
    showError('confirma-senha', 'confirma-err');
    valido = false;
  } else {
    clearError('confirma-senha', 'confirma-err');
  }


  const nasc = document.getElementById('nascimento').value;
  if (!validarIdade(nasc)) {
    showError('nascimento', 'nasc-err');
    valido = false;
  } else {
    clearError('nascimento', 'nasc-err');
  }

  const rank = document.getElementById('rank').value;
  if (!rank) {
    showError('rank', 'rank-err');
    valido = false;
  } else {
    clearError('rank', 'rank-err');
  }

 
  const cep = document.getElementById('cep').value.replace(/\D/g, '');
  if (cep.length !== 8) {
    showError('cep', 'cep-err');
    valido = false;
  } else {
    clearError('cep', 'cep-err');
  }

  const termos    = document.getElementById('termos').checked;
  const termosErr = document.getElementById('termos-err');
  if (!termos) {
    termosErr.style.display = 'block';
    termosErr.classList.add('visible');
    valido = false;
  } else {
    termosErr.style.display = 'none';
    termosErr.classList.remove('visible');
  }

  
  if (valido) {
    document.getElementById('cadastro-form').style.display = 'none';
    const sucesso = document.getElementById('sucesso-msg');
    sucesso.style.display = 'block';
    document.getElementById('sucesso-nome').textContent = nome.split(' ')[0];
    document.querySelector('.login-link').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});
