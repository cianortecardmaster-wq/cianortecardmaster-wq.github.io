(() => {
const books = [
  {
    "title": "Cemitério de geladeiras",
    "genre": "Horror e memória",
    "author": "Mariana Enriquez",
    "book": "Um lugar ensolarado para gente sombria",
    "cover": "um-lugar-ensolarado.jpg",
    "metadata": "4.720 palavras aprox. · 22 min de leitura",
    "description": "Um amontoado de geladeiras abandonadas atrai a curiosidade de crianças do bairro. Anos depois, o lugar ainda guarda a lembrança de uma brincadeira que deixou uma pergunta sem resposta.",
    "publication": "Un lugar soleado para gente sombría, Anagrama, 2024",
    "location": "10º conto no sumário do EPUB"
  },
  {
    "title": "Dá para ver na sua cara",
    "author": "Kelly Link",
    "book": "Arrume confusão",
    "cover": "arrume-confusao.jpg",
    "genre": "Horror e reality show",
    "metadata": "10.020 palavras aprox. · 46 min de leitura",
    "description": "Um ator famoso por interpretar um vampiro visita a antiga colega de elenco durante as gravações de um reality de caça a fantasmas. Um caso antigo dá ao reencontro um rumo estranho.",
    "publication": "McSweeney’s nº 48, 2014",
    "location": "p. 35 da edição Tordesilhas · 2º conto"
  },
  {
    "title": "Duas casas",
    "author": "Kelly Link",
    "book": "Arrume confusão",
    "cover": "arrume-confusao.jpg",
    "genre": "Ficção científica e horror",
    "metadata": "6.880 palavras aprox. · 32 min de leitura",
    "description": "Astronautas despertam da animação suspensa e passam o tempo contando histórias de fantasmas. Uma história se encaixa dentro da outra e muda a forma de enxergar quem está a bordo.",
    "publication": "Shadow Show, William Morrow, 2012",
    "location": "p. 227 da edição Tordesilhas · 8º conto"
  },
  {
    "title": "Entenda",
    "author": "Ted Chiang",
    "book": "História da sua vida e outros contos",
    "cover": "historia-da-sua-vida.jpg",
    "genre": "Ficção científica",
    "metadata": "13.610 palavras aprox. · 62 min de leitura",
    "description": "Um tratamento experimental aumenta a inteligência de um homem. Conforme sua percepção se expande, ele começa a enxergar possibilidades que ninguém à sua volta consegue acompanhar.",
    "publication": "Asimov’s Science Fiction, 1991",
    "location": "2º conto no sumário do EPUB"
  },
  {
    "title": "Exortação",
    "author": "George Saunders",
    "book": "Dez de dezembro",
    "cover": "dez-de-dezembro.jpg",
    "genre": "Sátira em memorando",
    "metadata": "1.900 palavras aprox. · 9 min de leitura",
    "description": "Um chefe escreve à equipe para pedir mais entusiasmo no trabalho. Quanto mais ele insiste no tom motivacional, mais inquietante fica a pergunta sobre o que seus funcionários fazem.",
    "publication": "McSweeney’s nº 4, 2000",
    "location": "p. 81 da edição Companhia das Letras · 5º conto"
  },
  {
    "title": "Expiração",
    "genre": "Ficção científica",
    "author": "Ted Chiang",
    "book": "Expiração",
    "cover": "expiracao.jpg",
    "metadata": "6.720 palavras aprox. · 31 min de leitura",
    "description": "Quando alguns relógios começam a parecer adiantados, um cientista decide investigar a origem da discrepância. Para isso, precisa olhar de perto para o funcionamento do próprio corpo.",
    "publication": "Eclipse Two, 2008 · republicado na Lightspeed em 2014",
    "location": "2º conto no sumário do AZW3"
  },
  {
    "title": "Fuga da Cabeça da Aranha",
    "author": "George Saunders",
    "book": "Dez de dezembro",
    "cover": "dez-de-dezembro.jpg",
    "genre": "Ficção científica",
    "metadata": "8.340 palavras aprox. · 38 min de leitura",
    "description": "Num centro de pesquisa, um participante testa substâncias que mudam suas emoções. Os experimentos deixam cada vez mais incerta a diferença entre sentir, obedecer e escolher.",
    "publication": "The New Yorker, 2010",
    "location": "p. 47 da edição Companhia das Letras · 4º conto"
  },
  {
    "title": "Gostando do que vê: um documentário",
    "author": "Ted Chiang",
    "book": "História da sua vida e outros contos",
    "cover": "historia-da-sua-vida.jpg",
    "genre": "Ficção científica em depoimentos",
    "metadata": "13.040 palavras aprox. · 60 min de leitura",
    "description": "Uma faculdade debate se deve adotar uma tecnologia que impede as pessoas de julgar a beleza dos rostos. Depoimentos de estudantes e especialistas mostram o que está em jogo para cada lado.",
    "publication": "Stories of Your Life and Others, Tor, 2002",
    "location": "8º conto no sumário do EPUB"
  },
  {
    "title": "Identidade secreta",
    "author": "Kelly Link",
    "book": "Arrume confusão",
    "cover": "arrume-confusao.jpg",
    "genre": "Fantasia em forma de carta",
    "metadata": "13.620 palavras aprox. · 62 min de leitura",
    "description": "Uma adolescente tenta escrever uma carta a um homem que conheceu num jogo online. Para explicar o que aconteceu quando resolveu encontrá-lo pessoalmente, ela precisa lidar com tudo o que omitiu sobre si mesma.",
    "publication": "Get in Trouble, Random House, 2015",
    "location": "p. 71 da edição Tordesilhas · 3º conto"
  },
  {
    "title": "Julie",
    "author": "Mariana Enriquez",
    "book": "Um lugar ensolarado para gente sombria",
    "cover": "um-lugar-ensolarado.jpg",
    "genre": "Horror sobrenatural",
    "metadata": "4.020 palavras aprox. · 19 min de leitura",
    "description": "Julie chega à casa da família acompanhada por presenças que só ela percebe. A prima tenta entender o que acontece e percebe que as explicações dos adultos deixam perguntas em aberto.",
    "publication": "Revista Eñe, 2017 · recolhido pela Anagrama em 2024",
    "location": "4º conto no sumário do EPUB"
  },
  {
    "title": "Meus mortos tristes",
    "author": "Mariana Enriquez",
    "book": "Um lugar ensolarado para gente sombria",
    "cover": "um-lugar-ensolarado.jpg",
    "genre": "Horror sobrenatural",
    "metadata": "7.240 palavras aprox. · 33 min de leitura",
    "description": "Emma vê o fantasma da mãe na casa onde cresceu. Enquanto os vizinhos se organizam para enfrentar a violência no bairro, ela tenta decidir até onde está disposta a ir para continuar morando ali.",
    "publication": "Un lugar soleado para gente sombría, Anagrama, 2024",
    "location": "1º conto no sumário do EPUB"
  },
  {
    "title": "Nosso futuro irado",
    "author": "Tony Tulathimutte",
    "book": "Rejeição",
    "cover": "rejeicao.jpg",
    "genre": "Sátira em formato de fórum",
    "metadata": "8.890 palavras aprox. · 41 min de leitura",
    "description": "Num relato que imita um post de Reddit, um empreendedor apresenta sua versão de uma situação que saiu do controle. Quanto mais tenta se justificar, mais revela sobre si mesmo.",
    "publication": "Rejection e Joyland, 2024",
    "location": "4º conto no sumário do EPUB"
  },
  {
    "title": "O feminista",
    "author": "Tony Tulathimutte",
    "book": "Rejeição",
    "cover": "rejeicao.jpg",
    "genre": "Sátira e radicalização online",
    "metadata": "9.720 palavras aprox. · 45 min de leitura",
    "description": "Um homem faz da imagem de aliado parte da própria identidade. À medida que acumula rejeições, suas convicções passam a servir de justificativa para o ressentimento.",
    "publication": "n+1, 2019 · recolhido em Rejection, 2024",
    "location": "1º conto no sumário do EPUB"
  },
  {
    "title": "Semplica girl — Os diários",
    "genre": "Distopia em diário",
    "author": "George Saunders",
    "book": "Dez de dezembro",
    "cover": "dez-de-dezembro.jpg",
    "metadata": "15.440 palavras aprox. · 71 min de leitura",
    "description": "Um pai começa a registrar o cotidiano da família e sonha em dar aos filhos os mesmos luxos que vê nas casas dos vizinhos. As anotações deixam escapar o preço de fazer parte daquele mundo.",
    "publication": "The New Yorker, 2012",
    "location": "p. 105 da edição Companhia das Letras (2014) · 7º conto"
  },
  {
    "title": "Um lugar ensolarado para gente sombria",
    "genre": "Horror e lenda urbana",
    "author": "Mariana Enriquez",
    "book": "Um lugar ensolarado para gente sombria",
    "cover": "um-lugar-ensolarado.jpg",
    "metadata": "6.380 palavras aprox. · 29 min de leitura",
    "description": "Uma jornalista argentina viaja a Los Angeles para investigar o fascínio em torno da morte de Elisa Lam. O que começa como uma reportagem a aproxima de pessoas que esperam entrar em contato com a jovem.",
    "publication": "Un lugar soleado para gente sombría, Anagrama, 2024",
    "location": "6º conto no sumário do EPUB"
  }
];
const poll = document.getElementById('ccm-story-poll');
if (!poll) return;
const byId = id => document.getElementById('ccm-poll-' + id);
const frame = byId('tally-frame');
const selected = new Set();
byId('step-bar').max = books.length;
let step = 0;
const index = byId('index');
books.forEach((book, position) => index.add(new Option(book.title, String(position))));
index.add(new Option('Revisar escolhas', String(books.length)));
index.addEventListener('change', () => {
  step = Number(index.value);
  render();
});

function render(moveFocus = true) {
  const reviewing = step === books.length;
  index.value = String(step);
  byId('book-panel').hidden = reviewing;
  byId('review').hidden = !reviewing;
  byId('back').disabled = step === 0;
  byId('next').hidden = reviewing;
  byId('next').textContent = step === books.length - 1 ? 'Revisar escolhas' : 'Próximo conto';
  byId('step-label').textContent = reviewing ? 'Revisão dos votos' : 'Conto ' + (step + 1) + ' de ' + books.length;
  byId('step-bar').value = Math.min(step + 1, books.length);
  byId('count').textContent = selected.size + (selected.size === 1 ? ' escolhido' : ' escolhidos');

  if (reviewing) {
    const list = byId('selected-list');
    list.replaceChildren();
    books.forEach((book, index) => {
      if (!selected.has(index)) return;
      const item = document.createElement('li');
      item.textContent = book.title;
      list.append(item);
    });
    list.hidden = !selected.size;
    byId('empty').hidden = Boolean(selected.size);
    byId('tally-confirmation').hidden = !selected.size;
    if (selected.size) {
      const url = new URL(poll.dataset.tallyUrl);
      const params = new URLSearchParams({
        contos: Array.from(list.children, item => item.textContent).join(' | ')
      });
      url.search = params.toString();
      byId('tally-link').href = url.href;
      url.pathname = url.pathname.replace('/r/', '/embed/');
      url.searchParams.set('hideTitle', '1');
      frame.src = url.href;
    }
    if (moveFocus) byId('review-title').focus();
    return;
  }

  frame.removeAttribute('src');
  const book = books[step];
  byId('cover').src = poll.dataset.coversPath + book.cover;
  byId('cover').alt = 'Capa de ' + book.book;
  byId('genre').textContent = book.genre;
  byId('book-title').textContent = book.title;
  byId('author').textContent = book.author;
  byId('meta').textContent = book.metadata;
  byId('synopsis').textContent = book.description;
  byId('publication').textContent = 'Saiu em ' + book.publication;
  byId('location').textContent = 'Onde ler: ' + book.book + ' · ' + book.location;
  byId('choice').checked = selected.has(step);
  byId('choice').setAttribute('aria-label', 'Quero ler ' + book.title);
  if (moveFocus) byId('book-title').focus();
}

byId('choice').addEventListener('change', event => {
  if (event.target.checked) selected.add(step);
  else selected.delete(step);
  render(false);
});
byId('next').addEventListener('click', () => {
  if (step >= books.length) return;
  step += 1;
  render();
});
byId('back').addEventListener('click', () => {
  if (step === 0) return;
  step -= 1;
  render();
});
render(false);
})();
