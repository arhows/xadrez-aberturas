// Gera data/taticas/<abertura>-<lado>-*.json: 900 problemas táticos de partidas de uma abertura no
// lichess, resolvidos pelo lado escolhido, em 3 fases (pelo número do lance) × 3 faixas de dificuldade.
// O lado "da abertura" é quem a escolhe: pretas na Siciliana, Índia do Rei e Petrov; brancas na Italiana,
// Ruy López, Escocesa e Quatro Cavalos. O outro lado ganha o conjunto "Contra a ...".
// Fonte: base de problemas do lichess (CC0), https://database.lichess.org/lichess_db_puzzle.csv.zst
// (o .zst vem no formato pzstd, com vários frames; descompacte com zstd -d ou pzstd -d)
// Uso: node scripts/taticas/gerar-abertura.mjs <caminho do .csv (descompactado)> <abertura (ver ABERTURAS)> <pretas|brancas>
//
// O lichess só marca a abertura (coluna OpeningTags) em problemas do começo da partida, por isso
// as fases vão do lance 2 até o meio-jogo. A escolha é aleatória com semente fixa.
import { createReadStream, mkdirSync, writeFileSync } from 'node:fs'
import { createInterface } from 'node:readline'
import { Chess } from 'chess.js'

const ARQUIVO = process.argv[2]
if (!ARQUIVO) throw new Error('Informe o caminho do lichess_db_puzzle.csv')
const ABERTURA = process.argv[3]
const LADO = process.argv[4]
if (!['pretas', 'brancas'].includes(LADO)) throw new Error('Lado: pretas ou brancas')
const PRETAS = LADO === 'pretas'

/** Fases pelo número do lance; `a` e `b` = últimos lances da abertura e da saída da abertura. */
const fases = ([a, b]) => [
  { arquivo: `${ABERTURA}-${LADO}-1-abertura`, nome: `Abertura (lances 2 a ${a})`, min: 2, max: a },
  { arquivo: `${ABERTURA}-${LADO}-2-transicao`, nome: `Saída da abertura (lances ${a + 1} a ${b})`, min: a + 1, max: b },
  { arquivo: `${ABERTURA}-${LADO}-3-meio-jogo`, nome: `Meio-jogo (lance ${b + 1} em diante)`, min: b + 1, max: 999 },
]
const FAIXAS = [
  { nome: 'facil', min: 400, max: 1300 },
  { nome: 'medio', min: 1300, max: 1800 },
  { nome: 'dificil', min: 1800, max: 3000 },
]
/** Problemas por faixa; uma abertura pode pedir mais com `porFaixa` (o Londres usa 300). */
const POR_FAIXA_PADRAO = 100
/** Abaixo disso a faixa é considerada vazia demais e nada é gravado. */
const MINIMO_POR_FAIXA = 50
const RESERVATORIO = 1500

/** Nomes em português das variantes (a 2ª etiqueta do lichess); as outras ficam traduzidas por regra. */
const VARIANTES_DA_SICILIANA = {
  Sicilian_Defense: 'Siciliana',
  Sicilian_Defense_Alapin_Variation: 'Alapin (2.c3)',
  Sicilian_Defense_Delayed_Alapin_Variation: 'Alapin adiada',
  Sicilian_Defense_Closed: 'Siciliana Fechada',
  Sicilian_Defense_Old_Sicilian: 'Siciliana Antiga (2.Nf3 Nc6)',
  Sicilian_Defense_Bowdler_Attack: 'Ataque Bowdler (2.Bc4)',
  Sicilian_Defense_Najdorf_Variation: 'Najdorf',
  Sicilian_Defense_Modern_Variations: 'Variantes modernas (2.Nf3 d6)',
  'Sicilian_Defense_Smith-Morra_Gambit': 'Gambito Smith-Morra',
  'Sicilian_Defense_Smith-Morra_Gambit_Accepted': 'Gambito Smith-Morra aceito',
  'Sicilian_Defense_Smith-Morra_Gambit_Declined': 'Gambito Smith-Morra recusado',
  Sicilian_Defense_McDonnell_Attack: 'Ataque McDonnell (2.f4)',
  Sicilian_Defense_Taimanov_Variation: 'Taimanov',
  Sicilian_Defense_Other_variations: 'Siciliana (outras)',
  Sicilian_Defense_Open: 'Siciliana Aberta',
  Sicilian_Defense_French_Variation: 'Variante Francesa (2...e6)',
  Sicilian_Defense_Accelerated_Dragon: 'Dragão Acelerado',
  Sicilian_Defense_Hyperaccelerated_Dragon: 'Dragão Hiperacelerado',
  'Sicilian_Defense_Nyezhmetdinov-Rossolimo_Attack': 'Rossolimo (3.Bb5)',
  Sicilian_Defense_Dragon_Variation: 'Dragão',
  Sicilian_Defense_Kan_Variation: 'Kan (Paulsen)',
  Sicilian_Defense_Lowenthal_Variation: 'Löwenthal',
  'Sicilian_Defense_Lasker-Pelikan_Variation': 'Sveshnikov (Lasker-Pelikan)',
  Sicilian_Defense_Four_Knights_Variation: 'Quatro Cavalos',
  Sicilian_Defense_OKelly_Variation: "O'Kelly (2...a6)",
  Sicilian_Defense_Grand_Prix_Attack: 'Ataque Grand Prix',
  Sicilian_Defense_Wing_Gambit: 'Gambito da Ala',
  Sicilian_Defense_Scheveningen_Variation: 'Scheveningen',
  Sicilian_Defense_Richter_Rauzer_Variation: 'Richter-Rauzer',
  'Sicilian_Defense_Richter-Rauzer_Variation': 'Richter-Rauzer',
  Sicilian_Defense_Classical_Variation: 'Clássica',
  Sicilian_Defense_Kalashnikov_Variation: 'Kalashnikov',
  Sicilian_Defense_Nimzowitsch_Variation: 'Nimzowitsch (2...Nf6)',
  Sicilian_Defense_Hungarian_Variation: 'Húngara (2...g6)',
  Sicilian_Defense_Canal_Attack: 'Ataque Canal (3.Bb5+)',
  Sicilian_Defense_Moscow_Variation: 'Moscou (3.Bb5+)',
  Sicilian_Defense_Staunton_Cochrane_Variation: 'Staunton-Cochrane (2.c4)',
  'Sicilian_Defense_Staunton-Cochrane_Variation': 'Staunton-Cochrane (2.c4)',
  Sicilian_Defense_Snyder_Variation: 'Snyder (2.b3)',
  Sicilian_Defense_Katalimov_Variation: 'Katalimov (2.b3)',
  Sicilian_Defense_Smith_Morra_Gambit: 'Gambito Smith-Morra',
  Sicilian_Defense_Pin_Variation: 'Variante da Cravada',
  Sicilian_Defense_Prins_Variation: 'Prins',
  Sicilian_Defense_Velimirovic_Attack: 'Ataque Velimirović',
  Sicilian_Defense_Sozin_Attack: 'Ataque Sozin',
  Sicilian_Defense_Jalalabad_Variation: 'Jalalabad',
  Sicilian_Defense_Drazic_Variation: 'Dražić',
  Sicilian_Defense_Mongoose_Variation: 'Mangusto',
  Sicilian_Defense_Kramnik_Variation: 'Kramnik',
  Sicilian_Defense_Big_Clamp_Formation: 'Formação Big Clamp',
  Sicilian_Defense_Brussels_Gambit: 'Gambito de Bruxelas',
  Sicilian_Defense_Keres_Variation: 'Keres',
  Sicilian_Defense_Chekhover_Variation: 'Chekhover (4.Qxd4)',
  Sicilian_Defense_Boleslavsky_Variation: 'Boleslavsky',
  Sicilian_Defense_Paulsen_Variation: 'Paulsen',
  Sicilian_Defense_Portsmouth_Gambit: 'Gambito Portsmouth',
  Sicilian_Defense_Morphy_Gambit: 'Gambito Morphy',
  Sicilian_Defense_Gloria_Variation: 'Gloria',
  Sicilian_Defense_Marshall_Gambit: 'Gambito Marshall',
  Sicilian_Defense_Myers_Attack: 'Ataque Myers',
  Sicilian_Defense_Kopec_System: 'Sistema Kopec',
  Sicilian_Defense_Coles_Sicilian_Gambit: 'Gambito Coles',
  Sicilian_Defense_Euwe_Attack: 'Ataque Euwe',
  Sicilian_Defense_Frederico_Variation: 'Frederico',
  Sicilian_Defense_Smith_Morra_Gambit_Declined: 'Gambito Smith-Morra recusado',
  Sicilian_Defense_Kronberger_Variation: 'Kronberger',
  Sicilian_Defense_Mengarini_Variation: 'Mengarini (2.a3)',
  Sicilian_Defense_Lasker_Dunne_Attack: 'Ataque Lasker-Dunne',
  'Sicilian_Defense_Lasker-Dunne_Attack': 'Ataque Lasker-Dunne',
  Sicilian_Defense_Accelerated_Fianchetto: 'Fianchetto acelerado',
  Sicilian_Defense_Magnus_Smith_Trap: 'Armadilha Magnus Smith',
  Sicilian_Defense_Venice_Attack: 'Ataque Veneza',
  Sicilian_Defense_Bücker_Variation: 'Bücker',
  Sicilian_Defense_Smith_Morra_Gambit_Accepted: 'Gambito Smith-Morra aceito',
  Sicilian_Defense_Hyperaccelerated_Fianchetto: 'Fianchetto hiperacelerado',
  Sicilian_Defense_Delayed_Alapin: 'Alapin adiada',
  Sicilian_Defense_Marshall_Counterattack: 'Contra-ataque Marshall',
  'Sicilian_Defense_Franco-Sicilian_Variation': 'Franco-Siciliana',
  Sicilian_Defense_Hyperaccelerated_Pterodactyl: 'Pterodáctilo',
  'Sicilian_Defense_Paulsen-Basman_Defense': 'Paulsen-Basman',
  Sicilian_Defense_Sozin: 'Ataque Sozin',
  'Sicilian_Defense_Smith-Morra_Gambit_Deferred': 'Gambito Smith-Morra adiado',
  Sicilian_Defense_Wing_Gambit_Deferred: 'Gambito da Ala adiado',
  Sicilian_Defense_Bucker_Variation: 'Bücker',
}
const VARIANTES_DA_ITALIANA = {
  Italian_Game: 'Italiana',
  Italian_Game_Two_Knights_Defense: 'Dois Cavalos (3...Nf6)',
  Italian_Game_Classical_Variation: 'Clássica (3...Bc5)',
  Italian_Game_Giuoco_Pianissimo: 'Giuoco Pianissimo (d3)',
  Italian_Game_Giuoco_Piano: 'Giuoco Piano',
  'Italian_Game_Anti-Fried_Liver_Defense': 'Anti-Fried Liver (3...h6)',
  Italian_Game_Evans_Gambit: 'Gambito Evans',
  Italian_Game_Evans_Gambit_Accepted: 'Gambito Evans aceito',
  Italian_Game_Evans_Gambit_Declined: 'Gambito Evans recusado',
  Italian_Game_Scotch_Gambit: 'Gambito Escocês',
  Italian_Game_Scotch_Gambit_Declined: 'Gambito Escocês recusado',
  Italian_Game_Scotch_Invitation_Declined: 'Convite escocês recusado',
  Italian_Game_Rousseau_Gambit: 'Gambito Rousseau (3...f5)',
  Italian_Game_Other_variations: 'Italiana (outras)',
  'Italian_Game_Blackburne-Kostic_Gambit': 'Gambito Blackburne-Kostić (3...Nd4)',
  'Italian_Game_Schilling-Kostic_Gambit': 'Gambito Schilling-Kostić (3...Nd4)',
  Italian_Game_Hungarian_Defense: 'Defesa Húngara (3...Be7)',
  Italian_Game_Paris_Defense: 'Defesa Paris (3...d6)',
  Italian_Game_Deutz_Gambit: 'Gambito Deutz',
  Italian_Game_Rosentreter_Gambit: 'Gambito Rosentreter',
  Italian_Game_Birds_Attack: 'Ataque Bird',
  Italian_Game_Jerome_Gambit: 'Gambito Jerome',
}

const VARIANTES_DA_INDIA_DO_REI = {
  Kings_Indian_Defense: 'Índia do Rei',
  Kings_Indian_Defense_Normal_Variation: 'Variante Normal',
  Kings_Indian_Defense_Other_variations: 'Índia do Rei (outras)',
  Kings_Indian_Defense_Orthodox_Variation: 'Ortodoxa (Clássica)',
  Kings_Indian_Defense_Fianchetto_Variation: 'Fianchetto (g3)',
  Kings_Indian_Defense_Samisch_Variation: 'Sämisch (f3)',
  Kings_Indian_Defense_Four_Pawns_Attack: 'Ataque dos Quatro Peões (f4)',
  Kings_Indian_Defense_Smyslov_Variation: 'Smyslov (Bg5)',
  Kings_Indian_Defense_Zinnowitz_Variation: 'Zinnowitz',
  Kings_Indian_Defense_Makogonov_Variation: 'Makogonov (h3)',
  'Kings_Indian_Defense_Semi-Classical_Variation': 'Semiclássica',
  Kings_Indian_Defense_Accelerated_Averbakh_Variation: 'Averbakh acelerada',
  'Kings_Indian_Defense_Semi-Averbakh_System': 'Semi-Averbakh',
  Kings_Indian_Defense_Larsen_Variation: 'Larsen',
  Kings_Indian_Defense_Averbakh_Variation: 'Averbakh',
  Kings_Indian_Defense_Petrosian_Variation: 'Petrosian (d5)',
  Kings_Indian_Defense_Kramer_Variation: 'Kramer',
  Kings_Indian_Defense_Exchange_Variation: 'Variante das Trocas',
  Kings_Indian_Defense_Steiner_Attack: 'Ataque Steiner',
  Kings_Indian_Defense_Kazakh_Variation: 'Cazaque',
  Kings_Indian_Defense_Pomar_System: 'Sistema Pomar',
  Kings_Indian_Defense_Karpov_System: 'Sistema Karpov',
  Kings_Indian_Defense_Santasiere_Variation: 'Santasiere',
}

const ABERTURAS = {
  siciliana: {
    etiqueta: 'Sicilian_Defense',
    nome: 'Siciliana',
    variantes: VARIANTES_DA_SICILIANA,
    tema: { pretas: 'siciliana', brancas: 'siciliana-brancas' },
    fonte: 'partidas da Defesa Siciliana',
    livro: { pretas: 'Siciliana, táticas pelas pretas', brancas: 'Contra a Siciliana, táticas pelas brancas' },
  },
  italiana: {
    etiqueta: 'Italian_Game',
    nome: 'Italiana',
    variantes: VARIANTES_DA_ITALIANA,
    tema: { brancas: 'italiana', pretas: 'italiana-pretas' },
    fonte: 'partidas do Jogo Italiano',
    livro: { brancas: 'Italiana, táticas pelas brancas', pretas: 'Contra a Italiana, táticas pelas pretas' },
  },
}
ABERTURAS['india-do-rei'] = {
  etiqueta: 'Kings_Indian_Defense',
  nome: 'Índia do Rei',
  // As táticas da Índia do Rei aparecem mais tarde: com 10/15 a abertura teria só 20 a 60 por faixa.
  fases: [12, 17],
  variantes: VARIANTES_DA_INDIA_DO_REI,
  tema: { pretas: 'india-do-rei', brancas: 'india-do-rei-brancas' },
  fonte: 'partidas da Defesa Índia do Rei',
  livro: { pretas: 'Índia do Rei, táticas pelas pretas', brancas: 'Contra a Índia do Rei, táticas pelas brancas' },
}
/** Variantes por sufixo, repetidas para cada prefixo (a Petrov tem dois: Russian_Game e Petrovs_Defense). */
const porSufixo = (prefixos, nomeBase, mapa) =>
  Object.fromEntries(
    prefixos.flatMap((prefixo) => [[prefixo, nomeBase], ...Object.entries(mapa).map(([sufixo, nome]) => [`${prefixo}_${sufixo}`, nome])]),
  )

ABERTURAS['ruy-lopez'] = {
  etiqueta: 'Ruy_Lopez',
  nome: 'Ruy López',
  variantes: porSufixo(['Ruy_Lopez'], 'Ruy López', {
    Alapin_Defense: 'Defesa Alapin',
    Berlin_Defense: 'Defesa Berlinense (3...Nf6)',
    Open_Berlin_Defense: 'Berlinense aberta',
    Closed_Berlin_Defense: 'Berlinense fechada',
    Bird_Variation: 'Defesa Bird (3...Nd4)',
    Birds_Defense_Deferred: 'Defesa Bird adiada',
    Brentano_Gambit: 'Gambito Brentano',
    Bulgarian_Variation: 'Búlgara',
    Central_Countergambit: 'Contragambito Central',
    Classical_Defense: 'Defesa Clássica (3...Bc5)',
    Classical_Variation: 'Defesa Clássica (3...Bc5)',
    Closed: 'Ruy López Fechada',
    Cozio_Defense: 'Defesa Cozio (3...Nge7)',
    Exchange: 'Variante das Trocas (4.Bxc6)',
    Exchange_Variation: 'Variante das Trocas (4.Bxc6)',
    Fianchetto_Defense: 'Defesa Fianchetto (3...g6)',
    Halloween_Attack: 'Ataque Halloween',
    Lucena_Variation: 'Lucena',
    Marshall_Attack: 'Ataque Marshall',
    Morphy_Defense: 'Defesa Morphy (3...a6)',
    Noahs_Ark_Trap: 'Armadilha da Arca de Noé',
    Nurnberg_Variation: 'Nuremberg',
    Old_Steinitz_Defense: 'Defesa Steinitz antiga',
    Open: 'Ruy López Aberta (5...Nxe4)',
    Other_variations: 'Ruy López (outras)',
    Pollock_Defense: 'Defesa Pollock',
    Retreat_Variation: 'Variante da Retirada',
    'Rotary-Albany_Gambit': 'Gambito Rotary-Albany',
    Schliemann_Defense: 'Defesa Schliemann (3...f5)',
    Spanish_Countergambit: 'Contragambito Espanhol',
    Steinitz_Defense: 'Defesa Steinitz (3...d6)',
    Vinogradov_Variation: 'Vinogradov',
  }),
  tema: { brancas: 'ruy-lopez', pretas: 'ruy-lopez-pretas' },
  fonte: 'partidas da Ruy López',
  livro: { brancas: 'Ruy López, táticas pelas brancas', pretas: 'Contra a Ruy López, táticas pelas pretas' },
}
ABERTURAS.escocesa = {
  etiqueta: 'Scotch_Game',
  nome: 'Escocesa',
  variantes: porSufixo(['Scotch_Game'], 'Escocesa', {
    Alekhine_Gambit: 'Gambito Alekhine',
    Benima_Defense: 'Defesa Benima',
    Blumenfeld_Attack: 'Ataque Blumenfeld',
    Classical_Variation: 'Clássica (4...Bc5)',
    'Cochrane-Shumov_Defense': 'Defesa Cochrane-Shumov',
    'Ghulam-Kassim_Variation': 'Ghulam-Kassim',
    Goring_Gambit: 'Gambito Göring',
    Haxo_Gambit: 'Gambito Haxo',
    Horwitz_Attack: 'Ataque Horwitz',
    Lolli_Variation: 'Lolli',
    Malaniuk_Variation: 'Malaniuk',
    Mieses_Variation: 'Mieses',
    Modern_Defense: 'Defesa Moderna',
    Napoleon_Gambit: 'Gambito Napoleão',
    Other_variations: 'Escocesa (outras)',
    Paulsen_Attack: 'Ataque Paulsen',
    Potter_Variation: 'Potter',
    Relfsson_Gambit: 'Gambito Relfsson',
    Schmidt_Variation: 'Schmidt (4...Nf6)',
    Scotch_Gambit: 'Gambito Escocês (4.Bc4)',
    Steinitz_Variation: 'Steinitz (4...Qh4)',
    Vitzthum_Attack: 'Ataque Vitzthum',
  }),
  tema: { brancas: 'escocesa', pretas: 'escocesa-pretas' },
  fonte: 'partidas da Abertura Escocesa',
  livro: { brancas: 'Escocesa, táticas pelas brancas', pretas: 'Contra a Escocesa, táticas pelas pretas' },
}
ABERTURAS['quatro-cavalos'] = {
  etiqueta: 'Four_Knights_Game',
  nome: 'Quatro Cavalos',
  variantes: porSufixo(['Four_Knights_Game'], 'Quatro Cavalos', {
    Double_Spanish: 'Espanhola dupla',
    Glek_System: 'Sistema Glek (4.g3)',
    Gunsberg_Counterattack: 'Contra-ataque Gunsberg',
    Gunsberg_Variation: 'Gunsberg (4.a3)',
    Halloween_Gambit: 'Gambito Halloween (4.Nxe5)',
    Italian_Variation: 'Variante Italiana (4.Bc4)',
    Other_variations: 'Quatro Cavalos (outras)',
    Rubinstein_Countergambit: 'Contragambito Rubinstein (4...Nd4)',
    Scotch_Variation: 'Escocesa (4.d4)',
    Scotch_Variation_Accepted: 'Escocesa aceita (4.d4 exd4)',
    Spanish_Variation: 'Espanhola (4.Bb5)',
    Symmetrical: 'Simétrica',
  }),
  tema: { brancas: 'quatro-cavalos', pretas: 'quatro-cavalos-pretas' },
  fonte: 'partidas do Jogo dos Quatro Cavalos',
  livro: { brancas: 'Quatro Cavalos, táticas pelas brancas', pretas: 'Contra os Quatro Cavalos, táticas pelas pretas' },
}
ABERTURAS.petrov = {
  etiqueta: ['Russian_Game', 'Petrovs_Defense'],
  nome: 'Petrov',
  variantes: porSufixo(['Russian_Game', 'Petrovs_Defense'], 'Petrov', {
    Classical_Attack: 'Ataque Clássico (3.Nxe5)',
    Cochrane_Gambit: 'Gambito Cochrane',
    Cozio_Attack: 'Ataque Cozio',
    Damiano_Variation: 'Damiano',
    French_Attack: 'Ataque Francês',
    Italian_Variation: 'Variante Italiana (3.Bc4)',
    'Karklins-Martinovsky_Variation': 'Karklins-Martinovsky',
    Kaufmann_Attack: 'Ataque Kaufmann',
    Millennium_Attack: 'Ataque do Milênio',
    Modern_Attack: 'Ataque Moderno (3.d4)',
    Nimzowitsch_Attack: 'Ataque Nimzowitsch',
    Other_variations: 'Petrov (outras)',
    Paulsen_Attack: 'Ataque Paulsen',
    Stafford_Gambit: 'Gambito Stafford (3...Nc6)',
    Three_Knights_Game: 'Três Cavalos (3.Nc3)',
  }),
  tema: { pretas: 'petrov', brancas: 'petrov-brancas' },
  fonte: 'partidas da Defesa Petrov',
  livro: { pretas: 'Petrov, táticas pelas pretas', brancas: 'Contra a Petrov, táticas pelas brancas' },
}
ABERTURAS.londres = {
  // O lichess põe a maior parte do Londres como variante de outras famílias (Queen's Pawn Game,
  // Indian Defense): essas entram pela 2ª etiqueta. O Londres acelerado é 1.d4 d5 2.Bf4.
  etiqueta: ['London_System', 'London_System_with_Bd3', 'London_System_with_Be2'],
  subetiquetas: [
    'Queens_Pawn_Game_London_System',
    'Queens_Pawn_Game_Accelerated_London_System',
    'Indian_Defense_London_System',
    'Indian_Defense_Accelerated_London_System',
  ],
  nome: 'Sistema Londres',
  fases: [12, 17],
  porFaixa: 300,
  variantes: {
    Queens_Pawn_Game_London_System: 'Londres contra ...d5 (3.Bf4)',
    Queens_Pawn_Game_Accelerated_London_System: 'Londres acelerado (1.d4 d5 2.Bf4)',
    Indian_Defense_London_System: 'Londres contra ...Nf6 (3.Bf4)',
    Indian_Defense_Accelerated_London_System: 'Londres acelerado contra ...Nf6 (2.Bf4)',
    London_System_Other_variations: 'Sistema Londres',
    London_System_Poisoned_Pawn_Variation: 'Peão envenenado (...Qb6)',
    London_System_with_Bd3_Other_variations: 'Londres com Bd3',
    London_System_with_Be2_Other_variations: 'Londres com Be2',
  },
  tema: { brancas: 'londres', pretas: 'londres-pretas' },
  fonte: 'partidas do Sistema Londres',
  livro: { brancas: 'Sistema Londres, táticas pelas brancas', pretas: 'Contra o Sistema Londres, táticas pelas pretas' },
}
ABERTURAS['gambito-escoces'] = {
  // O lichess não tem família própria: o gambito é a 2ª etiqueta da Escocesa (3.d4 exd4 4.Bc4)
  // ou da Italiana (3.Bc4 e depois d4). A `etiqueta` não casa com nenhuma família; tudo entra
  // pelas subetiquetas. As táticas começam cedo e escasseiam depois do lance 16, daí as fases.
  etiqueta: 'Scotch_Gambit',
  subetiquetas: ['Scotch_Game_Scotch_Gambit', 'Italian_Game_Scotch_Gambit', 'Italian_Game_Scotch_Gambit_Declined'],
  nome: 'Gambito Escocês',
  fases: [12, 16],
  porFaixa: 300,
  variantes: {
    Scotch_Game_Scotch_Gambit: 'Gambito Escocês (3.d4 exd4 4.Bc4)',
    Italian_Game_Scotch_Gambit: 'Gambito Escocês pela Italiana (3.Bc4 e 4.d4)',
    Italian_Game_Scotch_Gambit_Declined: 'Gambito Escocês recusado',
  },
  tema: { brancas: 'gambito-escoces', pretas: 'gambito-escoces-pretas' },
  fonte: 'partidas do Gambito Escocês',
  livro: { brancas: 'Gambito Escocês, táticas pelas brancas', pretas: 'Contra o Gambito Escocês, táticas pelas pretas' },
}
const CONFIG = ABERTURAS[ABERTURA]
if (!CONFIG) throw new Error(`Abertura: ${Object.keys(ABERTURAS).join(' ou ')}`)
const VARIANTES = CONFIG.variantes
const PREFIXOS = [CONFIG.etiqueta].flat()
const FASES = fases(CONFIG.fases ?? [10, 15])
const POR_FAIXA = CONFIG.porFaixa ?? POR_FAIXA_PADRAO

/** Etiqueta sem tradução: tira o prefixo e os "_" ("Sicilian_Defense_Foo_Variation" → "Foo"). */
const nomeDaVariante = (etiqueta) =>
  VARIANTES[etiqueta] ??
  (PREFIXOS.reduce((e, prefixo) => e.replace(new RegExp(`^${prefixo}_?`), ''), etiqueta).replace(/_(Variation|Attack)$/, '').replaceAll('_', ' ').trim() ||
    CONFIG.nome)

// PRNG com semente (mulberry32), para a amostra ser reproduzível.
let semente = 20261119
const aleatorio = () => {
  semente |= 0
  semente = (semente + 0x6d2b79f5) | 0
  let t = Math.imul(semente ^ (semente >>> 15), 1 | semente)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

const reservatorios = FASES.map(() => FAIXAS.map(() => ({ vistos: 0, lista: [] })))
const semNome = new Map()

const linhas = createInterface({ input: createReadStream(ARQUIVO), crlfDelay: Infinity })
let total = 0
let cabecalho = true
for await (const linha of linhas) {
  if (cabecalho) {
    cabecalho = false
    continue
  }
  total++
  const [id, fen, lances, rating, desvio, popularidade, jogadas, temas, url, aberturas] = linha.split(',')
  const [familia, subetiqueta] = aberturas?.split(' ') ?? []
  if (!PREFIXOS.includes(familia) && !(CONFIG.subetiquetas ?? []).includes(subetiqueta)) continue
  // O FEN é a posição antes do lance do adversário: brancas na vez = as pretas resolvem.
  if (fen.split(' ')[1] !== (PRETAS ? 'w' : 'b')) continue
  if (Number(popularidade) < 85 || Number(jogadas) < 300 || Number(desvio) > 90) continue
  const r = Number(rating)
  const faixa = FAIXAS.findIndex((f) => r >= f.min && r < f.max)
  if (faixa < 0) continue
  // Número do lance que resolve: as pretas respondem no mesmo lance do FEN; as brancas, no seguinte.
  const lance = Number(fen.split(' ')[5]) + (PRETAS ? 0 : 1)
  const fase = FASES.findIndex((f) => lance >= f.min && lance <= f.max)
  if (fase < 0) continue
  const etiquetas = aberturas.split(' ')
  const variante = etiquetas[1] ?? etiquetas[0]
  if (!VARIANTES[variante]) semNome.set(variante, (semNome.get(variante) ?? 0) + 1)
  const res = reservatorios[fase][faixa]
  res.vistos++
  const item = { id, fen, lances, rating: r, lance, variante, temas: temas.split(' '), url }
  if (res.lista.length < RESERVATORIO) res.lista.push(item)
  else {
    const j = Math.floor(aleatorio() * res.vistos)
    if (j < RESERVATORIO) res.lista[j] = item
  }
  if (total % 1000000 === 0) console.log(`${total.toLocaleString('pt-BR')} problemas lidos…`)
}
console.log(`Total: ${total.toLocaleString('pt-BR')} problemas.`)
if (total < 100000) throw new Error('A base parece incompleta; nada foi gravado.')

function converter(item) {
  const jogo = new Chess(item.fen)
  const sans = item.lances.split(' ').map((uci) => jogo.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }).san)
  return { fen: item.fen, previo: sans[0], linha: sans.slice(1) }
}

mkdirSync('data/taticas', { recursive: true })
for (const [f, fase] of FASES.entries()) {
  const problemas = []
  for (const [i, faixa] of FAIXAS.entries()) {
    const candidatos = reservatorios[f][i].lista
    for (let k = candidatos.length - 1; k > 0; k--) {
      const j = Math.floor(aleatorio() * (k + 1))
      ;[candidatos[k], candidatos[j]] = [candidatos[j], candidatos[k]]
    }
    // Faixa curta: usa todos os candidatos em vez de afrouxar os filtros de qualidade.
    if (candidatos.length < MINIMO_POR_FAIXA) throw new Error(`${fase.arquivo}/${faixa.nome}: só ${candidatos.length} candidatos`)
    if (candidatos.length < POR_FAIXA) console.warn(`${fase.arquivo}/${faixa.nome}: só ${candidatos.length} candidatos, usando todos`)
    const escolhidos = candidatos.slice(0, POR_FAIXA).sort((a, b) => a.rating - b.rating)
    console.log(`${fase.arquivo} ${faixa.nome}: ${reservatorios[f][i].vistos} candidatos`)
    for (const p of escolhidos) {
      problemas.push({
        ...converter(p),
        partida: `${nomeDaVariante(p.variante)} · lance ${p.lance} das ${LADO}`,
        rating: p.rating,
        faixa: faixa.nome,
        lichess: p.id,
      })
    }
  }
  const conjunto = {
    id: fase.arquivo,
    tipo: 'tatica',
    tema: CONFIG.tema[LADO],
    nome: fase.nome,
    fonte: `Base de problemas do lichess (CC0), lichess.org: ${CONFIG.fonte}`,
    livro: CONFIG.livro[LADO],
    lances: 0,
    problemas: problemas.map((p, i) => ({ n: i + 1, ...p, solucoes: [p.linha[0]] })),
  }
  writeFileSync(`data/taticas/${fase.arquivo}.json`, JSON.stringify(conjunto))
  console.log(`${fase.arquivo}: ${conjunto.problemas.length} problemas`)
}
console.log('Variantes sem nome em português (mais comuns):', [...semNome].sort((a, b) => b[1] - a[1]).slice(0, 15))
