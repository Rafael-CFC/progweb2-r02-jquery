# Roteiro 02 — jQuery, Manipulação do DOM & LocalStorage

**Programação para a Internet 2 (ProgWeb 2)** · CST em Sistemas para a Internet · IFSC Câmpus Garopaba
Estudante: Rafael Bittencourt Fenianos · Prof. André Moraes

## Objetivo
Transformar o layout estático do Roteiro 01 em uma aplicação dinâmica de **Cadastro de Clientes**
com jQuery, mantendo a lógica em um arquivo externo `app.js`.

## Tecnologias
HTML5 · Bootstrap 5.3.3 · Bootstrap Icons · jQuery 3.7.1 (code.jquery.com) · Web Storage API (LocalStorage)

## Funcionalidades implementadas
- jQuery incluído antes de `</body>` e lógica em `js/app.js` iniciada com `$(document).ready()`
- Leitura dos campos com `.val()` e evento `.on('submit')` com `e.preventDefault()` (Exemplo 6)
- Feedback visual: remoção de `.d-none`, `.addClass()`, `.slideDown()` e piscar com `.fadeOut().fadeIn()` (Exemplo 7)
- Troca dinâmica de cores e bordas com `.css()` (Exemplo 8)
- Painel de ajuda retrátil com `.slideToggle()` (`#btn-toggle-ajuda` / `#painel-ajuda`) (Exemplo 9)
- Inserção de linhas com `.append()` e exclusão com `.closest('tr').fadeOut().remove()` (Exemplo 10)
- Persistência em `localStorage` (chave `lista_clientes`) com `JSON.stringify` / `JSON.parse`; dados restaurados ao pressionar F5 (Exemplo 11)
- Desafio extra: filtro por nome em tempo real (`#filtro-nome`, evento `input`)
- Validação simples de nome/e-mail e escape de HTML ao montar as linhas

## Como executar
Abra `index.html` no navegador (ou com o Live Server).

## Demonstração
GitHub Pages: https://rafael-cfc.github.io/progweb2-r02-jquery/

## Estrutura
```
index.html
css/styles.css
js/app.js
```
