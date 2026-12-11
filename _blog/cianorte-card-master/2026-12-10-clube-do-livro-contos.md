---
layout: post
title: "Clube do Livro – votação de contos"
summary: "Conheça os 15 contos candidatos e vote nos que você quer ler."
date: 2026-12-10
author: "Neto"
tags: [Clube do Livro, Literatura]
permalink: /blog/clube-do-livro-contos/
image: "/assets/img/clube-do-livro-contos/capa.webp"
image_alt: "Capas dos seis livros da votação de contos"
tally_url: "https://tally.so/r/kbYND6"
---


<link rel="stylesheet" href="{{ '/assets/css/clube-do-livro-contos.css' | relative_url }}?v=2">

<div id="ccm-story-poll" class="ccm-book-poll" data-tally-url="{{ page.tally_url | escape }}" data-covers-path="{{ '/assets/img/clube-do-livro-contos/' | relative_url }}">
  <p>Veja as fichas e marque os contos que você quer ler. Você pode votar em mais de um conto. Ao terminar, revise suas escolhas e clique no botão de envio do formulário para registrar o voto.</p>

  <p class="note">
    <label for="ccm-poll-index">Ir direto para um conto</label>
    <select id="ccm-poll-index"></select>
  </p>
  <div id="ccm-poll-progress" class="progress">
    <div class="progress-label"><strong id="ccm-poll-step-label" aria-live="polite">Conto 1 de 15</strong><span id="ccm-poll-count" aria-live="polite">0 escolhidos</span></div>
    <progress id="ccm-poll-step-bar" aria-label="Progresso da votação" max="15" value="1"></progress>
  </div>
  <section class="panel" id="ccm-poll-book-panel" aria-labelledby="ccm-poll-book-title">
    <div class="book">
      <img class="cover" id="ccm-poll-cover" width="240" height="360" alt="">
      <div>
        <p class="genre" id="ccm-poll-genre"></p>
        <h2 id="ccm-poll-book-title" tabindex="-1"></h2>
        <p class="author" id="ccm-poll-author"></p>
        <p class="meta" id="ccm-poll-meta"></p>
        <p class="meta" id="ccm-poll-publication"></p>
        <p class="meta" id="ccm-poll-location"></p>
      </div>
      <p class="synopsis" id="ccm-poll-synopsis"></p>
    </div>
    <label class="choice"><input id="ccm-poll-choice" type="checkbox"> Quero ler este conto</label>
  </section>
  <section class="panel review" id="ccm-poll-review" aria-labelledby="ccm-poll-review-title" hidden>
    <h2 id="ccm-poll-review-title" tabindex="-1">Seus contos escolhidos</h2>
    <ul id="ccm-poll-selected-list"></ul>
    <p id="ccm-poll-empty" hidden>Volte a qualquer ficha e marque pelo menos um conto.</p>
    <div id="ccm-poll-tally-confirmation" hidden>
      <p>Confira sua seleção, informe seu nome ou apelido e clique no botão de envio para registrar o voto.</p>
      <iframe class="ccm-tally-frame" id="ccm-poll-tally-frame" title="Enviar votos pelo Tally"></iframe>
      <p class="note"><a class="ccm-tally-link" id="ccm-poll-tally-link" target="_blank" rel="noopener noreferrer">Abrir formulário em outra aba</a></p>
    </div>
  </section>
  <div class="actions" id="ccm-poll-navigation">
    <button id="ccm-poll-back" type="button">Voltar</button>
    <button class="primary" id="ccm-poll-next" type="button">Próximo conto</button>
  </div>
  <p class="note">Tempos estimados a 220 palavras por minuto. Quando a página impressa não pôde ser confirmada, a ficha indica a posição no sumário digital.</p>
  <noscript>Ative o JavaScript para usar a votação.</noscript>

</div>

<script defer src="{{ '/assets/js/clube-do-livro-contos.js' | relative_url }}?v=3"></script>
