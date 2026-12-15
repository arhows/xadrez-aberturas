// Gera data/taticas/livro-londres-{taticas,estrategia}.json: os 60 exercícios dos capítulos 11 e 12 do livro.
// As posições vieram dos diagramas do PDF (lidos duas vezes: enunciado e solução) e cada linha é jogada no chess.js.
// Explicações: paráfrase fiel das soluções do livro. `tambem` = outros primeiros lances que o livro dá como igualmente bons.
// Uso: node scripts/livro/exercicios.mjs
import { writeFileSync } from 'node:fs'
import { Chess } from 'chess.js'

// [n, partida, "nº do lance" (com ... = pretas), posição, linha, explicação, { tambem, tarefa }]
const EXERCICIOS = [
  [1, 'Prié–Svetushkin, França 2009', '13', 'r4rk1/pp1b1ppp/2n1p3/2qp4/8/2PBP3/PP1N1PPP/R2QK2R', 'Bxh7+ Kxh7 Qh5+ Kg8 Ne4 Qc4 Ng5', 'Sacrifício que Prié achou na análise de casa; os programas custam a encontrá-lo, mas, quando o veem, dão clara vantagem às brancas. A partida seguiu 16...Rfd8 17.Qxf7+ Kh8 18.Qh5+ Kg8 19.Qf7+ Kh8 20.h4! Ne5 21.Qh5+ Kg8 22.O-O-O!, com vantagem decisiva. 15...Qb5 é parecido, também com 16.Ng5. É a partida 52 do livro.'],
  [2, 'Gonzalez Eiris–Ramon Losada, Espanha 2014', '11', 'r1bq1rk1/1p1nbppp/p3p3/2ppP3/5B1P/2PBP3/PP1N1PP1/R2QK2R', 'Bxh7+ Kxh7 Qh5+ Kg8 Nf3 Re8 Ng5 Bxg5 hxg5 Kf8 g6 Ke7 gxf7 Rf8 Bg5+', 'De novo o sacrifício temático em h7, com ataque decisivo. 13...f6 parece defender melhor, mas também perde com 14.Ng5!! fxg5 15.hxg5. Se 14...Nf8, então 15.Qxf7+ Kh8 16.h5 Bxg5 17.h6!. A partida continua no exercício seguinte.'],
  [3, 'Gonzalez Eiris–Ramon Losada, Espanha 2014', '19', 'r1bq1r2/1p2kPp1/p3pn2/2ppP1BQ/8/2P1P3/PP3PP1/R3K2R', 'Qg6 Rxf7 Rh7 Qf8 exf6+ Kd6 fxg7 Qg8 Bh6', 'As brancas não se apressam em recuperar material: 19.Qg6!! abre caminho para a torre invadir pela coluna h, e 20.Rh7! completa a ideia. Também ganhava 20.exf6+ gxf6 21.Rh7. No fim não há defesa contra 24.Rh8. É a partida 59 do livro.'],
  [4, 'Kharlov–Hillarp Persson', '20', '1r3rk1/p4pb1/1p1N2pp/2pB2q1/8/2P4b/PP3PP1/R2QR1K1', 'Nxf7 Rxf7 Bxf7+ Kh7 Qd5', 'Se 21...Kxf7, então 22.Qf3+ Bf5 (22...Qf5 23.Qxh3) 23.Qd5+ Kf8 24.Qd6+ Kf7 25.Qxb8. As brancas venceram em 25 lances.'],
  [5, 'Pereyra Puebla–Cassani, por correspondência 1982', '11', 'r1b2rk1/ppqn1ppp/2n1p3/2ppP3/5B2/2PBPN2/PP3PPP/R2QK2R', 'Bxh7+ Kh8 Ng5 Ncxe5 Bxe5 Nxe5 Qh5 g6 Qh6', 'O sacrifício temático dá vantagem decisiva: é o Ataque Pereyra na forma mais pura. Se 11...Kxh7, 12.Ng5+ Kg8 13.Qh5 e mate. Depois de 12.Ng5 o único lance era 12...g6, mas as brancas têm ataque ganhador com 13.h4. No fim, o mate vem em quatro lances. É a partida 5 do livro.'],
  [6, 'De Prado–Larrosa, Arteixo 2007', '18', '5rk1/1bqnppbp/pp1p1np1/8/PPBP4/1Q2PN1P/3N1PPB/5RK1', 'Ng5 e6 Bxe6 Nb8 Bxf7+ Rxf7 Bxd6', 'As pretas não conseguem parar as duas ameaças: entrar em f7 ou sacrificar em e6. Era preciso aceitar a perda do peão com 18...Qc8 19.Bxf7+ Kh8, embora 20.Bc4 deva ganhar. 19...fxe6 20.Nxe6 também não salvava. É a partida 22 do livro.'],
  [7, 'De Prado–Manolache, Ferrol 2010', '11', 'r1b1kb1r/p3pp1p/1npp1np1/qp6/3P2P1/P1N1BN1P/1PPQPPB1/R3K2R', 'Ne5 dxe5 b4 Qa6 Bxc6+ Bd7 Bxa8 Nxa8 dxe5 Ng8 f4', 'As brancas ficam com clara vantagem. Se 13...Nfd7, 14.Nxb5 ganha.'],
  [8, 'De Prado–Fernandez Borrego, Espanha 2012', '30', 'rr6/5p1k/q1p1p1p1/1bP4p/p2PB2P/2Q1PP2/P7/K1R3R1', 'd5 cxd5 Qf6 Be8 Rg5', 'O sacrifício de peão decide, porque abre para a dama o caminho da ala do rei, onde as pretas não têm defensores. Havia uma vitória mais espetacular com 31.Rxg6!! fxg6 32.Bxg6+ Kxg6 33.Rg1+ Kf7 34.Rg7+ Ke8 35.Rh7. Depois de 32...dxe4, o mais preciso era 33.Rxh5+! gxh5 34.Rg1, com mate imparável.'],
  [9, 'B. Perez–Mejuto, Espanha 2014', '15', 'r3rbk1/pbqn1pp1/1p1ppn1p/6N1/2NP1B2/2PB3P/PPQ2PP1/R3R1K1', 'Bh7+', 'As pretas abandonaram: 15...Kh8 16.Nxf7 é mate, e 15...Nxh7 16.Qxh7 também.'],
  [10, 'Prié–Karpov, Ajaccio (blitz) 2007', '24', '5rk1/3qbppp/p1bnp3/1p1p4/3P4/PP1BP1BP/4QPP1/1NR3K1', 'Bxh7+ Kxh7 Bxd6 Qxd6 Qc2+ Kg8 Qxc6', 'Com esta pequena combinação as brancas ganham um peão. Na partida Prié jogou 25.Qc2+ Ne4 26.Qxc6 Qxc6 27.Rxc6 (±), mas o livro aponta 25.Bxd6 como mais preciso, com clara vantagem. A partida terminou empatada. É a partida 28 do livro.'],
  [11, 'De Prado–Patiño, Espanha 2011', '18', 'P31:34', 'Bxh6 e5 Bh7+ Kh8 Qg6 Rf7 Bf4', 'O sacrifício deve ganhar, mas era essencial calcular o que acontece se as pretas não tomam a peça. O mais difícil era 18...Kh8, que pede 19.Bf4!! e5 20.Qe2!!: a ideia escondida é a dama ir a h5. Se 18...gxh6, 19.Bh7+ Kh8 20.Qg6. O lance final, 21.Bf4!!, libera a coluna h para a dama; depois de 21...exf4 o mais direto era 22.Nh4!!. É a partida 31 do livro.'],
  [12, 'Blatny–Jurek, Tchecoslováquia 1990/91', '21', '2rk1qr1/pb2bp2/1p1p1np1/1B1p2N1/8/8/PPPNQPP1/2K1R2R', 'Qe6 Rxc2+ Kxc2 fxe6 Nxe6+ Kc8 Nxf8', '21.Qe6! é bonito, mas o livro considera ainda mais forte o espetacular 21.Rh7!!, com a ameaça imparável 22.Rxf7: se 21...Nxh7 22.Nxh7, a dama preta não pode sair por causa do mate em e7. Contra 21.Qe6, a única defesa é 21...Rxc2+; 21...fxe6 leva a 22.Nxe6 mate. É a partida 29 do livro.', { tambem: ['Rh7'] }],
  [13, 'Caselas Cabanas–Khamrakulov, Ortigueira 2005', '14', 'r1bqkb1r/pp1npp1p/6p1/2pPP3/6n1/2N2N2/P1PB2PP/1R1QKB1R', 'e6 fxe6 Ng5 Ndf6 Bb5+ Bd7 Nxe6', 'Lance-chave, que abre a posição: todas as peças pretas ainda estão em casa, menos o cavalo de g4, que logo será atacado. Se 14...Ndf6 ou 14...Nb6, 15.Bb5+ ganha. Depois de 15.Ng5! tudo perde para as pretas.'],
  [14, 'Garcia Palermo–Corvi, Frascati 2005', '17', 'r3k2r/2p2qbp/1p1ppn2/pP1n1pB1/3P3N/1B2P2P/1PP2P2/R2QK1R1', 'Nxf5 exf5 Bxf6 Qxf6 Qh5+ Ke7 Bxd5', 'Se 17...Ne4, 18.Bh4 ganha. Se 18...Bxf6, as brancas recuperam a peça com 19.Qf3 e vantagem decisiva. É a partida 35 do livro.'],
  [15, 'De Prado–J. P. Garcia, Espanha 2014', '12', 'r1b2rk1/pp2bppp/nq2p3/1N1p3n/P2P1B2/1QP1PN2/4BPPP/R3K2R', 'Bc7 Nxc7 a5 Qc6 Ne5 Nxb5 Nxc6 bxc6 Bxh5', 'As pretas têm de entregar a dama por duas peças: 14...Qa6 e 14...Qe8 perdem para 15.Nxc7. Se 12...Qc6, 13.Ne5 Qe8 14.Bxh5 ganha.'],
  [16, 'De Prado–Stanoev, Arteixo 2007', '23', '1rbn2kr/p1q2p2/4p1p1/2ppP1NP/3P2Q1/2PBP3/P6P/R4RK1', 'Nxf7 Nxf7 Bxg6 Nd8 Bh7+ Kxh7 Qg6#', 'O livro mostra a vitória imediata com 23.Nxf7!. Se 24...Rh7, 25.Bxf7+ Kf8 26.Qg8+. Na partida as brancas jogaram 23.hxg6 f5! 24.Qg3 (não 24.exf6?? Qxh2 mate) 24...Qg7 25.Nh7, também com vantagem decisiva.', { tambem: ['hxg6'] }],
  [17, 'De Prado–D. Perez, Ferrol 2012', '12', 'r1b2rk1/1pqn2pp/p1nbpp2/2ppN3/3P1P2/2PBP1B1/PP1N2PP/R2Q1RK1', 'Bxh7+ Kxh7 Qh5+ Kg8 Ng6', 'O livro anota 12.Bxh7+!?: objetivamente o sacrifício não dá vantagem, mas complica a partida, e na prática a defesa das pretas é difícil. Elas podem responder com 14...Rd8 ou 14...Re8 15.e4 Ne7 (⩲ no fim da variante). Na partida as brancas erraram depois com 17.Ng5+?, em vez de 17.Nge5+! ou 17.Ngh4!, mas venceram em 23 lances.', { tarefa: 'As brancas jogam: ache o sacrifício que complica a partida.' }],
  [18, 'De Prado–D. Perez, Espanha 2013', '27', '6rk/3q2rp/p1n1pb2/1p1p1p2/2pP1P2/P1P1PNRQ/1PB4P/6RK', 'Qxh7+ Kxh7 Rh3+ Bh4 Rxh4#', 'Se 27...Rxh7, 28.Rxg8 é mate. Na partida as brancas não viram o mate e jogaram 27.Qh6?, com igualdade.'],
  [19, 'Sedlak–Mihok, Hungria 2011/12', '7', 'r3kbnr/pp2pppp/1qn5/3p1b2/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR', 'Qxf5 Qxb2 Qxd5 Qxa1 Qb5', 'Este lance funciona quando as brancas podem tomar o peão de d5 no lance seguinte; senão, elas devem jogar Qc1. 8...Qc1+ não é melhor: 9.Ke2 Qb2+ 10.Nd2! Qxa1 11.Qb5. Se 8...e6 9.Qxc4 Qxa1 10.Qb3 (±). É a partida 44 do livro.'],
  [20, 'Jobava–Savchenko, Minsk 2014', '33', '2n3k1/r5r1/2p5/p1Nppq1B/1p1P4/4P3/PPP4Q/2K4R', 'Bg6 Qxg6 Qh8+ Kf7 Rf1+', 'Se 33...Rxg6, 34.Qh8+ Kf7 35.Rh7+ e mate. No fim, 35...Ke7 36.Qf8 é mate. É a partida 49 do livro.'],
  [21, 'Stefanova–Rafael Rodriguez, Mondariz 1999', '21', 'r1q1r1k1/p3b2p/bp2pnpB/3p4/3P2P1/2PB1N2/PP5P/RQ3RK1', 'Bxg6 Bxf1 Bxh7+ Kh8 Ne5', 'Sacrifício bastante claro, que decide a partida. 21...hxg6?? leva a 22.Qxg6+ Kh8 23.Qg7 mate. Mais tenaz era 21...Ne4. No fim as pretas abandonaram: teriam de entregar muito material para evitar o mate. É a partida 57 do livro.'],
  [22, 'Ibrahimov–Zhelnin, Moscou 1998', '5', 'r1bqk1nr/pppnppbp/3p2p1/8/2BPP3/5N2/PPP2PPP/RNBQK2R', 'Bxf7+ Kxf7 Ng5+ Ke8 Ne6', 'As pretas abandonaram depois de 5.Bxf7+. Se 6...Kf6, 7.Qf3 é mate; com 6...Ke8 7.Ne6 a dama não tem para onde ir.'],
  [23, 'Hebden–Birnboim, Rishon-le-Zion 1992', '10', 'rn1q1rk1/pbp1ppb1/1p3n1p/3pN1pP/3P1B2/2N1P3/PPP1BPP1/R2QK2R', 'Bxg5 hxg5 h6 Bh8 h7+ Kg7 f4', 'Se 11...Bxh6, 12.Rxh6 (±). Para 12...Nxh7, veja o exercício seguinte. Na partida as brancas jogaram o inferior 13.Bd3 (=), mas venceram em 26 lances.'],
  [24, 'Hebden–Birnboim, Rishon-le-Zion 1992 (variante)', '13', 'rn1q1rkb/pbp1pp1n/1p6/3pN1p1/3P4/2N1P3/PPP1BPP1/R2QK2R', 'Ba6', 'Se as pretas tomam o bispo, com 13...Bxa6 ou 13...Nxa6, 14.Qh5 força o mate.'],
  [25, 'Franke–Krallmann, Bad Zwesten 2006', '10', 'rn2kb1r/p3pppp/1pb2n2/q1NpN3/2pP1B2/2P1P3/PP3PPP/R2QKB1R', 'Nb3 Qa6 Nd2 b5 a4 bxa4 b3', 'Se 10...cxb3, 11.axb3. Se 11...Qc8, 12.b3 (±). Na partida as brancas jogaram 13.Nxc6 (±) e venceram em 21 lances.'],
  [26, 'S. Kovacevic–De Luna Butz, Madri 2005', '17', 'r1qb1rk1/1p1n1pp1/pPp1p2p/3pNb2/3P1B2/1Q2P2P/PP2BPP1/R1R3K1', 'Nxc6 Nxb6 Nxd8 Qxd8 Bc7', 'Se 17...bxc6, 18.b7. O livro aponta que 17.Rxc6!! era ainda melhor: 17...bxc6 18.b7 Nxe5 19.bxc8=Q Rxc8 20.Bxe5.', { tambem: ['Rxc6'] }],
  [27, 'Mitkov–Shulman, Bolingbrook 2005', '22', 'r1b3k1/pp4pp/2n1pr1q/2Bp4/2p5/8/P1BN2PP/2RQ1RK1', 'Nxc4 dxc4 Qd6 Bd7 Qxd7', 'A ameaça de 23.Qd6! é 24.Qf8+!. Era melhor 22...Bd7, embora 23.Re1 deixe as brancas melhor (±).'],
  [28, 'Wirthensohn–Keller, Saas Almagell 2005', '14', 'r1bq1rk1/1p3p1p/p3pbpQ/2ppB2n/3P4/2PBPN2/PP3PPP/R3K2R', 'g4 Ng7 Ng5 Re8 Qxh7+ Kf8 Qh8+ Ke7 Bxf6+', 'Se 14...Bxe5 15.dxe5 Ng7 16.Ng5, e se 14...Bg7 15.Bxg7 Nxg7 16.Ng5. 15...Bxg5? permite 16.Qxg7 mate. No fim as pretas abandonaram: 18...Kxf6 19.Nh7+ Ke7 20.Qxg7.'],
  [29, 'Nogueiras–Todorovic, internet 2005', '19', '1r3rk1/p4ppp/b1N1p3/3p2P1/3PnP2/1Pq5/P2N2P1/R2QK2R', 'Ne7+ Kh8 Rxh7+ Kxh7 Qh5#', 'O cavalo tira a casa g8 do rei, e o sacrifício da torre abre a coluna h para a dama dar mate.'],
  [30, 'Mohsen–Morteza, Irã 2005', '12', 'r2qkb1r/1b1npp1p/p5pP/1pppN1Pn/3P1B2/2N1P3/PPP2P2/R2QKB1R', 'Rxh5 gxh5 Nxf7 Kxf7 Qxh5+ Kg8 Bh3', 'A ideia é 16.Be6 mate! A partida seguiu 15...Qb6 16.Bxd7 Bc8 17.Nxd5 Qb7? 18.Nxe7+ Bxe7 19.Qe8+ e as pretas abandonaram; 17...Qg6 também perdia.'],

  [31, 'Soppe–Kovaliov, Los Polvorines 2005', '8', 'r3kb1r/pp1n1ppp/1qp1pn2/3p1b2/2PP1B2/1Q2PN2/PP1N1PPP/R3KB1R', 'c5 Qxb3 axb3', 'A partida seguiu 9...a6 10.h3 Be7 11.b4! Rc8 12.Nb3 Bd8 13.Na5 Bxa5 14.bxa5 Ra8 15.Ra4! (±). Assim as brancas deixam as pretas com um peão atrasado em b7, que pode ser atacado levando a torre pela quarta fileira. Se 9...Nh5, 10.b4 Nxf4 11.exf4 Be7 12.b5, com vantagem branca.'],
  [32, 'Bauer–Edouard, Calvi 2011', '16', 'r1q2rk1/4ppbp/ppn2np1/3p4/P1pP1B2/Q1P1PN1P/1P1N1PP1/2RR2K1', 'b3 b5 bxc4 bxc4 Rb1', 'É a ruptura temática nestas posições, e vale a pena memorizá-la. As brancas ficam melhor pelo controle da coluna b: o bispo de f4 impede as torres pretas de chegarem a b8, e falta às pretas o bispo de casas claras. Na partida as brancas jogaram 17.axb5?! (=). Se 16...cxb3 17.Qxb3, o peão b das pretas fica fraco. É a partida 12 do livro.'],
  [33, 'Markowski–Gajewski, Chorzow 2013', '8', 'r1bq1rk1/pp2ppbp/2n2np1/2pp4/3P1B2/2P1PN2/PP1NBPPP/R2QK2R', 'dxc5 a5 a4 Nh5 Bg5 h6 Bh4 g5 Nd4', 'Contra esta ordem de lances das pretas, tomar em c5 não é só jogável, é bom (⩲): cede o centro e permite …e5, mas não é fácil para as pretas recuperar o peão. É a partida 9 do livro.'],
  [34, 'Mason–Wittek, Viena 1882', '10', 'r2q1rk1/1bpnbppp/pp2pn2/3pN3/3P1B2/2PBP3/PP1N1PPP/R2Q1RK1', 'Qf3 Re8 Qh3', 'Outro plano típico: impedir …Ne4 e começar a levar a dama à ala do rei (f3-h3) para atacar o rei preto (⩲). É a partida 1 do livro.'],
  [35, 'Vazquez Igarza–Candela Perez, Madri 2010', '13', 'r1b1r1k1/pp1nqpbp/2pp1np1/8/1PPPp3/2N1P2P/P2NBPPB/R2Q1RK1', 'c5 d5 b5 Nf8 bxc6 bxc6 Qa4', 'A ruptura típica nestas posições (±): com a diagonal h2-b8 aberta, o bispo de h2, que parecia fazer pouco, volta à vida e vira uma peça-chave. As pretas ficam com fraquezas em c6 e a7, e o bispo branco é muito melhor que o de g7. Se 13...dxc5, 14.bxc5 b6 15.Bd6. É a partida 14 do livro.'],
  [36, 'Kamsky–Salem, Khanty-Mansiysk (blitz) 2013', '16', 'r1bq1r1k/p2nn1bp/2p3p1/3p1p2/P1PPp3/4P2P/3NBPPB/RN1Q1RK1', 'Nc3', 'O livro indica 16.Nc3!, por exemplo 16...g5 17.Rc1 f4 18.cxd5 cxd5 19.Nb5 (±), ou 16...Ba6 17.cxd5 Bxe2 18.Qxe2 cxd5 19.Nb5 (±). Na partida Kamsky trocou antes com 16.cxd5?, e as pretas podiam igualar com 16...Nxd5!, que impede 17.Nc3, seguido de …c5; elas retomaram de peão e ficaram pior. É a partida 16 do livro.'],
  [37, 'Alvarez Fernandez–Bazan Solera, Infiesto 2008', '17', 'r1r3k1/1p2ppbp/1p1p1np1/2pb4/3P1B2/P1P1PB1P/1P1N1PP1/R3R1K1', 'e4 Bc6 d5 Bb5 e5', 'O plano correto é avançar os peões centrais e romper em e5. Depois de 19...Ne8 20.exd6 exd6 21.Re7! as brancas ficam melhor (±); 19...dxe5 20.Bxe5 Ba6 21.Rad1 era um pouco melhor para as pretas. Na partida as brancas jogaram 20.Bg4 (⩲), um pouco inferior, e empataram.'],
  [38, 'De Prado–Barlov, Ferrol 2012', '21', '2r1r1k1/1b1n1p1p/3ppnpb/1B6/3P4/4PN1P/1P1NQPP1/2q1R1K1', 'Nc4 Qxe1+ Nxe1 Bc6 Nxd6 Bxb5 Nxb5', 'Este lance intermediário impede as torres pretas de entrarem no campo branco e ao mesmo tempo ataca d6 (+−). Na partida as brancas jogaram o inferior 21.Rxc1? Rxc1+ 22.Nf1 (=) e acabaram perdendo. Atenção: na posição do diagrama o Stockfish também escolhe 21.Nc4, mas vê as pretas com material a mais; pode haver um erro no diagrama do livro.'],
  [39, 'Kamsky–Svidler, Rússia 2013', '15', 'r2q1rk1/1b1npp1p/1p1p2pb/p2n4/P2P4/2P2N1P/1P1N1PPB/R2QRBK1', 'Nc4 N7f6 Na3', 'O cavalo vai para a casa fraca b5: um plano comum, que convém memorizar. Seguiu-se 16...Bf4 17.Bxf4 Nxf4 18.Nb5 Ne6, e agora 19.Nh2 (⩲); Kamsky jogou 19.g3 (=). Também era jogável 17.Nb5 Bxh2+ 18.Nxh2 (⩲). É a partida 21 do livro.'],
  [40, 'Kamsky–Tiviakov, Montreal 2007', '15', 'r3r1k1/1bqnbppp/1p1ppn2/p7/P1PP4/3B1N1P/1P1N1PPB/R2QR1K1', 'Nb1 Qd8 Nc3', 'Kamsky recicla o cavalo rumo a b5, e de novo o plano é bom. As brancas ficam um pouco melhor, com mais espaço, pressão em d6 e a casa b5. Depois de 16...d5 17.b3 Bb4 18.Rc1 Rc8 19.Re3! a torre pode ir à ala da dama por c3 ou à do rei por g3. É a partida 25 do livro.'],
  [41, 'De Prado–Leira, Espanha 2010', '6', 'rnb1k2r/pp1pppbp/1q3np1/2p5/3P1B2/2P1PN2/PP3PPP/RN1QKB1R', 'Na3 Qxb2 Nc4 Qxc3+ Nfd2 cxd4 Rc1 d5 Ne5 O-O Rxc3', 'Defesa indireta do peão de b2. É melhor 6...cxd4 7.Nc4 Qd8 8.exd4 (⩲). Se 7...Qb5, 8.Nd6+ ganha. Depois de 8.Nfd2, 8...b5 resistia um pouco mais, mas as brancas ficam melhor com 9.Rc1 Qb4 10.Rb1. No fim as brancas ganham a dama e a partida.'],
  [42, 'De Prado–M. Garcia, Espanha 2009', '19', 'r4rk1/pb2bpp1/1p2pn1p/8/1PN1PB1q/P2B1P1P/2Q3P1/R2R2K1', 'g3 Qxh3 Rd2 e5 Nxe5', 'As brancas oferecem um peão para caçar a dama: 20.Rd2! ameaça 21.Rh2. Era preciso 20...Qh5, entregando a dama por algum contrajogo depois de 21.Ne5. O mais calmo 19.Bd6! também era bom. É a partida 30 do livro.', { tambem: ['Bd6'] }],
  [43, 'De Prado–R. Martinez, Espanha 2013', '9', 'r2q1rk1/pbpnppbp/1p1p1np1/8/P2P1B2/4PN1P/1PP1BPP1/RN1Q1RK1', 'a5 a6 axb6 cxb6 c4', 'Quando as pretas não jogam …a6, para responder a a5 com …b5, este avanço é bom e dá uma pequena vantagem. As brancas ficam com a coluna a semiaberta e a melhor estrutura, porque a6 e b6 são fracos.'],
  [44, 'De Prado–Villar, Espanha 2011', '6', 'rnb1kb1r/pp2pp1p/1q1p1np1/2p5/3P1B2/4PN1P/PPP2PP1/RN1QKB1R', 'Nbd2 Qxb2 dxc5 dxc5 Rb1 Qxa2 Nc4', 'Com o peão preto em d6, 6.Na3? não serve: na partida seguiu-se 6...Qxb2 7.Nb5 Qb4+ 8.c3 Qa5, com vantagem das pretas. O melhor para elas contra 6.Nbd2! é 6...Bg7 7.Bd3 O-O 8.O-O (=). Se 7...d5 8.Rb1 (⩲), e se 8...Qc3 9.Bb5+ Bd7 10.O-O (±).'],
  [45, 'De Prado–W. Lopez, Ferrol 2003', '19', 'r1bq1rk1/6bp/p5p1/1p3p2/2pN1B2/2P4P/PP1Q1PP1/R3R1K1', 'Be5 Bxe5 Rxe5', 'As brancas eliminam o bispo de casas escuras: ficam com um bom cavalo contra um bispo ruim, e as casas escuras das pretas ficam fracas. 19.Rad1 (±) também era bom. A partida seguiu 20...Re8 21.Rxe8+ Qxe8 22.Re1 Qd8 23.Qe3 Bd7? 24.Qe5 Rc8 25.Qd5+ e as pretas abandonaram.', { tambem: ['Rad1'] }],
  [46, 'Prié–Garza Marco, Castell de Sant Ferran 2008', '15', 'q1r2rk1/pb2bppp/1pnppn2/8/3P4/P2BPN1P/1P1NQPPB/2R2RK1', 'e4 d5 e5', 'O plano correto: ocupar o centro, ameaçar e5 e bloquear a diagonal h1-a8. 15...d5? é um erro estratégico claro, porque fecha de vez a grande diagonal e dá às brancas mão livre contra o rei; era melhor 15...Rfd8 (⩲). Depois de 16...Nd7 17.h4 (±) as brancas aproveitam a falta de peças pretas na ala do rei; 17.Bf4 e 17.Qe3 também eram bons. É a partida 27 do livro.'],
  [47, 'Ortega Ruiz–Naumkin, Gallipoli 2013', '5...', 'rn1qkb1r/pbpp1ppp/1p2pn2/8/3P1B2/4PN1P/PPP2PP1/RN1QKB1R', 'Bd6', 'Jogar ou não h3 é uma das decisões em que quem joga o Londres mais erra. Contra a Índia da Dama, h3 só deve vir quando as pretas já jogaram …Be7 e ameaçam …Nh5. Se vem antes da hora, as pretas igualam com 5...Bd6!: as brancas não têm nada melhor que trocar em d6, porque depois de Bg3 Bxg3 teriam de retomar com o peão f. Com o peão ainda em h2, retomariam com ele, abrindo a coluna h.', { tarefa: 'As brancas acabam de jogar 5.e3, depois de h3. Como as pretas igualam?' }],
  [48, 'De Prado–J. P. Garcia, Espanha 2014', '5', 'rnb1kb1r/pp1p1ppp/1q2pn2/2p5/3P1B2/4PN2/PPP2PPP/RN1QKB1R', 'Na3', 'Mais uma defesa indireta do peão de b2. Nesta posição exata o melhor é levar o cavalo a a3, porque ele tem a opção extra de ir a c4. Muitos jogam 5.Nc3, inferior por causa de 5...a6! (=). Se 5...a6 6.Nc4 (±), e se 5...cxd4 6.Nb5 Na6 7.exd4 (±).'],
  [49, 'De Prado–Patiño, Espanha 2011', '6', 'rnb1kb1r/pp3ppp/1q2pn2/2pp4/3P1B2/2N1PN2/PPP2PPP/R2QKB1R', 'Nb5', 'O lance certo, que dá clara vantagem às brancas: por exemplo, 6...Na6 7.a4 c4 8.c3 Be7 9.b3 (±). Na partida as brancas jogaram o inferior 6.a3. A ideia de a3 é temática em muitas linhas do Londres, porque defende b2 indiretamente: se 6...Qxb2, 7.Na4 prende a dama. É a partida 31 do livro.'],
  [50, 'De Prado–Patiño, Espanha 2011', '8', 'r1b1k2r/pp2bppp/nq2pn2/1Npp4/3P1B2/P3PN2/1PP2PPP/R2QKB1R', 'dxc5 Bxc5 b4 Be7 c4 Qd8 c5', 'As peças brancas são mais ativas, d6 é fraca e o peão de c5 é muito forte, enquanto o cavalo de a6, o bispo de c8 e a torre de a8 têm pouco futuro (±). As brancas podem pôr o bispo em d3 e atacar o rei; o único contrajogo das pretas é …f6 e …e5. Era melhor 10...dxc4, ainda com vantagem branca. 8...Qxc5 9.b4 Qb6 10.c4 é parecido. É a partida 31 do livro.'],
  [51, 'Prié–Tripoteau, Pau 2012', '19', 'rnbbk2r/1p3p2/p2p1Pp1/2qPp1P1/P1p1P1pP/2N3N1/2PB4/1R1QK2R', 'Ke2 Ba5 h5 gxh5 Nxh5', 'Um grande lance de Prié (±). O rei vai ao centro, mas a posição está bastante fechada e não há risco: as brancas querem ligar a torre e a dama e jogar h5. A vantagem já é clara, talvez decisiva; os programas não concordam no começo, mas, quanto mais analisam, mais clara ela fica. Era melhor 19...Kd7, ainda com clara vantagem branca depois de 20.h5!. É a partida 33 do livro.'],
  [52, 'Georgiev–Vallejo Pons, Elgoibar 1998', '8', 'rnbq1rk1/pp2b1pp/2p1pn2/3p1p2/3P1B2/2NBPN2/PPP2PPP/R2Q1RK1', 'Ne2 Ne4 c4 Bd7 Qb3', 'As brancas reciclam o cavalo, que defende f4 e abre caminho para o avanço c4 (⩲). Se 8...Nbd7 9.c4 dxc4 10.Bxc4 Nb6 11.Bb3 (⩲). É a partida 36 do livro.'],
  [53, 'De Prado–Rodriguez Guillen, A Coruña 2013', '6', 'r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PP1N1PPP/R2QKBNR', 'Qb3', 'Se 6...Qxb3 7.axb3 cxd4 8.exd4 (⩲). A principal alternativa é 6...Bf5 7.dxc5 Qxb3 8.axb3 e5 9.Bg3 Bxc5 10.Ngf3! (⩲). Na partida as pretas jogaram 6...c4, e ela continua no exercício seguinte.'],
  [54, 'De Prado–Rodriguez Guillen, A Coruña 2013', '7', 'r1b1kb1r/pp2pppp/1qn2n2/3p4/2pP1B2/1QP1P3/PP1N1PPP/R3KBNR', 'Qc2', 'O final depois da troca de damas é bom para as pretas: por exemplo, 7.Qxb6 axb6 8.a3 b5 9.Rc1 Bf5 10.h3 e6 11.Ngf3 h6 (=). Na partida seguiu-se 7...Bg4, e ela continua no exercício seguinte.'],
  [55, 'De Prado–Rodriguez Guillen, A Coruña 2013', '8', 'r3kb1r/pp2pppp/1qn2n2/3p4/2pP1Bb1/2P1P3/PPQN1PPP/R3KBNR', 'b3', 'A ruptura temática em b3 (⩲). Depois de …c4 das pretas, este costuma ser o melhor plano das brancas, e nesta posição é o melhor lance. É a partida 45 do livro.'],
  [56, 'De Prado–Garcia Castro, Padrón 2012', '12', 'r2q1rk1/1bpnnpbp/pp4p1/4p3/P1B5/2N1PN1P/1PP2PPB/R2Q1RK1', 'e4', 'Lance típico (⩲): bloqueia a diagonal do bispo de b7, controla d5 e dificulta o avanço …f5. A posição passa a parecer uma abertura de peão do rei. Na partida 12...c6? já foi um erro claro, porque deixa o bispo de b7 passivo e enfraquece d6; era melhor 12...Nc6 13.Nd5. É a partida 61 do livro.'],
  [57, 'Blatny–Seifried, Triberg 1991', '10', 'r1b1r1k1/ppq2ppp/2nbpn2/2ppN3/3P4/2PBP1B1/PP1N1PPP/R2QK2R', 'f4 Nd7 Bxh7+ Kf8 Bc2', 'Lance típico, que apoia o cavalo de e5 e monta o esquema agressivo do Ataque Stonewall, aqui numa versão melhor, porque o bispo da dama já está fora da cadeia de peões. 10...Nd7? perde um peão; eram melhores 10...b6 e 10...g6. Se 11...Kxh7 12.Qh5+ Kg8 13.Qxf7+ Kh7 14.Qxe8.'],
  [58, 'Winants–Korneev, Varsóvia 2005', '10', 'r3kb1r/1p1npppp/pq3nb1/2pP4/4pBP1/2N4P/PPP1QP2/2KR1BNR', 'f3 e5 dxe6 fxe6 fxe4', 'As brancas abrem linhas, porque estão adiantadas no desenvolvimento e têm muita compensação pelo peão; na verdade, têm vantagem (⩲). Se 10...exf3 11.Nxf3 (±), as pretas sofrem com a falta de desenvolvimento na ala do rei. É a partida 43 do livro.'],
  [59, 'Rusev–Mitkov, Sunny Beach 2010', '7', 'rn2kb1r/pp3ppp/1qp1pn2/3p1b2/2PP1B2/1QN1P3/PP3PPP/R3KBNR', 'c5 Qxb3 axb3 Nbd7 b4', 'O final é favorável às brancas (⩲). A ideia é parecida com a que as pretas costumam usar com …c4: as brancas têm a coluna a semiaberta e o plano de b5 e Nf3-d2-b3-a5.'],
  [60, 'Short–Kasparov, Skelleftea 1989', '5', 'rnb1kb1r/pp2pppp/1qpp1n2/8/3P1B2/5N1P/PPP1PPP1/RN1QKB1R', 'Nbd2 Qxb2 e4 Qc3 Bd3', 'De novo a defesa indireta do peão de b2. A linha segue 7...Nbd7 8.O-O e5 9.Bh2 exd4 10.Nc4, e as brancas ficam melhor. Se 6...Qb6 7.Rb1 Qc7 8.Bc4 (⩲), parecido com o Gambito Vaganian, com muita compensação pelo peão. Na partida Short jogou 5.b3!?. É a partida 63 do livro.'],
]

/** Roques possíveis: rei e torre ainda nas casas iniciais. */
function roques(posicao) {
  const casa = (f, c) => [...posicao.split('/')[f].replace(/\d/g, (d) => '.'.repeat(+d))][c]
  const r = (casa(7, 4) === 'K' ? (casa(7, 7) === 'R' ? 'K' : '') + (casa(7, 0) === 'R' ? 'Q' : '') : '') +
    (casa(0, 4) === 'k' ? (casa(0, 7) === 'r' ? 'k' : '') + (casa(0, 0) === 'r' ? 'q' : '') : '')
  return r || '-'
}
const POSICAO_31 = 'rn1qnrk1/1p1bb1p1/p3pp1p/2Pp4/PP1N1B2/3BPN2/2Q2PPP/2R2RK1'

function problema([numero, partida, lance, pos, linha, explicacao, extra = {}], i) {
  const pretas = lance.endsWith('...')
  const posicao = pos.startsWith('P31') ? POSICAO_31 : pos
  const fen = `${posicao} ${pretas ? 'b' : 'w'} ${roques(posicao)} - 0 ${parseInt(lance)}`
  const jogo = new Chess(fen)
  const sans = linha.split(' ').map((san) => {
    try {
      return jogo.move(san).san
    } catch {
      throw new Error(`Exercício ${numero}: lance ilegal ${san} em ${jogo.fen()}`)
    }
  })
  if (sans.length % 2 === 0) throw new Error(`Exercício ${numero}: a linha deve terminar num lance de quem resolve.`)
  const tambem = (extra.tambem ?? []).map((san) => new Chess(fen).move(san).san)
  return {
    n: i + 1,
    rotulo: String(numero),
    fen,
    linha: sans,
    solucoes: [sans[0], ...tambem],
    partida,
    tarefa: extra.tarefa ?? (numero <= 30 ? 'As brancas jogam: ache a combinação.' : 'As brancas jogam: qual é o melhor lance ou plano?'),
    explicacao,
  }
}

const CONJUNTOS = [
  ['livro-londres-taticas', 'Tática', EXERCICIOS.slice(0, 30), 'parte 1'],
  ['livro-londres-estrategia', 'Estratégia', EXERCICIOS.slice(30), 'parte 2'],
]
for (const [id, nome, lista, parte] of CONJUNTOS) {
  const problemas = lista.map(problema)
  writeFileSync(
    `data/taticas/${id}.json`,
    JSON.stringify({
      id,
      tipo: 'tatica',
      tema: 'livro-londres',
      nome,
      fonte: `Romero e De Prado, "The Agile London System" (New In Chess, 2016), exercícios do capítulo 11, ${parte}, com as soluções do capítulo 12.`,
      livro: 'Livro do Londres, The Agile London System (Romero e De Prado)',
      lances: 0,
      problemas,
    }),
  )
  console.log(`${id}: ${problemas.length} exercícios`)
}
