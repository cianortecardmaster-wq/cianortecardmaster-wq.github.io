---
layout: post
title: "Clube do Livro: qual será nossa primeira leitura?"
summary: "Conheça os oito candidatos à leitura de fim de ano e vote nos livros que você quer ler."
date: 2026-12-09
author: "Neto"
tags: [Clube do Livro, Literatura]
image: "/assets/img/clube-do-livro/capa.webp"
image_alt: "Capas dos oito livros candidatos à leitura de fim de ano"
permalink: /blog/clube-do-livro-enquete/
tally_url: "https://tally.so/r/Z9Np4v"
---

<link rel="stylesheet" href="{{ '/assets/css/clube-do-livro.css' | relative_url }}?v=2">

<div id="ccm-book-poll" class="ccm-book-poll" data-tally-url="{{ page.tally_url | escape }}" data-covers-path="{{ '/assets/img/clube-do-livro/' | relative_url }}">
  <p>Veja as fichas e marque os livros que você quer ler. Você pode escolher mais de um.</p>

  <div id="ccm-poll-progress" class="progress">
    <div class="progress-label"><strong id="ccm-poll-step-label" aria-live="polite">Livro 1 de 8</strong><span id="ccm-poll-count" aria-live="polite">0 escolhidos</span></div>
    <progress id="ccm-poll-step-bar" aria-label="Progresso da votação" max="8" value="1"></progress>
  </div>
  <section class="panel" id="ccm-poll-book-panel" aria-labelledby="ccm-poll-book-title">
    <div class="book">
      <img class="cover" id="ccm-poll-cover" width="240" height="360" alt="">
      <div>
        <p class="genre" id="ccm-poll-genre"></p>
        <h2 id="ccm-poll-book-title" tabindex="-1"></h2>
        <p class="author" id="ccm-poll-author"></p>
        <p class="meta" id="ccm-poll-meta"></p>
      </div>
      <p class="synopsis" id="ccm-poll-synopsis"></p>
      <p class="award" id="ccm-poll-award" hidden></p>
    </div>
    <label class="choice"><input id="ccm-poll-choice" type="checkbox"> Quero ler este livro</label>
  </section>
  <section class="panel review" id="ccm-poll-review" aria-labelledby="ccm-poll-review-title" hidden>
    <h2 id="ccm-poll-review-title" tabindex="-1">Seus livros escolhidos</h2>
    <ul id="ccm-poll-selected-list"></ul>
    <p id="ccm-poll-empty" hidden>Volte a qualquer ficha e marque pelo menos um livro.</p>
    <div id="ccm-poll-tally-confirmation" hidden>
      <iframe class="ccm-tally-frame" id="ccm-poll-tally-frame" title="Enviar votos pelo Tally"></iframe>
      <p class="note"><a class="ccm-tally-link" id="ccm-poll-tally-link" target="_blank" rel="noopener noreferrer">Abrir formulário em outra aba</a></p>
    </div>
  </section>
  <div class="actions" id="ccm-poll-navigation">
    <button id="ccm-poll-back" type="button">Voltar</button>
    <button class="primary" id="ccm-poll-next" type="button">Próximo livro</button>
  </div>
  <noscript>Ative o JavaScript para testar a votação.</noscript>

</div>

<script defer src="{{ '/assets/js/clube-do-livro.js' | relative_url }}"></script>
