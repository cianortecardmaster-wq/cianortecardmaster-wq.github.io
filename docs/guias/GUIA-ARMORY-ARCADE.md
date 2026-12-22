# Armory do CC Masters

## Atualizar o site

Descompacte o ZIP e envie seu conteúdo para a raiz do repositório do site. Preserve os caminhos das pastas e confirme a substituição dos arquivos existentes. O GitHub Pages gera novamente as páginas individuais dos Armories quando a publicação termina.

O pacote mantém os arquivos de resultados anteriores, o painel de login e o banco já configurados. As mudanças de visual se aplicam às páginas individuais do Armory. As listas de resultados, os torneios avulsos, as ligas e os resultados de Pokémon conservam seus modelos.

## Publicar o próximo Armory

1. Registre o evento no painel. Em **Armory com rodadas**, informe os confrontos e as folgas (BYE). No modo simplificado, informe a classificação.
2. Revise a ordem do GEM. A página usa essa ordem, inclusive nos empates em número de vitórias.
3. Após o registro, clique em **Baixar resultado (.md)**. Para um evento já registrado, abra-o em **Últimos registros** e use o mesmo botão.
4. Envie o arquivo para a pasta `_comunidade/Armory/` do repositório. Se houver dois eventos no dia, use nomes diferentes para os arquivos. Para atualizar um resultado existente, confira o nome e preserve qualquer relato já escrito abaixo do segundo `---`.
5. Quando o GitHub Pages concluir a publicação, abra **Resultados**, depois **Ver resultado completo**. Abaixo da torre, **Salvar torre para o Instagram** gera um PNG de 1080 × 1350.

O botão de download prepara o arquivo no próprio navegador. O envio ao GitHub continua manual. O arquivo leva os apelidos, heróis, posição pela ordem da lista, campanhas e partidas, quando registradas. Dados de acesso e identificadores internos ficam fora da exportação.

## Torre modular

Cada classificado ocupa um andar. O último fica na base de pedra, o penúltimo no segundo andar e o campeão no topo com coroa e tochas. A página repete os andares intermediários de acordo com a lista `results`. Um Armory com 8 classificados tem 5 andares intermediários. Com 15, são 12. Para 1 ou 2 classificados, a torre se fecha sem deixar posições vazias.

As quatro peças usam trechos da mesma imagem `assets/img/armory-arcade/torre.webp`. A página e a exportação leem as medidas de `assets/css/armory-arcade.css`. Para publicar um Armory maior, basta incluir os nomes na ordem da classificação.

Acima de 10 classificados, **Salvar torre para o Instagram** oferece a torre inteira e as partes do carrossel. Selecione cada parte e use **Baixar PNG**. Com 15 classificados, a primeira imagem vai do 1º ao 8º e a segunda do 9º ao 15º. Publique na ordem dos arquivos.

## Pódio com as cartas dos heróis

O campeão aparece no centro, o segundo colocado à esquerda e o terceiro à direita. Clique na carta para conferir o texto original em inglês, a vida e o intelecto. As setas passam para outra carta, **Ampliar mais** permite aproximar a imagem e **Ajustar** volta a mostrar a carta inteira. Clique no nome do jogador para consultar sua linha na classificação.

A página usa a ordem e os heróis de `results`. O formato e o campo opcional `hero_version` distinguem as versões jovem e regular. Os códigos das cartas vêm de `_data/fab_heroes.json`. Nenhuma mudança no cadastro é necessária para usar os heróis conhecidos.

O pódio consulta a [API GoAgain](https://goagain.dev/docs) pelo nome completo do herói. A página seleciona a frente da carta pela impressão cadastrada no site. Dois finalistas com o mesmo herói compartilham a consulta. A API recebe apenas o nome do herói e os filtros de busca. Os nomes dos jogadores, as campanhas e os dados do painel ficam fora da consulta.

As cartas são carregadas pela internet. Enquanto a imagem não carrega ou se a API estiver indisponível, o pódio mostra o retrato já usado pelo site. A torre, os resultados e a exportação para Instagram continuam independentes dessa consulta.

Para escolher outra impressão apenas em um evento, use o campo opcional `hero_print` com o código da impressão. O campo `hero_card`, quando preenchido manualmente com um endereço de imagem, tem prioridade. No uso normal, basta salvar o resultado como de costume.

## Trocar as artes

Os retratos estáticos do catálogo funcionam desde a instalação. Os oito heróis do cartaz de 17/12 têm retratos em pixel art extraídos da referência. Para outros heróis, a página aplica um efeito pixelado ao retrato do catálogo.

Para trocar a arte em todas as páginas, use o mesmo nome de arquivo do retrato do herói. Mantenha a subpasta `young/` para as versões jovens. Crie as pastas abaixo apenas quando tiver imagens para incluir.

| Uso | Exemplo de arquivo no repositório |
| --- | --- |
| Arte animada de Fang | `assets/img/fab-heroes/animados/fang-dracai-of-blades.webp` |
| Torre de Fang | `assets/img/fab-heroes/pixel/fang-dracai-of-blades.webp` |
| Arte animada de Terra jovem | `assets/img/fab-heroes/animados/young/terra.webp` |

Para a torre, prefira PNG ou WebP estático quadrado com o rosto centralizado. Para a animação, use WebP animado, GIF, MP4 ou WebM. Use apenas um arquivo por herói em cada pasta. A carta completa aparece primeiro. Quando houver animação, o botão **Ver animação** fica disponível na carta ampliada. O visitante decide se quer reproduzi-la e pode voltar à carta a qualquer momento.

Para mudar a arte de uma única participação, adicione os campos opcionais ao item desse jogador no arquivo Markdown.

```yaml
  - player: "Lucas"
    hero: "Fang, Dracai of Blades"
    hero_short: "Fang"
    hero_version: "regular"
    hero_print: "HNT098"
    hero_animation: "/assets/img/fab-heroes/animados/fang-dracai-of-blades.webp"
    hero_pixel: "/assets/img/fab-heroes/pixel/fang-dracai-of-blades.webp"
    record: "3-0"
    wins: 3
```

## Quem edita o Markdown à mão

A seção de confrontos depende de partidas individuais. O campo `rounds` informa quantas rodadas houve. Para registrar os adversários, coloque `partidas` no mesmo nível de `results` antes do segundo `---`. Exemplo fictício de uma rodada com três pessoas.

```yaml
partidas:
  - rodada: 1
    vencedor: "Jogador A"
    perdedor: "Jogador B"
  - rodada: 1
    vencedor: "Jogador C"
    bye: true
```

Um BYE vale uma vitória e fica fora da contagem de partidas disputadas. Em caso de desistência, o painel envia o jogador em `drops` com sua campanha e a rodada de saída, quando conhecida. A tabela o identifica com DROP e preserva seus resultados anteriores. Só os classificados ocupam posições no pódio e na torre.
