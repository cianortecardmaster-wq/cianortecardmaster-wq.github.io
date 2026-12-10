(() => {

const books = [
  {
    "title": "Sir Gawain e o Cavaleiro Verde",
    "genre": "Lenda arturiana",
    "author": "Anônimo",
    "metadata": "1839 (primeira publicação integral; poema do século XIV) · 168 páginas (edição em português)",
    "description": "Um cavaleiro verde entra em Camelot com um desafio: quem o golpear terá de aceitar o mesmo golpe dali a um ano. Gawain toma o lugar do rei Artur e descobre quanto custa honrar a palavra dada.",
    "award": "",
    "cover": "gawain.jpg"
  },
  {
    "title": "Um ianque na corte do rei Artur",
    "genre": "Sátira e viagem no tempo",
    "author": "Mark Twain",
    "metadata": "1889 · 208 páginas (Coleção Calouro, adaptação de Carlos Heitor Cony; capa inglesa de 1889)",
    "description": "Um americano do século XIX acorda na Inglaterra do rei Artur. Armado com seu conhecimento de tecnologia, ele tenta modernizar Camelot e bate de frente com os costumes da corte.",
    "award": "",
    "cover": "ianque.jpg"
  },
  {
    "title": "O feiticeiro de Terramar",
    "genre": "Fantasia épica",
    "author": "Ursula K. Le Guin",
    "metadata": "1968 · 176 páginas (Arqueiro)",
    "description": "Ged tem talento para a magia e pressa para prová-lo. Depois de libertar uma sombra que passa a persegui-lo, o jovem feiticeiro precisa atravessar o arquipélago de Terramar para enfrentá-la.",
    "award": "Vencedor do Boston Globe–Horn Book Award (1969) e do Lewis Carroll Shelf Award (1979).",
    "cover": "terramar.jpg"
  },
  {
    "title": "As intermitências da morte",
    "genre": "Sátira fantástica",
    "author": "José Saramago",
    "metadata": "2005 · 208 páginas (Companhia das Letras)",
    "description": "Num país sem nome, as pessoas simplesmente param de morrer. A alegria dura pouco: hospitais, famílias e funerárias descobrem os problemas de viver onde a morte tirou folga.",
    "award": "José Saramago recebeu o Nobel de Literatura em 1998.",
    "cover": "intermitencias.jpg"
  },
  {
    "title": "Stardust",
    "genre": "Conto de fadas",
    "author": "Neil Gaiman",
    "metadata": "1997–1998 (publicação original em quatro partes) · 176 páginas (Editorial Presença (Portugal))",
    "description": "Para impressionar a moça por quem está apaixonado, Tristran promete trazer uma estrela caída. Sua busca o leva para além da muralha da aldeia, a um mundo onde até uma estrela pode ter vontade própria.",
    "award": "Vencedor do Mythopoeic Fantasy Award de Literatura Adulta (1999).",
    "cover": "stardust.jpg"
  },
  {
    "title": "O chamado de Cthulhu e outros contos",
    "genre": "Terror cósmico",
    "author": "H. P. Lovecraft",
    "metadata": "1928 (conto-título); 2023 (coletânea Nova Fronteira) · 208 páginas (Nova Fronteira)",
    "description": "Anotações, sonhos e relatos dispersos apontam para um culto e para algo adormecido no fundo do mar. O conto que dá nome à coletânea abre caminho para outros encontros com o desconhecido.",
    "award": "",
    "cover": "cthulhu.jpg"
  },
  {
    "title": "A metamorfose",
    "genre": "Ficção do absurdo",
    "author": "Franz Kafka",
    "metadata": "1915 · 104 páginas (Companhia das Letras)",
    "description": "Gregor Samsa acorda transformado numa criatura monstruosa. Enquanto ele ainda se preocupa em perder o horário do trabalho, sua família precisa decidir como conviver com o novo Gregor.",
    "award": "",
    "cover": "metamorfose.jpg"
  },
  {
    "title": "Corpos secos",
    "genre": "Terror pós-apocalíptico",
    "author": "Luisa Geisler, Marcelo Ferroni, Natalia Borges Polesso e Samir Machado de Machado",
    "metadata": "2020 · 192 páginas (Alfaguara)",
    "description": "Uma epidemia transforma o Brasil e deixa poucos sobreviventes. Quatro vozes narram a tentativa de chegar a um possível refúgio no Sul enquanto o país desmorona.",
    "award": "Vencedor do Jabuti de Romance de Entretenimento (2021).",
    "cover": "corpos.jpg"
  }
];
const poll = document.getElementById('ccm-book-poll');
if (!poll) return;
const byId = id => document.getElementById('ccm-poll-' + id);
const frame = byId('tally-frame');
const selected = new Set();
let step = 0;

function render(moveFocus = true) {
  const reviewing = step === books.length;
  byId('book-panel').hidden = reviewing;
  byId('review').hidden = !reviewing;
  byId('back').disabled = step === 0;
  byId('next').hidden = reviewing;
  byId('next').textContent = step === books.length - 1 ? 'Revisar escolhas' : 'Próximo livro';
  byId('step-label').textContent = reviewing ? 'Revisão dos votos' : 'Livro ' + (step + 1) + ' de ' + books.length;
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
        livros: Array.from(list.children, item => item.textContent).join(' | ')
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
  byId('cover').alt = 'Capa de ' + book.title;
  byId('genre').textContent = book.genre;
  byId('book-title').textContent = book.title;
  byId('author').textContent = book.author;
  byId('meta').textContent = book.metadata;
  byId('synopsis').textContent = book.description;
  byId('award').textContent = book.award;
  byId('award').hidden = !book.award;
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
