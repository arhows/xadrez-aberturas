import type { Problema } from './exercicios'

/**
 * Problemas táticos do lichess: depois do lance do adversário (`previo`), a pessoa joga os
 * lances da `linha` e o adversário responde com os seguintes. Vale a regra do lichess: o lance
 * precisa ser o da linha, mas qualquer lance que dá xeque-mate também resolve.
 */

export type Conferencia = 'certo' | 'fim' | 'errado'

const semSinais = (san: string) => san.replace(/[+#]/g, '')

/** `passo` = quantos lances da linha já foram jogados (o da pessoa é sempre par). */
export function conferirLanceTatico(problema: Problema, passo: number, san: string, deuMate: boolean): Conferencia {
  const linha = problema.linha ?? []
  if (deuMate) return 'fim'
  if (semSinais(san) !== semSinais(linha[passo] ?? '')) {
    // Exercícios de livro: outro primeiro lance que o livro dá como igualmente bom também resolve.
    return passo === 0 && problema.solucoes.some((s) => semSinais(s) === semSinais(san)) ? 'fim' : 'errado'
  }
  return passo + 1 >= linha.length ? 'fim' : 'certo'
}

export const NOMES_DAS_FAIXAS: Record<NonNullable<Problema['faixa']>, string> = {
  facil: 'Fácil',
  medio: 'Médio',
  dificil: 'Difícil',
}

/** Temas que são exercícios de livro (título da página = autor, em vez de "Táticas"). */
export const AUTORES_DOS_LIVROS: Record<string, string> = {
  koblenz: 'Koblenz',
  grooten: 'Grooten',
  'livro-londres': 'Livro do Londres',
  'livro-colle': 'Livro do Colle',
  siciliana: 'Siciliana',
  'siciliana-brancas': 'Contra a Siciliana',
  italiana: 'Italiana',
  'italiana-pretas': 'Contra a Italiana',
  'india-do-rei': 'Índia do Rei',
  'india-do-rei-brancas': 'Contra a Índia do Rei',
  'ruy-lopez': 'Ruy López',
  'ruy-lopez-pretas': 'Contra a Ruy López',
  escocesa: 'Escocesa',
  'escocesa-pretas': 'Contra a Escocesa',
  'quatro-cavalos': 'Quatro Cavalos',
  'quatro-cavalos-pretas': 'Contra os Quatro Cavalos',
  petrov: 'Petrov',
  'petrov-brancas': 'Contra a Petrov',
  londres: 'Sistema Londres',
  'londres-pretas': 'Contra o Sistema Londres',
  'londres-curso': 'Sistema Londres',
  'gambito-escoces': 'Gambito Escocês',
  'gambito-escoces-pretas': 'Contra o Gambito Escocês',
  colle: 'Sistema Colle',
  'colle-pretas': 'Contra o Sistema Colle',
  // Golpes típicos de cada abertura (scripts/taticas/gerar-temas.mjs); a explicação vem no próprio conjunto.
  'siciliana-temas-dragao': 'Temas da Dragão',
  'siciliana-temas-aberta': 'Temas da Siciliana Aberta',
  'siciliana-temas-fechada': 'Temas da Siciliana Fechada',
  'siciliana-temas-quatro-cavalos': 'Temas dos Quatro Cavalos',
  'londres-temas': 'Temas do Londres',
  'italiana-temas': 'Temas da Italiana',
  'ruy-lopez-temas': 'Temas da Ruy López',
  'petrov-temas': 'Temas da Petrov',
  'india-do-rei-temas': 'Temas da Índia do Rei',
  'escocesa-temas': 'Temas da Escocesa',
  'quatro-cavalos-temas': 'Temas dos Quatro Cavalos',
  'colle-temas': 'Temas do Colle',
}

/** Explicação curta de cada tema, mostrada antes dos problemas. */
export const EXPLICACOES: Record<string, string> = {
  koblenz:
    'Exercícios do livro de estratégia de Alexander Koblenz (treinador de Mikhail Tal): finais, estudos e posições de partidas de mestres. Em cada um, encontre o plano. Nos finais, muitas vezes a ideia é empatar com afogamento, oposição ou xeques pelo flanco; no meio-jogo, nem sempre há combinação: às vezes o certo é um lance de manobra que prepara o ataque.',
  grooten:
    'Exercícios de estratégia do livro de Herman Grooten, organizados pelos temas do livro (peões fracos, casas fortes, coluna aberta, par de bispos…). Quase nunca há combinação: procure o plano certo para a posição, e a linha mostra como o livro o executa.',
  'livro-colle':
    'Os exercícios do livro Ten ways to play with the Colle System, de David Regis: o quiz do capítulo 3 e os golpes que o livro destaca nas partidas e variantes. Quase todos são ataques ao rei típicos do Colle: o sacrifício em h7, o cavalo em e5 ou g5, a dama em h5 ou e4 e a torre que chega pela terceira ou quarta fileira. As explicações resumem as do livro; onde ele deixa a solução como desafio, a linha é do Stockfish, e a explicação avisa.',
  'livro-londres':
    'Os 60 exercícios do livro The Agile London System, de Romero e De Prado: 30 de tática e 30 de estratégia, tirados de partidas com o Sistema Londres, muitas delas comentadas no livro. A dificuldade varia bastante: alguns atacam o rei, outros só ganham material. Nos de estratégia, procure o melhor lance ou plano no espírito da abertura. As explicações resumem as soluções do livro.',
  siciliana:
    'Problemas táticos de partidas reais da Defesa Siciliana jogadas no lichess, sempre pelas pretas. As brancas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida (abertura, saída da abertura e meio-jogo) e por dificuldade, e cada um mostra a variante e o lance em que aconteceu. Os padrões se repetem: aprenda a reconhecê-los nas suas partidas.',
  'siciliana-brancas':
    'Problemas táticos de partidas reais contra a Defesa Siciliana (1.e4 c5) jogadas no lichess, sempre pelas brancas. As pretas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida (abertura, saída da abertura e meio-jogo) e por dificuldade, e cada um mostra a variante e o lance em que aconteceu.',
  italiana:
    'Problemas táticos de partidas reais do Jogo Italiano (1.e4 e5 2.Nf3 Nc6 3.Bc4), incluindo a Defesa dos Dois Cavalos, jogadas no lichess, sempre pelas brancas. As pretas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida (abertura, saída da abertura e meio-jogo) e por dificuldade, e cada um mostra a variante e o lance em que aconteceu. Os padrões se repetem: aprenda a reconhecê-los nas suas partidas.',
  'italiana-pretas':
    'Problemas táticos de partidas reais contra o Jogo Italiano (1.e4 e5 2.Nf3 Nc6 3.Bc4), incluindo a Defesa dos Dois Cavalos, jogadas no lichess, sempre pelas pretas. As brancas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida (abertura, saída da abertura e meio-jogo) e por dificuldade, e cada um mostra a variante e o lance em que aconteceu.',
  'india-do-rei':
    'Problemas táticos de partidas reais da Defesa Índia do Rei (1.d4 Nf6 2.c4 g6) jogadas no lichess, sempre pelas pretas. As brancas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida (abertura, saída da abertura e meio-jogo) e por dificuldade, e cada um mostra a variante e o lance em que aconteceu. Na Índia do Rei a luta começa um pouco mais tarde, por isso a abertura vai até o lance 12. Os padrões se repetem: aprenda a reconhecê-los nas suas partidas.',
  'india-do-rei-brancas':
    'Problemas táticos de partidas reais contra a Defesa Índia do Rei (1.d4 Nf6 2.c4 g6) jogadas no lichess, sempre pelas brancas. As pretas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida (abertura, saída da abertura e meio-jogo) e por dificuldade, e cada um mostra a variante e o lance em que aconteceu. Na Índia do Rei a luta começa um pouco mais tarde, por isso a abertura vai até o lance 12.',
  'ruy-lopez':
    'Problemas táticos de partidas reais da Ruy López (1.e4 e5 2.Nf3 Nc6 3.Bb5) jogadas no lichess, sempre pelas brancas. As pretas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida (abertura, saída da abertura e meio-jogo) e por dificuldade, e cada um mostra a variante e o lance em que aconteceu. Os padrões se repetem: aprenda a reconhecê-los nas suas partidas.',
  'ruy-lopez-pretas':
    'Problemas táticos de partidas reais contra a Ruy López (1.e4 e5 2.Nf3 Nc6 3.Bb5) jogadas no lichess, sempre pelas pretas. As brancas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida (abertura, saída da abertura e meio-jogo) e por dificuldade, e cada um mostra a variante e o lance em que aconteceu.',
  escocesa:
    'Problemas táticos de partidas reais da Abertura Escocesa (1.e4 e5 2.Nf3 Nc6 3.d4), incluindo o Gambito Escocês e o Göring, jogadas no lichess, sempre pelas brancas. As pretas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida (abertura, saída da abertura e meio-jogo) e por dificuldade, e cada um mostra a variante e o lance em que aconteceu. Os padrões se repetem: aprenda a reconhecê-los nas suas partidas.',
  'escocesa-pretas':
    'Problemas táticos de partidas reais contra a Abertura Escocesa (1.e4 e5 2.Nf3 Nc6 3.d4), incluindo o Gambito Escocês e o Göring, jogadas no lichess, sempre pelas pretas. As brancas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida (abertura, saída da abertura e meio-jogo) e por dificuldade, e cada um mostra a variante e o lance em que aconteceu.',
  'quatro-cavalos':
    'Problemas táticos de partidas reais do Jogo dos Quatro Cavalos (1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6) jogadas no lichess, sempre pelas brancas. As pretas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida (abertura, saída da abertura e meio-jogo) e por dificuldade, e cada um mostra a variante e o lance em que aconteceu. Os padrões se repetem: aprenda a reconhecê-los nas suas partidas.',
  'quatro-cavalos-pretas':
    'Problemas táticos de partidas reais contra o Jogo dos Quatro Cavalos (1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6) jogadas no lichess, sempre pelas pretas. As brancas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida (abertura, saída da abertura e meio-jogo) e por dificuldade, e cada um mostra a variante e o lance em que aconteceu.',
  petrov:
    'Problemas táticos de partidas reais da Defesa Petrov (1.e4 e5 2.Nf3 Nf6), incluindo o Gambito Stafford, jogadas no lichess, sempre pelas pretas. As brancas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida (abertura, saída da abertura e meio-jogo) e por dificuldade, e cada um mostra a variante e o lance em que aconteceu. Os padrões se repetem: aprenda a reconhecê-los nas suas partidas.',
  'petrov-brancas':
    'Problemas táticos de partidas reais contra a Defesa Petrov (1.e4 e5 2.Nf3 Nf6), incluindo o Gambito Stafford, jogadas no lichess, sempre pelas brancas. As pretas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida (abertura, saída da abertura e meio-jogo) e por dificuldade, e cada um mostra a variante e o lance em que aconteceu.',
  londres:
    'Problemas táticos de partidas reais do Sistema Londres (1.d4 com Bf4, contra ...d5 ou ...Nf6, incluindo o Londres acelerado) jogadas no lichess, sempre pelas brancas. As pretas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida e por dificuldade, e cada um mostra a variante e o lance em que aconteceu. O Londres é um sistema calmo e as táticas costumam surgir mais tarde, por isso a abertura vai até o lance 12. Os padrões se repetem: aprenda a reconhecê-los nas suas partidas.',
  'londres-pretas':
    'Problemas táticos de partidas reais contra o Sistema Londres (1.d4 com Bf4) jogadas no lichess, sempre pelas pretas. As brancas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida e por dificuldade, e cada um mostra a variante e o lance em que aconteceu. Servem também para quem joga o Londres: mostram os golpes que o adversário pode dar contra você.',
  'londres-curso':
    'Problemas táticos das partidas históricas do Sistema Londres do material do curso (1.d4, Nf3 e Bf4 contra ...d5 e ...e6), sempre pelas brancas. O Stockfish percorreu cada partida e marcou os momentos em que só um lance ganhava, e em todos o mestre encontrou o lance. O adversário acaba de jogar: ache o lance e siga a combinação até o fim. Repare nos padrões típicos do Londres: o sacrifício em h7, a dama em h5, o cavalo em e5 e g5, as torres pela coluna h. Estão separados por fase (abertura, meio-jogo e finais) e por dificuldade.',
  'gambito-escoces':
    'Problemas táticos de partidas reais do Gambito Escocês (1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Bc4, ou a mesma ideia pela Italiana, com 3.Bc4 e d4) jogadas no lichess, sempre pelas brancas. As pretas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida e por dificuldade, e cada um mostra a variante e o lance em que aconteceu. É um gambito de desenvolvimento rápido: procure os golpes em f7, as cravadas na coluna e e os ataques ao rei que ficou no centro.',
  colle:
    'Problemas táticos de partidas reais do Sistema Colle (1.d4, Nf3, e3, Bd3 e c3, contra ...d5 ou ...Nf6 e ...e6) e do Ataque Stonewall jogadas no lichess, sempre pelas brancas. As pretas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida e por dificuldade, e cada um mostra a variante e o lance em que aconteceu. Procure os golpes do livro: Bxh7+, o cavalo em e5 ou g5, a ruptura e4 e a dama em h5.',
  'colle-pretas':
    'Problemas táticos de partidas reais contra o Sistema Colle e o Ataque Stonewall jogadas no lichess, sempre pelas pretas. As brancas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida e por dificuldade, e cada um mostra a variante e o lance em que aconteceu.',
  'gambito-escoces-pretas':
    'Problemas táticos de partidas reais contra o Gambito Escocês (1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Bc4, ou pela Italiana, com 3.Bc4 e d4) jogadas no lichess, sempre pelas pretas. As brancas acabam de jogar: ache o melhor lance e siga a combinação até o fim. Estão separados pela fase da partida e por dificuldade, e cada um mostra a variante e o lance em que aconteceu. Mostram tanto como punir um ataque precipitado das brancas quanto os golpes que você precisa evitar.',
  hangingPiece:
    'Uma peça desprotegida (ou mal protegida) pode ser capturada de graça. Antes de qualquer plano, olhe o que o adversário deixou sem defesa — e o que você deixou.',
  fork: 'Garfo: uma peça ataca duas (ou mais) peças ao mesmo tempo, e o adversário só consegue salvar uma. O cavalo é o rei dos garfos, mas peões, damas e até o rei também garfam.',
  pin: 'Cravada: uma peça não pode (ou não deve) sair do lugar porque deixaria exposta uma peça mais valiosa atrás dela. Se atrás está o rei, a cravada é absoluta: mover a peça é ilegal.',
  skewer:
    'Espeto: o contrário da cravada. A peça mais valiosa está na frente, é atacada e precisa sair, deixando a de trás para ser capturada.',
  discoveredAttack:
    'Ataque descoberto: uma peça sai da frente e abre a linha de outra (torre, bispo ou dama), que passa a atacar. A peça que se move pode fazer uma segunda ameaça ao mesmo tempo.',
  doubleCheck:
    'Xeque duplo: um ataque descoberto em que as duas peças dão xeque. Não dá para bloquear nem capturar as duas: o rei é obrigado a fugir.',
  capturingDefender:
    'Remoção do defensor: capture (ou troque) a peça que defende outra peça ou uma casa importante. Sem o defensor, o alvo cai.',
  deflection:
    'Desvio: force uma peça adversária a sair da casa ou da linha que ela precisa defender, geralmente com um sacrifício ou uma ameaça que ela é obrigada a responder.',
  attraction:
    'Atração: obrigue uma peça (muitas vezes o rei) a ir para uma casa ruim, normalmente com um sacrifício, e aproveite a posição dela lá.',
  trappedPiece: 'Peça presa: a peça adversária não tem casa segura para fugir. Ataque-a e ganhe-a.',
  backRankMate:
    'Mate do corredor: o rei está preso na última fileira pelos próprios peões, e uma torre ou dama dá o mate nela. Abrir uma "janela" (h3/h6) evita isso.',
  smotheredMate:
    'Mate sufocado: o rei está cercado pelas próprias peças e um cavalo dá o mate. O clássico tem sacrifício de dama para tapar a última casa.',
  advancedPawn:
    'Peão avançado: um peão perto da promoção é uma arma poderosa. Ameace promover, desvie quem o bloqueia ou empurre-o mesmo com sacrifício.',
  intermezzo:
    'Lance intermediário: em vez da resposta "óbvia" (recapturar, por exemplo), jogue antes uma ameaça mais forte — um xeque, um ataque — e só depois faça o lance esperado.',
  interference:
    'Interferência: coloque uma peça entre uma peça adversária e aquilo que ela defende, cortando a linha de defesa.',
  clearance:
    'Liberação: tire uma peça sua do caminho (às vezes com ganho de tempo ou sacrifício) para abrir uma casa ou uma linha para outra peça.',
  xRayAttack:
    'Raio X: uma peça age "através" de outra na mesma linha, atacando ou defendendo uma casa além dela.',
  quietMove:
    'Lance silencioso: não captura nem dá xeque, mas prepara uma ameaça impossível de parar. Costuma ser o lance mais difícil de enxergar.',
  sacrifice:
    'Sacrifício: entregar material de propósito para conseguir algo maior — mate, ganho de material mais à frente ou um ataque decisivo.',
  zugzwang:
    'Zugzwang: o adversário é obrigado a jogar, e qualquer lance piora a posição dele. Comum nos finais: às vezes o melhor é "passar a vez" com um lance de espera.',
}
