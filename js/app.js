// Roteiro 02 — jQuery, Manipulação do DOM & LocalStorage
$(document).ready(function () {
  const CHAVE = 'lista_clientes';
  let clientes = carregarClientes();

  // ---------- Persistência (Exemplo 11) ----------
  function carregarClientes() {
    try {
      return JSON.parse(localStorage.getItem(CHAVE)) || [];
    } catch (e) {
      return [];
    }
  }

  function salvarClientes() {
    localStorage.setItem(CHAVE, JSON.stringify(clientes));
  }

  // Evita injeção de HTML ao montar as linhas
  function escapar(texto) {
    return $('<div>').text(texto).html();
  }

  // ---------- DOM dinâmico (Exemplo 10) ----------
  function criarLinha(cliente) {
    return $(
      '<tr data-id="' + cliente.id + '">' +
        '<td class="col-nome">' + escapar(cliente.nome) + '</td>' +
        '<td>' + escapar(cliente.email) + '</td>' +
        '<td class="text-end">' +
          '<button class="btn btn-sm btn-outline-danger btn-remover" title="Remover">' +
            '<i class="bi bi-trash"></i> Remover</button>' +
        '</td>' +
      '</tr>'
    );
  }

  function atualizarContador() {
    $('#contador').text(clientes.length);
    $('#lista-vazia').toggle(clientes.length === 0);
  }

  function renderizarTabela() {
    $('#tabela-corpo').empty();
    clientes.forEach(function (c) {
      $('#tabela-corpo').append(criarLinha(c));
    });
    atualizarContador();
    aplicarFiltro();
  }

  // ---------- Feedback visual (Exemplos 7 e 8) ----------
  function mostrarMensagem(html, tipo) {
    const $caixa = $('#caixa-mensagem');
    $caixa
      .removeClass('d-none alert-info alert-success alert-danger')
      .addClass('alert-' + tipo)
      .html(html)
      .hide()
      .slideDown(400)
      .fadeOut(150).fadeIn(150).fadeOut(150).fadeIn(150);

    // Troca dinâmica de estilos com .css()
    const cor = tipo === 'success' ? '#198754' : '#dc3545';
    $caixa.css({ 'border-left': '6px solid ' + cor, 'font-weight': '500' });
    $('#form-cadastro').css('background-color', tipo === 'success' ? '#f0fff4' : '#fff5f5');
  }

  // ---------- Evento de submissão (Exemplo 6) ----------
  $('#form-cadastro').on('submit', function (e) {
    e.preventDefault();
    const nome = $('#input-nome').val().trim();
    const email = $('#input-email').val().trim();
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!nome || !emailValido) {
      mostrarMensagem('<i class="bi bi-x-circle-fill me-1"></i> Informe um nome e um e-mail válido.', 'danger');
      return;
    }

    const cliente = { id: Date.now().toString(), nome: nome, email: email };
    clientes.push(cliente);
    salvarClientes();

    const $linha = criarLinha(cliente).hide();
    $('#tabela-corpo').append($linha);
    $linha.fadeIn(400);
    atualizarContador();
    aplicarFiltro();

    mostrarMensagem('<i class="bi bi-check-circle-fill me-1"></i> Cliente <strong>' +
      escapar(nome) + '</strong> cadastrado com sucesso!', 'success');
    this.reset();
    $('#input-nome').trigger('focus');
  });

  // ---------- Remoção com delegação de evento ----------
  $('#tabela-corpo').on('click', '.btn-remover', function () {
    const $tr = $(this).closest('tr');
    const id = $tr.data('id').toString();
    clientes = clientes.filter(function (c) { return c.id !== id; });
    salvarClientes();
    $tr.fadeOut(300, function () {
      $(this).remove();
      atualizarContador();
    });
  });

  // ---------- Efeitos de deslizamento (Exemplo 9) ----------
  $('#btn-toggle-ajuda').click(function () {
    $('#painel-ajuda').slideToggle(300);
  });

  // ---------- Desafio extra: filtro em tempo real ----------
  function aplicarFiltro() {
    const termo = ($('#filtro-nome').val() || '').toLowerCase().trim();
    $('#tabela-corpo tr').each(function () {
      const nome = $(this).find('.col-nome').text().toLowerCase();
      $(this).toggle(nome.indexOf(termo) !== -1);
    });
  }

  $('#filtro-nome').on('input', aplicarFiltro);

  // Restaura os dados salvos ao abrir/recarregar a página (F5)
  renderizarTabela();
});
