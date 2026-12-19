// ---------------------------------------------------------------------
// MOTOR DAS FESTAS — festas sazonais ligadas à data real de Portugal.
//
// Para acrescentar uma festa nova no futuro: acrescenta uma entrada a
// FESTAS_CONFIG (datas, imagens, tarefas, prémios) e os textos a
// FESTAS_STRINGS. Cada tarefa tem { id, onde, regra, btn, premio }:
//   id     o nome da tarefa (a chave do "uma vez por dia" e do objetivo do dia)
//   onde   'festa' = o botão aparece no ecrã da festa
//   regra  uma das regras de FESTAS_REGRAS (ver abaixo)
//   btn    a chave do texto do botão em FESTAS_STRINGS
//   premio os valores da tarefa (cada regra lê os seus)
// O resto do motor (deteção pela data, faixa na Quinta, tarefas "uma vez
// por dia", dia grande a dobrar os prémios, objetivo do dia) lê só isto.
//
// Datas: uma festa tem datas FIXAS (inicio, fim, diaGrande como { mes, dia },
// mês 0 = janeiro) OU uma data MÓVEL, no lugar das três. Só nas datas fixas, uma festa com VÁRIOS dias grandes
// (os Santos Populares) traz, no lugar de diaGrande, o campo opcional diasGrandes: uma lista de { mes, dia }
// (o primeiro serve de diaGrande à janela). As outras festas não o têm e ficam exatamente como eram.
// Data móvel:
//   movel: { base: 'pascoa', inicioDias, fimDias, diaGrandeDias }
// são deslocamentos em dias contados a partir do Domingo de Páscoa do ano
// (negativos = antes). O motor resolve-os para o ano do dia que recebe
// (festaJanela). Janelas que atravessem o fim do ano não são suportadas.
//
// Para testar: acrescenta ?festa=saomartinho (ou ?festa=natal) ao endereço
// para simular estar dentro da festa, e ?festa=saomartinho&dia=11 (ou
// ?festa=natal&dia=25, ou ?festa=reis&dia=6; nos Santos Populares ?festa=santos&dia=13, 24 ou 29; na Feira de Sant'Iago ?festa=santiago&dia=25; na Festa das Vindimas de Palmela ?festa=vindimas&dia=5) para simular o dia grande. Funciona junto com
// ?estacao= e ?tempo=. Numa festa com modoTesteSemGravar (o Natal, os Reis, os Santos Populares, a Feira de Sant'Iago e as Vindimas de Palmela), o modo de
// teste mostra tudo mas não grava nem muda nada (ver festaModoTesteSemGravar).
// ---------------------------------------------------------------------

const FESTAS_CONFIG = [
  {
    id: 'saomartinho',
    // Datas sempre pelo calendário de Portugal (mês 0 = janeiro).
    inicio: { mes: 10, dia: 8 },      // 8 de novembro
    fim: { mes: 10, dia: 14 },        // 14 de novembro
    diaGrande: { mes: 10, dia: 11 },  // 11 de novembro
    // Entrada da Enciclopédia que abre ao entrar na festa (sem este campo, nenhuma).
    entradaEnciclopedia: 'lendaSaoMartinho',
    imagens: {
      diaGrande: 'assets/ecras/sao_martinho_dia11.jpg',
      faixa: 'assets/ecras/sao_martinho_festa.jpg',
      castanhasRoubo: 'assets/ecras/sao_martinho_roubo.jpg',
      castanhasVitoria: 'assets/ecras/sao_martinho_castanhas.jpg',
      castanhasFuga: 'assets/ecras/sao_martinho_fuga.jpg',
      jeropiga: 'assets/ecras/sao_martinho_jeropiga.jpg',
      prova: 'assets/ecras/sao_martinho_prova.jpg',
      verao: 'assets/ecras/sao_martinho_verao.jpg'
    },
    // Todos os valores dos prémios ficam aqui, fáceis de mudar. Estão
    // equilibrados com os valores que já existem no Proteger (uvas e
    // gotas 6-12, reputação 2-5) e na Adega (fortificar/engarrafar
    // dão dezenas de Reputação).
    tarefas: [
      // Verão de São Martinho (sol real durante a festa): bónus nas castanhas.
      { id: 'castanhas', onde: 'festa', regra: 'cena_sorteada', btn: 'btnCastanhas',
        premio: { uvasMin: 6, uvasMax: 12, gotasMin: 6, gotasMax: 12, repMin: 3, repMax: 6, bonusVerao: 1.5 } },
      { id: 'jeropiga', onde: 'festa', regra: 'jeropiga', btn: 'btnJeropiga',
        premio: { custoGotas: 50, custoAguardente: 1, reputacao: 25 } },
      { id: 'prova', onde: 'festa', regra: 'prova', btn: 'btnProva',
        premio: { reputacao: 8 } }
    ],
    recompensas: {
      // No dia grande, os prémios em pontos contam a dobrar.
      multiplicadorDiaGrande: 2
    }
  },
  {
    id: 'natal',
    inicio: { mes: 11, dia: 20 },     // 20 de dezembro
    fim: { mes: 11, dia: 26 },        // 26 de dezembro
    diaGrande: { mes: 11, dia: 25 },  // 25 de dezembro
    // Entrada da Enciclopédia que abre ao entrar na festa.
    entradaEnciclopedia: 'consoada',
    // Cada tarefa procura a sua imagem própria; enquanto ela não existir (ou não carregar), fica a de
    // reserva, a mesma de sempre (ver festaFundoTarefa). Sem "reserva", a imagem da tarefa é usada tal e qual.
    imagens: {
      diaGrande: 'assets/ecras/natal_dia25.jpg',
      faixa: 'assets/ecras/natal_festa.jpg',
      reserva: 'assets/ecras/natal_festa.jpg',
      consoada: 'assets/ecras/natal_consoada.jpg',
      doces: 'assets/ecras/natal_doces.jpg',
      boloRei: 'assets/ecras/natal_bolorei.jpg'
    },
    // Com ?festa= (ou outro parâmetro de teste) no endereço, as tarefas do Natal mostram o resultado mas
    // não mudam nem gravam nada (ver festaModoTesteSemGravar).
    modoTesteSemGravar: true,
    // O Natal só dá Reputação (que sobe o nível e nunca se gasta) e só gasta Gotas, nunca Uvas.
    // Valores da mesma ordem das tarefas do São Martinho: a prova (8, sem custo) e as castanhas
    // (3 a 6) para a consoada e o bolo-rei; a jeropiga (25 por 50 Gotas, Aguardente e garrafa)
    // para os doces (12 por 30 Gotas, sem Aguardente nem garrafa).
    // cenasSemRepetir (opcional, numa cena_do_dia): a cena vem da ordem do dia (festaCenaIndice), por isso
    // nunca se repete em dois dias seguidos; com 7 cenas, os 7 dias do Natal têm 7 cenas diferentes.
    tarefas: [
      { id: 'consoada', onde: 'festa', regra: 'cena_do_dia', btn: 'btnConsoada', cenasSemRepetir: true,
        premio: { reputacao: 5 } },
      { id: 'doces', onde: 'festa', regra: 'gastar_gotas', btn: 'btnDoces',
        premio: { custoGotas: 30, reputacao: 12 } },
      // entradaEnciclopedia (opcional, numa tarefa): abre ao responder à cena, ganhe ou perca (como o Magusto).
      { id: 'boloRei', onde: 'festa', regra: 'cena_do_dia', btn: 'btnBoloRei', entradaEnciclopedia: 'boloRei', cenasSemRepetir: true,
        premio: { reputacao: 6 } }
    ],
    recompensas: {
      multiplicadorDiaGrande: 2
    }
  },
  {
    id: 'carnaval',
    // Entrada da Enciclopédia que abre ao entrar na festa.
    entradaEnciclopedia: 'entrudo',
    // Data móvel: de sábado a terça-feira de Carnaval (Páscoa menos 50 a menos 47 dias; o dia grande é a terça).
    movel: { base: 'pascoa', inicioDias: -50, fimDias: -47, diaGrandeDias: -47 },
    imagens: {
      diaGrande: 'assets/ecras/carnaval_dia_grande.jpg',
      faixa: 'assets/ecras/carnaval_festa.jpg',
      corso: 'assets/ecras/carnaval_corso.jpg',
      fantasias: 'assets/ecras/carnaval_fantasias.jpg',
      quemEstaMascarado: 'assets/ecras/carnaval_mascarado.jpg'
    },
    // Como o Natal: só dá Reputação (que sobe o nível e nunca se gasta) e só gasta Gotas, nunca Uvas.
    // Os mesmos valores do Natal: corso = consoada, fantasias = doces, quem está mascarado = bolo-rei.
    tarefas: [
      { id: 'corso', onde: 'festa', regra: 'oferta', btn: 'btnCorso',
        premio: { reputacao: 5 } },
      { id: 'fantasias', onde: 'festa', regra: 'gastar_gotas', btn: 'btnFantasias',
        premio: { custoGotas: 30, reputacao: 12 } },
      // entradaEnciclopedia (opcional, numa tarefa): abre ao responder à cena, ganhe ou perca (como o bolo-rei do Natal).
      { id: 'quemEstaMascarado', onde: 'festa', regra: 'cena_do_dia', btn: 'btnQuemEstaMascarado', entradaEnciclopedia: 'caretos',
        premio: { reputacao: 6 } }
    ],
    recompensas: {
      multiplicadorDiaGrande: 2
    }
  },
  {
    id: 'pascoa',
    // Entrada da Enciclopédia que abre ao entrar na festa.
    entradaEnciclopedia: 'folar',
    // Data móvel: da Sexta-feira Santa ao Domingo de Páscoa (Páscoa menos 2 a 0 dias; o dia grande é o domingo).
    movel: { base: 'pascoa', inicioDias: -2, fimDias: 0, diaGrandeDias: 0 },
    imagens: {
      diaGrande: 'assets/ecras/pascoa_dia_grande.jpg',
      faixa: 'assets/ecras/pascoa_festa.jpg',
      folar: 'assets/ecras/pascoa_folar.jpg',
      amendoas: 'assets/ecras/pascoa_amendoas.jpg',
      ovos: 'assets/ecras/pascoa_ovos.jpg'
    },
    // Como o Natal e o Carnaval: só dá Reputação (que sobe o nível e nunca se gasta) e só gasta Gotas, nunca Uvas.
    // Os mesmos valores: folar = corso = consoada, amêndoas = fantasias = doces, os ovos = quem está mascarado = bolo-rei.
    tarefas: [
      { id: 'folar', onde: 'festa', regra: 'oferta', btn: 'btnFolar',
        premio: { reputacao: 5 } },
      { id: 'amendoas', onde: 'festa', regra: 'gastar_gotas', btn: 'btnAmendoas',
        premio: { custoGotas: 30, reputacao: 12 } },
      // entradaEnciclopedia (opcional, numa tarefa): abre ao responder à cena, ganhe ou perca.
      { id: 'ovos', onde: 'festa', regra: 'cena_do_dia', btn: 'btnOvos', entradaEnciclopedia: 'ovosAmendoas',
        premio: { reputacao: 6 } }
    ],
    recompensas: {
      multiplicadorDiaGrande: 2
    }
  },
  {
    id: 'reis',
    // Datas sempre pelo calendário de Portugal (mês 0 = janeiro): do Ano Novo ao Dia de Reis, sem atravessar o fim do ano.
    inicio: { mes: 0, dia: 1 },       // 1 de janeiro
    fim: { mes: 0, dia: 6 },          // 6 de janeiro
    diaGrande: { mes: 0, dia: 6 },    // 6 de janeiro, Dia de Reis
    // Entrada da Enciclopédia que abre ao entrar na festa.
    entradaEnciclopedia: 'janeiras',
    // Como no Natal: cada imagem (também a da faixa e a do dia grande, menuComReserva) só aparece depois de se saber
    // que existe; até lá, e se faltar, fica a de reserva (ver festaFundoTarefa).
    menuComReserva: true,
    imagens: {
      diaGrande: 'assets/ecras/reis_dia_grande.jpg',
      faixa: 'assets/ecras/reis_festa.jpg',
      reserva: 'assets/ecras/natal_festa.jpg',
      janeiras: 'assets/ecras/reis_janeiras.jpg',
      fava: 'assets/ecras/reis_fava.jpg',
      boloReis: 'assets/ecras/reis_bolo.jpg'
    },
    // Com ?festa=reis (ou outro parâmetro de teste) no endereço, mostra tudo mas não muda nem grava nada.
    modoTesteSemGravar: true,
    // Os mesmos valores do Natal: só Reputação, só gasta Gotas, nunca Uvas nem aguardente.
    tarefas: [
      { id: 'janeiras', onde: 'festa', regra: 'cena_do_dia', btn: 'btnJaneiras', cenasSemRepetir: true,
        premio: { reputacao: 5 } },
      { id: 'fava', onde: 'festa', regra: 'cena_do_dia', btn: 'btnFava', cenasSemRepetir: true,
        premio: { reputacao: 6 } },
      { id: 'boloReis', onde: 'festa', regra: 'gastar_gotas', btn: 'btnBoloReis',
        premio: { custoGotas: 30, reputacao: 12 } }
    ],
    recompensas: {
      multiplicadorDiaGrande: 2
    }
  },
  {
    id: 'santos',
    // Datas fixas pelo calendário de Portugal (mês 0 = janeiro): de 12 a 29 de junho, sem atravessar o fim do ano.
    inicio: { mes: 5, dia: 12 },      // 12 de junho
    fim: { mes: 5, dia: 29 },         // 29 de junho
    // Três dias grandes (Santo António, São João e São Pedro): só esta festa usa diasGrandes, em vez de diaGrande.
    diasGrandes: [{ mes: 5, dia: 13 }, { mes: 5, dia: 24 }, { mes: 5, dia: 29 }],
    // Entrada da Enciclopédia que abre ao entrar na festa.
    entradaEnciclopedia: 'santosPopulares',
    // Como nos Reis: cada imagem (também a da faixa e a do dia grande, menuComReserva) só aparece depois de se saber
    // que existe; até lá, e se faltar, fica a de reserva (ver festaFundoTarefa). O dia grande usa a mesma imagem nos 3 dias.
    menuComReserva: true,
    imagens: {
      diaGrande: 'assets/ecras/santos_dia_grande.jpg',
      faixa: 'assets/ecras/santos_festa.jpg',
      reserva: 'assets/ecras/natal_festa.jpg',
      manjerico: 'assets/ecras/santos_manjerico.jpg',
      sardinhada: 'assets/ecras/santos_sardinhada.jpg',
      arraial: 'assets/ecras/santos_arraial.jpg'
    },
    // Com ?festa=santos (ou outro parâmetro de teste) no endereço, mostra tudo mas não muda nem grava nada.
    modoTesteSemGravar: true,
    // Os mesmos valores do Natal e dos Reis: só Reputação, só gasta Gotas, nunca Uvas nem aguardente.
    tarefas: [
      { id: 'manjerico', onde: 'festa', regra: 'cena_do_dia', btn: 'btnManjerico', cenasSemRepetir: true,
        premio: { reputacao: 5 } },
      { id: 'sardinhada', onde: 'festa', regra: 'gastar_gotas', btn: 'btnSardinhada',
        premio: { custoGotas: 30, reputacao: 12 } },
      { id: 'arraial', onde: 'festa', regra: 'cena_do_dia', btn: 'btnArraial', cenasSemRepetir: true,
        premio: { reputacao: 6 } }
    ],
    recompensas: {
      multiplicadorDiaGrande: 2
    }
  },
  {
    id: 'santiago',
    // Datas fixas pelo calendário de Portugal (mês 0 = janeiro): de 23 de julho a 2 de agosto. A janela passa de um mês
    // para o seguinte (julho para agosto), o que o motor já trata bem (festaJanela monta cada data com o seu mês); só não
    // suporta janelas que atravessem o fim do ano.
    inicio: { mes: 6, dia: 23 },      // 23 de julho
    fim: { mes: 7, dia: 2 },          // 2 de agosto
    diaGrande: { mes: 6, dia: 25 },   // 25 de julho, dia de São Tiago
    // Entrada da Enciclopédia que abre ao entrar na festa (está em dados/enciclopedia.js).
    entradaEnciclopedia: 'feira_santiago',
    // Como nos Santos: cada imagem (também a da faixa e a do dia grande, menuComReserva) só aparece depois de se saber
    // que existe; até lá, e se faltar, fica a de reserva (ver festaFundoTarefa).
    menuComReserva: true,
    imagens: {
      diaGrande: 'assets/ecras/santiago_dia_grande.jpg',
      faixa: 'assets/ecras/santiago_festa.jpg',
      reserva: 'assets/ecras/santiago_festa.jpg',
      banca: 'assets/ecras/santiago_banca.jpg',
      artesanato: 'assets/ecras/santiago_artesanato.jpg',
      noite: 'assets/ecras/santiago_noite.jpg'
    },
    // Com ?festa=santiago (ou outro parâmetro de teste) no endereço, mostra tudo mas não muda nem grava nada.
    modoTesteSemGravar: true,
    // Os mesmos valores dos Santos, do Natal e dos Reis: só Reputação, só gasta Gotas, nunca Uvas nem aguardente.
    tarefas: [
      { id: 'banca', onde: 'festa', regra: 'cena_do_dia', btn: 'btnBanca', cenasSemRepetir: true,
        premio: { reputacao: 5 } },
      { id: 'artesanato', onde: 'festa', regra: 'gastar_gotas', btn: 'btnArtesanato',
        premio: { custoGotas: 30, reputacao: 12 } },
      { id: 'noite', onde: 'festa', regra: 'cena_do_dia', btn: 'btnNoite', cenasSemRepetir: true,
        premio: { reputacao: 6 } }
    ],
    recompensas: {
      multiplicadorDiaGrande: 2
    }
  },
  {
    id: 'vindimas',
    // Janela FIXA do jogo pelo calendário de Portugal (mês 0 = janeiro): de 5 a 11 de setembro, dia grande a 5. As datas oficiais
    // da festa mudam todos os anos; o jogo usa sempre esta janela e os textos dizem só «início de setembro» (sem dias).
    inicio: { mes: 8, dia: 5 },       // 5 de setembro
    fim: { mes: 8, dia: 11 },         // 11 de setembro
    diaGrande: { mes: 8, dia: 5 },    // 5 de setembro
    // Entrada da Enciclopédia que abre ao entrar na festa (está em dados/enciclopedia.js; nível mínimo 13).
    entradaEnciclopedia: 'festa_vindimas_palmela',
    // Como na Feira de Sant'Iago: cada imagem (também a da faixa e a do dia grande, menuComReserva) só aparece depois de se saber
    // que existe; até lá, e se faltar, fica a de reserva (ver festaFundoTarefa). A festa não tem nível mínimo, como as outras.
    menuComReserva: true,
    imagens: {
      diaGrande: 'assets/ecras/vindimas_palmela_festa.jpg',
      faixa: 'assets/ecras/vindimas_palmela_festa.jpg',
      reserva: 'assets/ecras/vindimas_palmela_festa.jpg',
      cortejo: 'assets/ecras/vindimas_palmela_cortejo.jpg',
      mosto: 'assets/ecras/vindimas_palmela_mosto.jpg',
      arraial: 'assets/ecras/vindimas_palmela_arraial.jpg'
    },
    // Com ?festa=vindimas (ou outro parâmetro de teste) no endereço, mostra tudo mas não muda nem grava nada.
    modoTesteSemGravar: true,
    // Os mesmos valores da Feira de Sant'Iago: só Reputação, só gasta Gotas, nunca Uvas nem aguardente.
    tarefas: [
      { id: 'cortejo', onde: 'festa', regra: 'cena_do_dia', btn: 'btnCortejo', cenasSemRepetir: true,
        premio: { reputacao: 5 } },
      { id: 'mosto', onde: 'festa', regra: 'gastar_gotas', btn: 'btnMosto',
        premio: { custoGotas: 30, reputacao: 12 } },
      { id: 'arraial', onde: 'festa', regra: 'cena_do_dia', btn: 'btnArraial', cenasSemRepetir: true,
        premio: { reputacao: 6 } }
    ],
    recompensas: {
      multiplicadorDiaGrande: 2
    }
  }
];

// -----------------------------------------------------------------
// DATAS: REGRAS PURAS (sem relógio nem estado: o dia vem sempre por
// argumento, "AAAA-MM-DD" no calendário de Lisboa). Reaproveitam
// diaLisboaPartes de js/tempo.js; as contas de dias usam Date.UTC, por
// isso a mudança de hora e o fuso do aparelho não as afetam.
// -----------------------------------------------------------------

// Formata ano, mês (1 a 12) e dia como "AAAA-MM-DD"; null se o ano não tiver 4 algarismos.
function festaFormatarDia(ano, mes, dia) {
  if (!Number.isInteger(ano) || ano < 1000 || ano > 9999) return null;
  return ano + '-' + String(mes).padStart(2, '0') + '-' + String(dia).padStart(2, '0');
}

// Domingo de Páscoa do ano (calendário gregoriano), "AAAA-MM-DD". Algoritmo de Meeus/Jones/Butcher.
// Só para anos inteiros de 1583 a 9999 (o calendário gregoriano só existe desde 1582); senão null.
function pascoaDoAno(ano) {
  if (!Number.isInteger(ano) || ano < 1583 || ano > 9999) return null;
  const a = ano % 19;
  const b = Math.floor(ano / 100);
  const c = ano % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  const dia = ((h + l - 7 * m + 114) % 31) + 1;
  return festaFormatarDia(ano, mes, dia);
}

// Soma n dias (inteiro, positivo ou negativo) a um dia "AAAA-MM-DD"; null se o dia ou n forem inválidos.
function diaSomarDias(dia, n) {
  const p = diaLisboaPartes(dia);
  if (p === null || !Number.isInteger(n)) return null;
  const r = new Date(Date.UTC(p.ano, p.mes, p.dia) + n * 86400000);
  return festaFormatarDia(r.getUTCFullYear(), r.getUTCMonth() + 1, r.getUTCDate());
}

// A janela da festa no ano "ano": { inicio, fim, diaGrande } em "AAAA-MM-DD", ou null se a festa não
// se consegue resolver (data inválida, base desconhecida). Datas fixas: mês e dia da configuração.
// Data móvel: deslocamentos em dias a partir da Páscoa desse ano.
function festaJanela(festa, ano) {
  if (!festa || !Number.isInteger(ano)) return null;
  let j;
  if (festa.movel) {
    const m = festa.movel;
    if (m.base !== 'pascoa') return null;
    const pascoa = pascoaDoAno(ano);
    if (pascoa === null) return null;
    j = { inicio: diaSomarDias(pascoa, m.inicioDias), fim: diaSomarDias(pascoa, m.fimDias), diaGrande: diaSomarDias(pascoa, m.diaGrandeDias) };
  } else {
    const fixo = function (o) { return o ? festaFormatarDia(ano, o.mes + 1, o.dia) : null; };
    j = { inicio: fixo(festa.inicio), fim: fixo(festa.fim), diaGrande: fixo(festa.diaGrande) };
    // diasGrandes (opcional, vários dias grandes): todos têm de existir; senão a festa não abre.
    if (Array.isArray(festa.diasGrandes)) {
      const lista = festa.diasGrandes.map(fixo);
      if (lista.length === 0 || lista.some(function (d) { return diaLisboaPartes(d) === null; })) return null;
      j.diasGrandes = lista;
      j.diaGrande = lista[0];
    }
    // Datas que não existem (ex.: 30 de fevereiro) não abrem a festa.
    ['inicio', 'fim', 'diaGrande'].forEach(function (k) { if (diaLisboaPartes(j[k]) === null) j[k] = null; });
  }
  return j.inicio === null || j.fim === null || j.diaGrande === null ? null : j;
}

// A festa está aberta neste dia? (de inicio a fim, inclusive; as datas "AAAA-MM-DD" ordenam como texto)
function festaAbertaNoDia(festa, dia) {
  const p = diaLisboaPartes(dia);
  if (p === null) return false;
  const j = festaJanela(festa, p.ano);
  return j !== null && dia >= j.inicio && dia <= j.fim;
}

// Os dias grandes de uma janela: a lista diasGrandes (se a festa a tem) ou só o diaGrande.
function festaDiasGrandesDaJanela(j) {
  return j === null ? [] : Array.isArray(j.diasGrandes) ? j.diasGrandes : [j.diaGrande];
}

// É o dia grande da festa neste dia?
function festaDiaGrandeNoDia(festa, dia) {
  const p = diaLisboaPartes(dia);
  if (p === null) return false;
  const j = festaJanela(festa, p.ano);
  return j !== null && festaDiasGrandesDaJanela(j).indexOf(dia) !== -1;
}

// -----------------------------------------------------------------
// DETEÇÃO DA FESTA PELA DATA REAL (com atalhos de teste)
// -----------------------------------------------------------------

// O dia de hoje: sempre o de Lisboa, não o do telemóvel.
function festaDiaDeHoje() {
  return diaLisboaDeHoje();
}

// A festa aberta neste dia (por omissão, hoje em Lisboa), ou null. O dia vem por argumento para se poder testar.
function festaAtivaPelaDataReal(dia) {
  const d = dia === undefined ? festaDiaDeHoje() : dia;
  return FESTAS_CONFIG.find(function (f) { return festaAbertaNoDia(f, d); }) || null;
}

// ?festa=saomartinho — simula estar dentro da festa (só para testar).
function festaForcadaNoEndereco() {
  const id = new URLSearchParams(location.search).get('festa');
  return FESTAS_CONFIG.find(function (f) { return f.id === id; }) || null;
}

// ?dia=11 — só faz sentido junto com ?festa=, para simular o dia grande.
function diaForcadoNoEndereco() {
  const valor = new URLSearchParams(location.search).get('dia');
  if (valor === null) return null;
  const n = Number(valor);
  return Number.isFinite(n) ? n : null;
}

function festaAtual(dia) {
  return festaForcadaNoEndereco() || festaAtivaPelaDataReal(dia);
}

// É o dia grande? Por omissão, hoje em Lisboa. Com ?festa=...&dia=N no endereço (só para testar), N é comparado
// com o número do dia grande da festa (no ano de hoje).
function estaNoDiaGrandeFesta(festa, dia) {
  if (!festa) return false;
  const hoje = dia === undefined ? festaDiaDeHoje() : dia;
  if (festaForcadaNoEndereco()) {
    const diaForcado = diaForcadoNoEndereco();
    const p = diaLisboaPartes(hoje);
    const j = p === null ? null : festaJanela(festa, p.ano);
    return diaForcado !== null && festaDiasGrandesDaJanela(j).some(function (d) {
      const grande = diaLisboaPartes(d);
      return grande !== null && diaForcado === grande.dia;
    });
  }
  return festaDiaGrandeNoDia(festa, hoje);
}

// O aviso «Hoje é...» do dia grande. Uma festa com texto por dia (diaGrandeAvisos, chaveado pelo número do dia:
// os Santos Populares) mostra o do dia certo (o de hoje, ou o do ?dia= em modo de teste); as outras, o diaGrandeAviso de sempre.
function festaAvisoDiaGrande(festa, S, dia) {
  const porDia = S.diaGrandeAvisos;
  if (!porDia || typeof porDia !== 'object') return S.diaGrandeAviso;
  let numero = null;
  if (festaForcadaNoEndereco()) numero = diaForcadoNoEndereco();
  else { const p = diaLisboaPartes(dia === undefined ? festaDiaDeHoje() : dia); numero = p === null ? null : p.dia; }
  return (numero !== null && porDia[numero]) || S.diaGrandeAviso;
}

// -----------------------------------------------------------------
// TAREFAS "UMA VEZ POR DIA" — mesma ideia do state.tempo (js/tempo.js),
// mas genérica para qualquer festa/tarefa, para uma festa nova não
// precisar de mexer em js/state.js.
//
// Relógio: as mesmas regras de js/tempo.js (diaLisboaMudou, com o teto
// DIAS_FUTURO_MAXIMO). Com a data do aparelho atrás (até ao teto), a
// tarefa já feita continua feita; mais do que isso à frente, repõe-se.
// As regras puras recebem o estado e o dia ("AAAA-MM-DD") por argumento.
// -----------------------------------------------------------------

function chaveTarefaFesta(festaId, tarefa) {
  return festaId + '_' + tarefa;
}

// state.festas com a forma certa (uma nuvem ou um save estranho podem trazer null
// ou outro tipo): repara só em memória e devolve tarefasDia.
function festasTarefasDia(estado) {
  if (!estado.festas || typeof estado.festas !== 'object' || Array.isArray(estado.festas)) estado.festas = { tarefasDia: {} };
  if (!estado.festas.tarefasDia || typeof estado.festas.tarefasDia !== 'object' || Array.isArray(estado.festas.tarefasDia)) estado.festas.tarefasDia = {};
  return estado.festas.tarefasDia;
}

// A tarefa já foi feita "hoje"? Sem um "hoje" válido, conta como feita (nada se ganha e nada se perde).
function festaJaFez(estado, festaId, tarefa, hoje) {
  if (diaLisboaPartes(hoje) === null) return true;
  const guardado = festasTarefasDia(estado)[chaveTarefaFesta(festaId, tarefa)];
  return !diaLisboaMudou(hoje, guardado);
}

function festaRegistarFez(estado, festaId, tarefa, hoje) {
  if (diaLisboaPartes(hoje) === null) return;
  festasTarefasDia(estado)[chaveTarefaFesta(festaId, tarefa)] = hoje;
}

function festaJaFezTarefaHoje(festaId, tarefa) {
  return festaJaFez(state, festaId, tarefa, diaLisboaDeHoje());
}

function festaRegistarTarefaHoje(festaId, tarefa) {
  festaRegistarFez(state, festaId, tarefa, diaLisboaDeHoje());
}

// As tarefas da festa que se fazem no ecrã da festa (lista da configuração).
function festaTarefas(festa) {
  if (!festa || !Array.isArray(festa.tarefas)) return [];
  return festa.tarefas.filter(function (x) { return x && x.onde === 'festa'; });
}

function festaTarefa(festa, id) {
  return festaTarefas(festa).filter(function (x) { return x.id === id; })[0] || null;
}

// Ainda há alguma tarefa desta festa por fazer hoje? (o objetivo do dia, js/objetivos.js)
function festaTemTarefaPorFazerHoje(festa) {
  return festaTarefas(festa).some(function (x) { return !festaJaFezTarefaHoje(festa.id, x.id); });
}

// -----------------------------------------------------------------
// REGRAS PURAS DAS TAREFAS DE REPUTAÇÃO (Natal): sem relógio nem sorteio,
// o dia e o estado vêm por argumento; nada grava (quem chama grava).
//   oferta        sem custo: dá a Reputação
//   gastar_gotas  gasta custoGotas Gotas (nunca Uvas) e dá a Reputação; sem Gotas não gasta nem marca o dia
//   cena_do_dia   cena de 3 opções: acertar dá a Reputação, falhar não custa nada (e gasta a tentativa do dia)
// -----------------------------------------------------------------

const FESTAS_REGRAS_PURAS = ['oferta', 'gastar_gotas', 'cena_do_dia'];

// Que cena sai neste dia (0 a n - 1): estável o dia todo, igual em qualquer aparelho, sem sorteio
// (o mesmo molde de lagarAssaltoCena em js/lagar.js, com semente própria).
function festaCenaDoDia(festaId, tarefaId, dia, n) {
  if (typeof dia !== 'string' || !Number.isInteger(n) || n <= 0) return 0;
  const semente = dia + '#' + festaId + '#' + tarefaId;
  let h = 0;
  for (let i = 0; i < semente.length; i++) h = (h * 31 + semente.charCodeAt(i)) >>> 0;
  return h % n;
}

// Que cena sai neste dia, para uma tarefa (0 a n - 1). Com tarefa.cenasSemRepetir, a cena vem do número do
// dia (dias desde 1970-01-01, contados com Date.UTC): dois dias seguidos dão sempre cenas seguidas (nunca
// a mesma, se n >= 2), e n dias seguidos dão as n cenas todas; como um ano não tem um número certo de
// semanas, a ordem muda de ano para ano. Sem o campo, é a festaCenaDoDia de sempre (Carnaval e Páscoa).
function festaCenaIndice(festa, tarefa, dia, n) {
  if (!festa || !tarefa || !Number.isInteger(n) || n <= 0) return 0;
  if (tarefa.cenasSemRepetir !== true) return festaCenaDoDia(festa.id, tarefa.id, dia, n);
  const d = diasEntreDiasLisboa('1970-01-01', dia);
  if (d === null) return 0;
  return ((d % n) + n) % n;
}

// Devolve { ok, motivo, rep, gotasGastas, venceu }; motivo null | 'estado_invalido' | 'dia_invalido' |
// 'tarefa_invalida' | 'ja_hoje' | 'faltam_gotas' | 'resultado_invalido'. Recusar nunca altera nada.
// opcoes: { diaGrande: true/false, venceu: true/false (só na cena_do_dia) }.
function festaResolverTarefa(estado, festa, tarefa, hoje, opcoes) {
  const recusa = function (motivo) { return { ok: false, motivo: motivo, rep: 0, gotasGastas: 0, venceu: false }; };
  if (!estado || typeof estado !== 'object') return recusa('estado_invalido');
  if (diaLisboaPartes(hoje) === null) return recusa('dia_invalido');
  if (!festa || !tarefa || !tarefa.premio || FESTAS_REGRAS_PURAS.indexOf(tarefa.regra) === -1) return recusa('tarefa_invalida');
  if (festaJaFez(estado, festa.id, tarefa.id, hoje)) return recusa('ja_hoje');
  const op = opcoes || {};
  const p = tarefa.premio;
  const mult = op.diaGrande === true ? festa.recompensas.multiplicadorDiaGrande : 1;
  let gotasGastas = 0;
  let venceu = true;

  if (tarefa.regra === 'gastar_gotas') {
    const gotas = typeof estado.gotas === 'number' && Number.isFinite(estado.gotas) ? estado.gotas : 0;
    if (gotas < p.custoGotas) return recusa('faltam_gotas');
    gotasGastas = p.custoGotas;
  } else if (tarefa.regra === 'cena_do_dia') {
    if (op.venceu !== true && op.venceu !== false) return recusa('resultado_invalido');
    venceu = op.venceu;
  }

  const rep = venceu ? p.reputacao * mult : 0;
  estado.gotas = (typeof estado.gotas === 'number' && Number.isFinite(estado.gotas) ? estado.gotas : 0) - gotasGastas;
  estado.reputacao = (typeof estado.reputacao === 'number' && Number.isFinite(estado.reputacao) ? estado.reputacao : 0) + rep;
  festaRegistarFez(estado, festa.id, tarefa.id, hoje);
  return { ok: true, motivo: null, rep: rep, gotasGastas: gotasGastas, venceu: venceu };
}

// -----------------------------------------------------------------
// TEXTOS (PT / EN / ES)
// -----------------------------------------------------------------

const FESTAS_STRINGS = {
  saomartinho: {
    pt: {
      faixa: 'É São Martinho na Quinta!',
      titulo: 'São Martinho na Quinta',
      subtitulo: 'De 8 a 14 de novembro, com o dia grande a 11.',
      diaGrandeAviso: 'Hoje é o dia de São Martinho! Os prémios contam a dobrar.',
      veraoAviso: 'Está verão de São Martinho! ☀️',
      tarefaFeitaHoje: 'já feita hoje',
      btnCastanhas: 'Assar Castanhas',
      btnJeropiga: 'Fazer Jeropiga',
      btnProva: 'Provar o Vinho Novo',
      btnVoltar: 'Voltar',

      castanhasTitulo: 'O Assador de Castanhas',
      castanhasSubtitulo: 'O Chizo ajuda-te a defender o assador',
      castanhasCenas: [
        { situacao: 'O assador está ao rubro e a primeira dúzia já abriu a casca. Do outro lado do muro, o Fygmo finge que vem só aquecer as mãos, mas não tira os olhos do tabuleiro.', opcoes: ['Tapar o assador com a tampa antes que chegue', 'Oferecer-lhe um copo de água-pé e puxar conversa', 'Fingir que não o vês e continuar a descascar'], correta: 0 },
        { situacao: 'O Fygmo II rasteja por baixo do banco, de olho nas castanhas mais douradas, com o ar de quem só procura uma moeda caída.', opcoes: ['Ir buscar lenha, que a fogueira está a baixar', 'Chamar o Chizo com um assobio curto e seco', 'Pousar o tabuleiro no muro, fora do alcance'], correta: 1 },
        { situacao: 'Os dois porcos cochicham à parte: um distrai, o outro rouba. Já ensaiaram, vê-se.', opcoes: ['Virar as costas um instante para buscar castanhas', 'Pôr o Chizo mesmo ao pé do assador, a vigiar', 'Vigiar só o que distrai; o outro que desista'], correta: 1 },
        { situacao: 'O cheiro das castanhas atrai um bando de pardais, e os porcos aproveitam a confusão.', opcoes: ['Espantar só os pardais, que fazem mais barulho', 'Pôr uma rede grande à volta de todo o assador', 'Assobiar alto para acordar o Chizo da soneca'], correta: 2 }
      ],
      castanhasVitoria: 'O Chizo ladra uma vez e o Fygmo e o Fygmo II recuam de mãos a abanar: as castanhas ficam todas no tabuleiro.',
      castanhasDerrota: 'Tarde demais: o Fygmo e o Fygmo II fogem com um cartucho de castanhas ainda a fumegar, a soprar nos dedos. Há castanhas que valem a queimadura.',
      castanhasBonusVerao: ' Com este sol de São Martinho, o assador rendeu ainda mais castanhas!',

      jeropigaTitulo: 'A Jeropiga de São Martinho',
      jeropigaFalta: 'Ainda falta mosto ou aguardente para a jeropiga. Prensa mais Uvas e destila mais no Alambique.',
      jeropigaJaFeitaHoje: 'Já fizeste jeropiga hoje. Volta amanhã para fazer mais.',
      jeropigaSucesso: 'O mosto encontra a aguardente e nasce a jeropiga — doce, forte, cor de mel. Fica pronta uma garrafa de Edição São Martinho.',

      provaTitulo: 'A Prova do Vinho Novo',
      provaJaFeitaHoje: 'Já provaste o vinho hoje. Volta amanhã para provar mais.',
      provaSemVinho: 'Ainda não há vinho a descansar na Cave. Fortifica um lote na Adega para teres o que provar no próximo São Martinho.',
      provaComVinho: 'Quando o YoshiCat chega à Cave, os Fygmos já lá estão, copo na mão, a provar o vinho novo sem pedir licença!'
    },
    en: {
      faixa: "It's St. Martin's Day on the Quinta!",
      titulo: "St. Martin's Day on the Quinta",
      subtitulo: 'From November 8 to 14, with the big day on the 11th.',
      diaGrandeAviso: "Today is St. Martin's Day! Prizes count double.",
      veraoAviso: "It's St. Martin's summer! ☀️",
      tarefaFeitaHoje: 'already done today',
      btnCastanhas: 'Roast Chestnuts',
      btnJeropiga: 'Make Jeropiga',
      btnProva: 'Taste the New Wine',
      btnVoltar: 'Back',

      castanhasTitulo: 'The Chestnut Roaster',
      castanhasSubtitulo: 'Chizo helps you defend the roaster',
      castanhasCenas: [
        { situacao: 'The roaster is red-hot and the first dozen have already split their shells. On the other side of the wall, Fygmo pretends he only came to warm his hands, but his eyes never leave the tray.', opcoes: ['Put the lid on the roaster before he gets close', 'Offer him a glass of água-pé and strike up a chat', 'Pretend you don\'t see him and keep peeling'], correta: 0 },
        { situacao: 'Fygmo II crawls under the bench, eyeing the most golden chestnuts, with the air of someone merely looking for a dropped coin.', opcoes: ['Fetch more firewood, the fire is getting low', 'Call Chizo over with a short, dry whistle', 'Set the tray on the wall, out of his reach'], correta: 1 },
        { situacao: 'The two pigs whisper off to one side: one distracts, the other steals. They\'ve rehearsed it, you can tell.', opcoes: ['Turn your back a moment to fetch more chestnuts', 'Put Chizo right next to the roaster, on watch', 'Watch only the distracter; the other will give up'], correta: 1 },
        { situacao: 'The smell of the chestnuts draws a flock of sparrows, and the pigs take advantage of the confusion.', opcoes: ['Shoo only the sparrows, they make the most noise', 'Put a big net all the way around the roaster', 'Whistle loudly to wake Chizo from his nap'], correta: 2 }
      ],
      castanhasVitoria: 'Chizo barks once and Fygmo and Fygmo II back off empty-handed: every chestnut stays on the tray.',
      castanhasDerrota: 'Too late: Fygmo and Fygmo II flee with a paper cone of chestnuts still steaming, blowing on their fingers. Some chestnuts are worth the burn.',
      castanhasBonusVerao: " With this St. Martin's summer sun, the roaster yielded even more chestnuts!",

      jeropigaTitulo: "St. Martin's Jeropiga",
      jeropigaFalta: "You still need more must or spirit for the jeropiga. Press more Grapes and distil more in the Still.",
      jeropigaJaFeitaHoje: "You've already made jeropiga today. Come back tomorrow to make more.",
      jeropigaSucesso: 'The must meets the spirit and jeropiga is born — sweet, strong, honey-coloured. A St. Martin Edition bottle is ready.',

      provaTitulo: 'Tasting the New Wine',
      provaJaFeitaHoje: "You've already tasted the wine today. Come back tomorrow to taste more.",
      provaSemVinho: 'There is no wine resting in the Cellar yet. Fortify a batch in the Winery to have something to taste next St. Martin\'s Day.',
      provaComVinho: 'When YoshiCat reaches the Cellar, the Fygmos are already there, glass in paw, tasting the new wine without asking!'
    },
    es: {
      faixa: '¡Es San Martín en la Quinta!',
      titulo: 'San Martín en la Quinta',
      subtitulo: 'Del 8 al 14 de noviembre, con el día grande el 11.',
      diaGrandeAviso: '¡Hoy es el día de San Martín! Los premios cuentan el doble.',
      veraoAviso: '¡Está el veranillo de San Martín! ☀️',
      tarefaFeitaHoje: 'ya hecha hoy',
      btnCastanhas: 'Asar Castañas',
      btnJeropiga: 'Hacer Jeropiga',
      btnProva: 'Probar el Vino Nuevo',
      btnVoltar: 'Volver',

      castanhasTitulo: 'El Asador de Castañas',
      castanhasSubtitulo: 'El Chizo te ayuda a defender el asador',
      castanhasCenas: [
        { situacao: 'El asador está al rojo y la primera docena ya ha abierto la cáscara. Al otro lado del muro, el Fygmo finge que solo viene a calentarse las manos, pero no le quita los ojos a la bandeja.', opcoes: ['Tapar el asador con la tapa antes de que llegue', 'Ofrecerle un vaso de aguapié y darle conversación', 'Hacer como que no lo ves y seguir pelando'], correta: 0 },
        { situacao: 'El Fygmo II se arrastra bajo el banco, con la mirada puesta en las castañas más doradas y el aire de quien solo busca una moneda caída.', opcoes: ['Ir a por leña, que el fuego está bajando', 'Llamar al Chizo con un silbido corto y seco', 'Dejar la bandeja en el muro, fuera de su alcance'], correta: 1 },
        { situacao: 'Los dos cerdos cuchichean aparte: uno distrae, el otro roba. Lo han ensayado, se nota.', opcoes: ['Darles la espalda un momento para ir a por castañas', 'Poner al Chizo junto al asador, de vigilancia', 'Vigilar solo al que distrae; el otro desistirá'], correta: 1 },
        { situacao: 'El olor de las castañas atrae a una bandada de gorriones, y los cerdos aprovechan la confusión.', opcoes: ['Espantar solo a los gorriones, que hacen más ruido', 'Poner una red grande alrededor de todo el asador', 'Silbar fuerte para despertar al Chizo dormido'], correta: 2 }
      ],
      castanhasVitoria: 'El Chizo ladra una vez y el Fygmo y el Fygmo II retroceden con las manos vacías: todas las castañas se quedan en la bandeja.',
      castanhasDerrota: 'Demasiado tarde: el Fygmo y el Fygmo II huyen con un cucurucho de castañas aún humeantes, soplándose los dedos. Hay castañas que valen la quemadura.',
      castanhasBonusVerao: ' ¡Con este sol del veranillo de San Martín, el asador rindió todavía más castañas!',

      jeropigaTitulo: 'La Jeropiga de San Martín',
      jeropigaFalta: 'Todavía falta mosto o aguardiente para la jeropiga. Prensa más Uvas y destila más en el Alambique.',
      jeropigaJaFeitaHoje: 'Ya has hecho jeropiga hoy. Vuelve mañana para hacer más.',
      jeropigaSucesso: 'El mosto se encuentra con el aguardiente y nace la jeropiga — dulce, fuerte, color de miel. Queda lista una botella de Edición San Martín.',

      provaTitulo: 'La Prueba del Vino Nuevo',
      provaJaFeitaHoje: 'Ya has probado el vino hoy. Vuelve mañana para probar más.',
      provaSemVinho: 'Todavía no hay vino reposando en la Cava. Fortifica un lote en la Bodega de vinificación para tener algo que probar en el próximo San Martín.',
      provaComVinho: '¡Cuando el YoshiCat llega a la Cava, los Fygmos ya están allí, copa en pata, probando el vino nuevo sin pedir permiso!'
    },
    fr: {
      faixa: 'C’est la Saint-Martin à la Quinta !',
      titulo: 'La Saint-Martin à la Quinta',
      subtitulo: 'Du 8 au 14 novembre, avec le grand jour le 11.',
      diaGrandeAviso: 'Aujourd’hui, c’est la Saint-Martin ! Les récompenses comptent double.',
      veraoAviso: 'C’est l’été de la Saint-Martin ! ☀️',
      tarefaFeitaHoje: 'déjà faite aujourd’hui',
      btnCastanhas: 'Griller des Châtaignes',
      btnJeropiga: 'Faire la Jeropiga',
      btnProva: 'Goûter le Vin Nouveau',
      btnVoltar: 'Retour',

      castanhasTitulo: 'Le Gril à Châtaignes',
      castanhasSubtitulo: 'Chizo t’aide à défendre le gril',
      castanhasCenas: [
        { situacao: 'Le gril est rouge de braise et la première douzaine a déjà ouvert sa coque. De l’autre côté du mur, Fygmo fait semblant de venir juste se réchauffer les mains, mais il ne quitte pas le plateau des yeux.', opcoes: ['Couvrir le gril avec le couvercle avant qu’il n’arrive', 'Lui offrir un verre d’eau-pé et engager la conversation', 'Faire semblant de ne pas le voir et continuer à éplucher'], correta: 0 },
        { situacao: 'Fygmo II rampe sous le banc, l’œil sur les châtaignes les plus dorées, l’air de chercher juste une pièce tombée.', opcoes: ['Aller chercher du bois, le feu baisse', 'Appeler Chizo d’un sifflement court et sec', 'Poser le plateau sur le mur, hors de portée'], correta: 1 },
        { situacao: 'Les deux cochons chuchotent à l’écart : l’un distrait, l’autre chipe. Ils ont répété, ça se voit.', opcoes: ['Tourner le dos un instant pour aller chercher des châtaignes', 'Placer Chizo juste à côté du gril, en sentinelle', 'Surveiller seulement celui qui distrait ; l’autre abandonnera'], correta: 1 },
        { situacao: 'L’odeur des châtaignes attire une bande de moineaux, et les cochons profitent de la pagaille.', opcoes: ['Chasser seulement les moineaux, qui font plus de bruit', 'Mettre un grand filet autour de tout le gril', 'Siffler fort pour réveiller Chizo de sa sieste'], correta: 2 }
      ],
      castanhasVitoria: 'Chizo aboie une fois et Fygmo et Fygmo II battent en retraite, bredouilles : les châtaignes restent toutes sur le plateau.',
      castanhasDerrota: 'Trop tard : Fygmo et Fygmo II s’enfuient avec un cornet de châtaignes encore fumantes, en soufflant sur leurs doigts. Certaines châtaignes valent la brûlure.',
      castanhasBonusVerao: ' Avec ce soleil de la Saint-Martin, le gril a rendu encore plus de châtaignes !',

      jeropigaTitulo: 'La Jeropiga de la Saint-Martin',
      jeropigaFalta: 'Il manque encore du moût ou de l’eau-de-vie pour la jeropiga. Presse plus de Raisins et distille davantage à l’Alambic.',
      jeropigaJaFeitaHoje: 'Tu as déjà fait de la jeropiga aujourd’hui. Reviens demain pour en faire plus.',
      jeropigaSucesso: 'Le moût rencontre l’eau-de-vie et la jeropiga naît — douce, forte, couleur de miel. Une bouteille d’Édition Saint-Martin est prête.',

      provaTitulo: 'La Dégustation du Vin Nouveau',
      provaJaFeitaHoje: 'Tu as déjà goûté le vin aujourd’hui. Reviens demain pour en goûter davantage.',
      provaSemVinho: 'Il n’y a pas encore de vin qui repose dans la Cave. Fortifie un lot au Chai pour avoir quelque chose à goûter à la prochaine Saint-Martin.',
      provaComVinho: 'Quand YoshiCat arrive à la Cave, les Fygmos y sont déjà, verre en main, à goûter le vin nouveau sans demander la permission !'
    },
    de: {
      faixa: 'Es ist Sankt Martin auf der Quinta!',
      titulo: 'Sankt Martin auf der Quinta',
      subtitulo: 'Vom 8. bis 14. November, mit dem großen Tag am 11.',
      diaGrandeAviso: 'Heute ist Sankt Martin! Die Belohnungen zählen doppelt.',
      veraoAviso: 'Es ist Martinssommer! ☀️',
      tarefaFeitaHoje: 'heute schon erledigt',
      btnCastanhas: 'Kastanien rösten',
      btnJeropiga: 'Jeropiga machen',
      btnProva: 'Den neuen Wein verkosten',
      btnVoltar: 'Zurück',

      castanhasTitulo: 'Der Kastanienröster',
      castanhasSubtitulo: 'Chizo hilft Dir, den Röster zu verteidigen',
      castanhasCenas: [
        { situacao: 'Der Röster glüht und das erste Dutzend hat schon die Schale aufgesprungen. Auf der anderen Seite der Mauer tut Fygmo so, als käme er nur, um sich die Hände zu wärmen, aber er lässt das Blech nicht aus den Augen.', opcoes: ['Den Röster mit dem Deckel zudecken, bevor er ankommt', 'Ihm ein Glas Água-pé anbieten und ein Gespräch anfangen', 'So tun, als sähest Du ihn nicht, und weiter schälen'], correta: 0 },
        { situacao: 'Fygmo II kriecht unter der Bank hindurch, ein Auge auf den goldensten Kastanien, mit der Miene von jemandem, der nur eine heruntergefallene Münze sucht.', opcoes: ['Brennholz holen, das Feuer wird kleiner', 'Chizo mit einem kurzen, scharfen Pfiff rufen', 'Das Blech außer Reichweite auf die Mauer stellen'], correta: 1 },
        { situacao: 'Die beiden Schweine tuscheln abseits: Einer lenkt ab, der andere klaut. Sie haben es schon geübt, das sieht man.', opcoes: ['Einen Moment den Rücken kehren, um Kastanien zu holen', 'Chizo direkt neben den Röster setzen, als Wächter', 'Nur den beobachten, der ablenkt; der andere gibt dann schon auf'], correta: 1 },
        { situacao: 'Der Duft der Kastanien lockt einen Schwarm Spatzen an, und die Schweine nutzen das Durcheinander.', opcoes: ['Nur die Spatzen verscheuchen, die machen mehr Lärm', 'Ein großes Netz um den ganzen Röster spannen', 'Laut pfeifen, um Chizo aus seinem Nickerchen zu wecken'], correta: 2 }
      ],
      castanhasVitoria: 'Chizo bellt einmal, und Fygmo und Fygmo II ziehen mit leeren Händen ab: Die Kastanien bleiben alle auf dem Blech.',
      castanhasDerrota: 'Zu spät: Fygmo und Fygmo II fliehen mit einer Tüte noch dampfender Kastanien und pusten auf ihre Finger. Manche Kastanien sind die Verbrennung wert.',
      castanhasBonusVerao: ' Bei dieser Martinssonne hat der Röster noch mehr Kastanien hergegeben!',

      jeropigaTitulo: 'Die Jeropiga von Sankt Martin',
      jeropigaFalta: 'Für die Jeropiga fehlt noch Most oder Weinbrand. Press mehr Trauben und brenn mehr in der Brennblase.',
      jeropigaJaFeitaHoje: 'Du hast heute schon Jeropiga gemacht. Komm morgen wieder, um mehr zu machen.',
      jeropigaSucesso: 'Der Most trifft auf den Weinbrand und die Jeropiga entsteht — süß, kräftig, honigfarben. Eine Flasche Sankt-Martins-Edition ist fertig.',

      provaTitulo: 'Die Verkostung des neuen Weins',
      provaJaFeitaHoje: 'Du hast den Wein heute schon verkostet. Komm morgen wieder, um mehr zu verkosten.',
      provaSemVinho: 'Im Keller ruht noch kein Wein. Spritte einen Ansatz in der Kellerei auf, damit Du am nächsten Sankt Martin etwas zu verkosten hast.',
      provaComVinho: 'Als YoshiCat im Keller ankommt, sind die Fygmos schon da, das Glas in der Hand, und verkosten den neuen Wein, ohne um Erlaubnis zu fragen!'
    },
    it: {
      faixa: 'È San Martino alla Quinta!',
      titulo: 'San Martino alla Quinta',
      subtitulo: 'Dall’8 al 14 novembre, con il giorno grande l’11.',
      diaGrandeAviso: 'Oggi è San Martino! I premi valgono il doppio.',
      veraoAviso: 'È l’estate di San Martino! ☀️',
      tarefaFeitaHoje: 'già fatta oggi',
      btnCastanhas: 'Arrostire le Castagne',
      btnJeropiga: 'Fare la Jeropiga',
      btnProva: 'Assaggiare il Vino Nuovo',
      btnVoltar: 'Indietro',

      castanhasTitulo: 'Il Braciere delle Castagne',
      castanhasSubtitulo: 'Chizo ti aiuta a difendere il braciere',
      castanhasCenas: [
        { situacao: 'Il braciere è rovente e la prima dozzina ha già aperto la buccia. Dall’altra parte del muro, Fygmo finge di venire solo a scaldarsi le mani, ma non stacca gli occhi dalla teglia.', opcoes: ['Coprire il braciere con il coperchio prima che arrivi', 'Offrirgli un bicchiere di água-pé e fare due chiacchiere', 'Far finta di non vederlo e continuare a sbucciare'], correta: 0 },
        { situacao: 'Fygmo II striscia sotto la panca, con gli occhi sulle castagne più dorate e l’aria di chi cerca solo una moneta caduta.', opcoes: ['Andare a prendere legna, il fuoco sta calando', 'Chiamare Chizo con un fischio breve e secco', 'Appoggiare la teglia sul muro, fuori portata'], correta: 1 },
        { situacao: 'I due maiali confabulano in disparte: uno distrae, l’altro ruba. Hanno già provato, si vede.', opcoes: ['Voltare le spalle un attimo per prendere altre castagne', 'Mettere Chizo proprio accanto al braciere, a fare la guardia', 'Sorvegliare solo quello che distrae; l’altro lascerà perdere'], correta: 1 },
        { situacao: 'L’odore delle castagne attira uno stormo di passeri, e i maiali approfittano della confusione.', opcoes: ['Scacciare solo i passeri, che fanno più rumore', 'Mettere una rete grande intorno a tutto il braciere', 'Fischiare forte per svegliare Chizo dal sonnellino'], correta: 2 }
      ],
      castanhasVitoria: 'Chizo abbaia una volta e Fygmo e Fygmo II battono in ritirata a mani vuote: le castagne restano tutte nella teglia.',
      castanhasDerrota: 'Troppo tardi: Fygmo e Fygmo II scappano con un cartoccio di castagne ancora fumanti, soffiandosi sulle dita. Ci sono castagne che valgono la scottatura.',
      castanhasBonusVerao: ' Con questo sole di San Martino, il braciere ha dato ancora più castagne!',

      jeropigaTitulo: 'La Jeropiga di San Martino',
      jeropigaFalta: 'Per la jeropiga manca ancora mosto o acquavite. Spremi più Uve e distilla di più nell’Alambicco.',
      jeropigaJaFeitaHoje: 'Hai già fatto la jeropiga oggi. Torna domani per farne altra.',
      jeropigaSucesso: 'Il mosto incontra l’acquavite e nasce la jeropiga: dolce, forte, color miele. Una bottiglia di Edizione San Martino è pronta.',

      provaTitulo: 'L’Assaggio del Vino Nuovo',
      provaJaFeitaHoje: 'Hai già assaggiato il vino oggi. Torna domani per assaggiarne ancora.',
      provaSemVinho: 'Nella Cella non c’è ancora vino che riposa. Fortifica un lotto in Cantina per avere qualcosa da assaggiare il prossimo San Martino.',
      provaComVinho: 'Quando YoshiCat arriva nella Cella, i Fygmo sono già lì, calice in mano, ad assaggiare il vino nuovo senza chiedere permesso!'
    },
    uk: {
      faixa: 'У Quinta День святого Мартина!',
      titulo: 'День святого Мартина в Quinta',
      subtitulo: 'З 8 до 14 листопада, а головний день — 11-го.',
      diaGrandeAviso: 'Сьогодні День святого Мартина! Нагороди подвоюються.',
      veraoAviso: 'Настає літо святого Мартина! ☀️',
      tarefaFeitaHoje: 'сьогодні вже зроблено',
      btnCastanhas: 'Смажити Каштани',
      btnJeropiga: 'Зробити Jeropiga',
      btnProva: 'Скуштувати Молоде Вино',
      btnVoltar: 'Назад',

      castanhasTitulo: 'Жаровня для каштанів',
      castanhasSubtitulo: 'Chizo допомагає тобі захищати жаровню',
      castanhasCenas: [
        { situacao: 'Жаровня розпечена, і перший десяток каштанів уже лопнув. По той бік муру Fygmo вдає, що прийшов лише погріти руки, але не зводить очей із деко.', opcoes: ['Накрити жаровню кришкою, доки він не підійшов', 'Пригостити його склянкою água-pé і завести розмову', 'Удавати, що не бачиш його, і далі чистити каштани'], correta: 0 },
        { situacao: 'Fygmo II повзе під лавкою, не зводячи очей із найзолотистіших каштанів, з виглядом того, хто шукає лише загублену монетку.', opcoes: ['Піти по дрова, бо вогонь пригасає', 'Покликати Chizo коротким різким свистом', 'Поставити деко на мур, щоб не дотягнувся'], correta: 1 },
        { situacao: 'Дві свині перешіптуються осторонь: одна відволікає, друга краде. Видно, що вони вже репетирували.', opcoes: ['На мить відвернутися, щоб принести ще каштанів', 'Посадити Chizo просто біля жаровні, хай вартує', 'Стежити лише за тією, що відволікає; друга сама відступиться'], correta: 1 },
        { situacao: 'Запах каштанів приманює зграю горобців, і свині користаються метушнею.', opcoes: ['Проганяти лише горобців, бо вони найгучніші', 'Натягнути велику сітку навколо всієї жаровні', 'Голосно свиснути, щоб розбудити Chizo, який задрімав'], correta: 2 }
      ],
      castanhasVitoria: 'Chizo гавкає лише раз, і Fygmo з Fygmo II відступають з порожніми руками: усі каштани лишаються на деко.',
      castanhasDerrota: 'Запізно: Fygmo і Fygmo II тікають із кульком ще гарячих каштанів, дмучи собі на пальці. Деякі каштани варті опіку.',
      castanhasBonusVerao: ' Під цим сонцем святого Мартина жаровня дає ще більше каштанів!',

      jeropigaTitulo: 'Jeropiga святого Мартина',
      jeropigaFalta: 'Для jeropiga ще бракує сусла або винного спирту. Розчави більше Винограду й пережени більше в Аламбіку.',
      jeropigaJaFeitaHoje: 'Сьогодні jeropiga вже зроблено. Повертайся завтра, щоб зробити ще.',
      jeropigaSucesso: 'Сусло зустрічається з винним спиртом, і народжується jeropiga: солодка, міцна, медового кольору. Готова пляшка Видання святого Мартина.',

      provaTitulo: 'Дегустація Молодого Вина',
      provaJaFeitaHoje: 'Сьогодні вино вже скуштовано. Повертайся завтра, щоб скуштувати ще.',
      provaSemVinho: 'У Льоху ще не відпочиває жодне вино. Укріпи партію у Винарні, щоб наступного Дня святого Мартина було що куштувати.',
      provaComVinho: 'Коли YoshiCat заходить у Льох, Fygmo і Fygmo II вже там, із келихами в руках, і без дозволу куштують молоде вино!'
    },
    ru: {
      faixa: 'В Усадьбе День святого Мартина!',
      titulo: 'День святого Мартина в Усадьбе',
      subtitulo: 'С 8 по 14 ноября, а главный день приходится на 11-е.',
      diaGrandeAviso: 'Сегодня День святого Мартина! Награды удваиваются.',
      veraoAviso: 'На дворе лето святого Мартина! ☀️',
      tarefaFeitaHoje: 'сегодня уже сделано',
      btnCastanhas: 'Жарить каштаны',
      btnJeropiga: 'Сделать Жеропигу',
      btnProva: 'Попробовать молодое вино',
      btnVoltar: 'Назад',

      castanhasTitulo: 'Жаровня для каштанов',
      castanhasSubtitulo: 'Chizo помогает тебе защищать жаровню',
      castanhasCenas: [
        { situacao: 'Жаровня раскалена, и первая дюжина каштанов уже треснула. По ту сторону ограды Fygmo делает вид, что пришёл только погреть руки, но не сводит глаз с противня.', opcoes: ['Накрыть жаровню крышкой, пока он не подошёл', 'Угостить его стаканом агуа-пе и завести разговор', 'Делать вид, что его не видно, и дальше чистить каштаны'], correta: 0 },
        { situacao: 'Fygmo II ползёт под скамейкой и не сводит глаз с самых золотистых каштанов, с видом того, кто просто ищет упавшую монетку.', opcoes: ['Сходить за дровами: костёр угасает', 'Позвать Chizo коротким резким свистом', 'Поставить противень на ограду, подальше от него'], correta: 1 },
        { situacao: 'Две свиньи шепчутся в сторонке: одна отвлекает, другая ворует. Видно, что они уже репетировали.', opcoes: ['Отвернуться на минутку, чтобы принести ещё каштанов', 'Посадить Chizo прямо у жаровни сторожить', 'Следить только за той, что отвлекает; другая сама отступит'], correta: 1 },
        { situacao: 'Запах каштанов приманивает стайку воробьёв, и свиньи пользуются суматохой.', opcoes: ['Прогонять только воробьёв: они шумят больше всех', 'Натянуть большую сетку вокруг всей жаровни', 'Громко свистнуть, чтобы разбудить задремавшего Chizo'], correta: 2 }
      ],
      castanhasVitoria: 'Chizo гавкает всего раз, и Fygmo с Fygmo II отступают ни с чем: все каштаны остаются на противне.',
      castanhasDerrota: 'Слишком поздно: Fygmo и Fygmo II убегают с кульком ещё дымящихся каштанов и дуют на пальцы. Ради некоторых каштанов не жалко и обжечься.',
      castanhasBonusVerao: ' Под этим солнцем святого Мартина жаровня дала ещё больше каштанов!',

      jeropigaTitulo: 'Жеропига святого Мартина',
      jeropigaFalta: 'Для жеропиги ещё не хватает сусла или винного спирта. Отожми больше винограда и перегони больше в перегонном кубе.',
      jeropigaJaFeitaHoje: 'Сегодня жеропига уже сделана. Возвращайся завтра, чтобы сделать ещё.',
      jeropigaSucesso: 'Сусло встречается с винным спиртом, и рождается жеропига — сладкая, крепкая, цвета мёда. Готова бутылка Выпуска святого Мартина.',

      provaTitulo: 'Дегустация молодого вина',
      provaJaFeitaHoje: 'Сегодня вино уже попробовано. Возвращайся завтра, чтобы попробовать ещё.',
      provaSemVinho: 'В Погребе ещё не отдыхает ни одно вино. Крепи партию в Винодельне, чтобы к следующему Дню святого Мартина было что попробовать.',
      provaComVinho: 'Когда YoshiCat приходит в Погреб, оба Fygmo уже там, с бокалами в руках, и без спроса пробуют молодое вино!'
    },
    hi: {
      faixa: 'फ़ार्म पर साउँ मार्तिन्यु का त्योहार है!',
      titulo: 'फ़ार्म पर साउँ मार्तिन्यु',
      subtitulo: '8 से 14 नवंबर तक, और मुख्य दिन 11 तारीख़ को।',
      diaGrandeAviso: 'आज साउँ मार्तिन्यु का दिन है! इनाम दोगुने गिने जाते हैं।',
      veraoAviso: 'साउँ मार्तिन्यु की गर्मी आई है! ☀️',
      tarefaFeitaHoje: 'आज हो चुका',
      btnCastanhas: 'शाहबलूत भूनिए',
      btnJeropiga: 'ज़ेरुपिगा बनाइए',
      btnProva: 'नई वाइन चखिए',
      btnVoltar: 'वापस',
      castanhasTitulo: 'शाहबलूत की अँगीठी',
      castanhasSubtitulo: 'Chizo अँगीठी की रखवाली में आपकी मदद करता है',
      castanhasCenas: [
        { situacao: 'अँगीठी दहक रही है और पहले दर्जन शाहबलूतों का छिलका खुल चुका है। दीवार के उस पार Fygmo ऐसा दिखाता है जैसे बस हाथ सेंकने आया हो, पर उसकी नज़र ट्रे से नहीं हटती।', opcoes: ['उसके पहुँचने से पहले अँगीठी को ढक्कन से ढकना', 'उसे आगुआ-पे का एक गिलास देकर बातों में लगाना', 'उसे न देखने का नाटक करना और छीलते रहना'], correta: 0 },
        { situacao: 'Fygmo II बेंच के नीचे रेंग रहा है, नज़र सबसे सुनहरे शाहबलूतों पर, ऐसे जैसे बस गिरा हुआ सिक्का ढूँढ रहा हो।', opcoes: ['लकड़ी लाने जाना, आग धीमी पड़ रही है', 'छोटी और तीखी सीटी बजाकर Chizo को बुलाना', 'ट्रे को दीवार पर रख देना, पहुँच से दूर'], correta: 1 },
        { situacao: 'दोनों सूअर एक कोने में खुसुर-फुसुर कर रहे हैं: एक ध्यान भटकाता है, दूसरा चुराता है। साफ़ दिखता है कि वे पहले से अभ्यास कर चुके हैं।', opcoes: ['और शाहबलूत लाने के लिए एक पल को पीठ फेरना', 'Chizo को ठीक अँगीठी के पास पहरे पर बिठाना', 'सिर्फ़ ध्यान भटकाने वाले पर नज़र रखना; दूसरा ख़ुद हार मान लेगा'], correta: 1 },
        { situacao: 'शाहबलूतों की ख़ुशबू गौरैयों के एक झुंड को खींच लाती है, और सूअर इस हड़बड़ी का फ़ायदा उठाते हैं।', opcoes: ['सिर्फ़ गौरैयों को भगाना, सबसे ज़्यादा शोर वही करती हैं', 'पूरी अँगीठी के चारों ओर एक बड़ा जाल लगाना', 'ज़ोर से सीटी बजाकर Chizo को झपकी से जगाना'], correta: 2 }
      ],
      castanhasVitoria: 'Chizo एक बार भौंकता है और Fygmo और Fygmo II ख़ाली हाथ पीछे हट जाते हैं: सारे शाहबलूत ट्रे में ही रहते हैं।',
      castanhasDerrota: 'बहुत देर हो गई: Fygmo और Fygmo II अभी भी धुआँ छोड़ते शाहबलूतों का एक पुड़ा लेकर भाग जाते हैं, उँगलियों पर फूँकते हुए। कुछ शाहबलूतों के लिए उँगलियाँ जलाना भी बनता है।',
      castanhasBonusVerao: ' साउँ मार्तिन्यु की इस धूप में अँगीठी ने और भी ज़्यादा शाहबलूत दिए!',
      jeropigaTitulo: 'साउँ मार्तिन्यु की ज़ेरुपिगा',
      jeropigaFalta: 'ज़ेरुपिगा के लिए अभी अंगूर-रस या ब्रांडी कम है। और अंगूर पेरिए और भभके में और आसवन कीजिए।',
      jeropigaJaFeitaHoje: 'आज ज़ेरुपिगा बन चुकी है। और बनाने के लिए कल फिर आइए।',
      jeropigaSucesso: 'अंगूर-रस ब्रांडी से मिलता है और ज़ेरुपिगा बनती है — मीठी, तेज़, शहद के रंग की। साउँ मार्तिन्यु संस्करण की एक बोतल तैयार है।',
      provaTitulo: 'नई वाइन की चखाई',
      provaJaFeitaHoje: 'आज वाइन चखी जा चुकी है। और चखने के लिए कल फिर आइए।',
      provaSemVinho: 'तहख़ाने में अभी कोई वाइन आराम नहीं कर रही। वाइनरी में एक खेप में ब्रांडी मिलाइए, ताकि अगले साउँ मार्तिन्यु पर चखने को कुछ हो।',
      provaComVinho: 'जब YoshiCat तहख़ाने पहुँचता है, दोनों Fygmo पहले से वहाँ होते हैं, हाथ में गिलास, बिना पूछे नई वाइन चखते हुए!'
    },
    ind: {
      faixa: 'Hari Santo Martinus di Quinta!',
      titulo: 'Hari Santo Martinus di Quinta',
      subtitulo: 'Dari 8 sampai 14 November, dengan hari besarnya tanggal 11.',
      diaGrandeAviso: 'Hari ini Hari Santo Martinus! Hadiahnya dihitung dua kali lipat.',
      veraoAviso: 'Sedang musim panas Santo Martinus! ☀️',
      tarefaFeitaHoje: 'sudah dilakukan hari ini',
      btnCastanhas: 'Panggang Kastanye',
      btnJeropiga: 'Buat Jeropiga',
      btnProva: 'Cicipi Anggur Baru',
      btnVoltar: 'Kembali',

      castanhasTitulo: 'Panggangan Kastanye',
      castanhasSubtitulo: 'Chizo membantumu menjaga panggangan',
      castanhasCenas: [
        { situacao: 'Panggangan sudah membara dan selusin kastanye pertama sudah merekah. Di balik tembok, Fygmo pura-pura cuma datang untuk menghangatkan tangan, tapi matanya tidak lepas dari loyang.', opcoes: ['Menutup panggangan sebelum dia sampai', 'Menawarinya segelas água-pé dan mengajaknya mengobrol', 'Pura-pura tidak melihatnya dan terus mengupas'], correta: 0 },
        { situacao: 'Fygmo II merayap di bawah bangku, matanya tertuju pada kastanye yang paling keemasan, seolah cuma mencari koin yang jatuh.', opcoes: ['Mengambil kayu bakar, apinya mulai mengecil', 'Memanggil Chizo dengan siulan pendek dan tegas', 'Menaruh loyang di atas tembok, jauh dari jangkauan'], correta: 1 },
        { situacao: 'Kedua babi berbisik-bisik di pojok: satu mengalihkan perhatian, satu lagi mencuri. Kelihatan sudah latihan.', opcoes: ['Berbalik sebentar untuk mengambil kastanye', 'Menaruh Chizo tepat di samping panggangan untuk berjaga', 'Mengawasi yang mengalihkan perhatian saja; yang satu lagi biar menyerah sendiri'], correta: 1 },
        { situacao: 'Bau kastanye menarik sekawanan burung gereja, dan para babi memanfaatkan keributan itu.', opcoes: ['Mengusir burung gerejanya saja, karena paling berisik', 'Memasang jaring besar di sekeliling panggangan', 'Bersiul keras untuk membangunkan Chizo dari tidur siangnya'], correta: 2 }
      ],
      castanhasVitoria: 'Chizo menggonggong sekali dan Fygmo serta Fygmo II mundur dengan tangan kosong: semua kastanye tetap di loyang.',
      castanhasDerrota: 'Terlambat: Fygmo dan Fygmo II kabur membawa sebungkus kastanye yang masih mengepul, sambil meniup jari. Ada kastanye yang sepadan dengan luka bakarnya.',
      castanhasBonusVerao: ' Dengan matahari Santo Martinus ini, panggangan menghasilkan kastanye lebih banyak lagi!',

      jeropigaTitulo: 'Jeropiga Santo Martinus',
      jeropigaFalta: 'Sari anggur atau brendi untuk jeropiga masih kurang. Peras lebih banyak Buah Anggur dan suling lebih banyak di Alat Suling.',
      jeropigaJaFeitaHoje: 'Hari ini kamu sudah membuat jeropiga. Kembali lagi besok untuk membuat lagi.',
      jeropigaSucesso: 'Sari anggur bertemu brendi dan lahirlah jeropiga — manis, kuat, berwarna madu. Satu botol Edisi Santo Martinus siap.',

      provaTitulo: 'Mencicipi Anggur Baru',
      provaJaFeitaHoje: 'Hari ini kamu sudah mencicipi anggurnya. Kembali lagi besok untuk mencicipi lagi.',
      provaSemVinho: 'Belum ada anggur yang beristirahat di Ruang Bawah Tanah. Perkuat satu batch di Kilang Anggur supaya ada yang bisa dicicipi pada Hari Santo Martinus berikutnya.',
      provaComVinho: 'Saat YoshiCat tiba di Ruang Bawah Tanah, para Fygmo sudah ada di sana, gelas di tangan, mencicipi anggur baru tanpa minta izin!'
    },
    ar: {
      faixa: 'إنه عيد ساو مارتينيو في المزرعة!',
      titulo: 'ساو مارتينيو في المزرعة',
      subtitulo: 'من 8 إلى 14 نوفمبر، واليوم الكبير في 11.',
      diaGrandeAviso: 'اليوم عيد ساو مارتينيو! الجوائز مضاعفة.',
      veraoAviso: 'إنه صيف ساو مارتينيو! ☀️',
      tarefaFeitaHoje: 'تمت اليوم',
      btnCastanhas: 'شوي الكستناء',
      btnJeropiga: 'صنع الجيروبيغا',
      btnProva: 'تذوق النبيذ الجديد',
      btnVoltar: 'رجوع',
      castanhasTitulo: 'مشواة الكستناء',
      castanhasSubtitulo: 'Chizo يساعدك في حماية المشواة',
      castanhasCenas: [
        { situacao: 'المشواة متقدة، وأول دزينة تفتحت قشرتها. من وراء السور يتظاهر Fygmo بأنه جاء ليدفئ يديه فقط، لكنه لا يرفع عينيه عن الصينية.', opcoes: ['تغطية المشواة بالغطاء قبل أن يصل', 'تقديم كأس من الأغوا بي له وفتح حديث معه', 'التظاهر بعدم رؤيته ومواصلة التقشير'], correta: 0 },
        { situacao: 'يزحف Fygmo II تحت المقعد وعينه على أكثر الكستناء ذهبية، كأنه يبحث فقط عن قطعة نقود سقطت.', opcoes: ['جلب الحطب، فالنار بدأت تخبو', 'مناداة Chizo بصفرة قصيرة وحادة', 'وضع الصينية على السور، بعيدا عن المتناول'], correta: 1 },
        { situacao: 'الخنزيران يتهامسان جانبا: أحدهما يلهي والآخر يسرق. يبدو أنهما تدربا على ذلك.', opcoes: ['إدارة الظهر لحظة لجلب الكستناء', 'وضع Chizo بجانب المشواة تماما للحراسة', 'مراقبة الذي يلهي فقط؛ والآخر سيستسلم'], correta: 1 },
        { situacao: 'رائحة الكستناء تجذب سربا من العصافير، والخنزيران يستغلان الفوضى.', opcoes: ['طرد العصافير فقط، فهي الأكثر ضجيجا', 'وضع شبكة كبيرة حول المشواة كلها', 'الصفير بقوة لإيقاظ Chizo من قيلولته'], correta: 2 }
      ],
      castanhasVitoria: 'ينبح Chizo مرة واحدة فيتراجع Fygmo وFygmo II خاليي الوفاض: بقيت الكستناء كلها في الصينية.',
      castanhasDerrota: 'فات الأوان: هرب Fygmo وFygmo II بقرطاس من الكستناء ما زال يتصاعد منه البخار، وهما ينفخان على أصابعهما. بعض الكستناء يستحق الحرق.',
      castanhasBonusVerao: ' مع شمس ساو مارتينيو هذه، أعطت المشواة كستناء أكثر!',
      jeropigaTitulo: 'جيروبيغا ساو مارتينيو',
      jeropigaFalta: 'ما زال ينقص العصير أو العرق لصنع الجيروبيغا. يلزم عصر المزيد من العنب وتقطير المزيد في الإنبيق.',
      jeropigaJaFeitaHoje: 'صنعت الجيروبيغا اليوم. المزيد غدا.',
      jeropigaSucesso: 'يلتقي العصير بالعرق فتولد الجيروبيغا — حلوة وقوية بلون العسل. صارت زجاجة من إصدار ساو مارتينيو جاهزة.',
      provaTitulo: 'تذوق النبيذ الجديد',
      provaJaFeitaHoje: 'تذوقت النبيذ اليوم. المزيد غدا.',
      provaSemVinho: 'لا نبيذ يرتاح في القبو بعد. يلزم تدعيم دفعة في دار النبيذ ليكون هناك ما يتذوق في عيد ساو مارتينيو القادم.',
      provaComVinho: 'حين يصل YoshiCat إلى القبو، يكون Fygmos هناك قبله، والكأس في اليد، يتذوقون النبيذ الجديد دون استئذان!'
    }
  },
  natal: {
    pt: {
      faixa: 'É Natal na Quinta!',
      titulo: 'Natal na Quinta',
      subtitulo: 'Uma semana de Natal, com o dia grande no dia de Natal.',
      diaGrandeAviso: 'Hoje é dia de Natal! Os prémios contam a dobrar.',
      tarefaFeitaHoje: 'já feita hoje',
      modoTesteAviso: '(Modo de teste: nada ficou gravado.)',
      btnConsoada: 'A Consoada',
      btnDoces: 'Doces da Quinta',
      btnBoloRei: 'O Bolo-Rei',
      btnVoltar: 'Voltar',

      consoadaTitulo: 'A Consoada na Quinta',
      consoadaJaFeitaHoje: 'Já puseste a mesa hoje. A consoada de amanhã só amanhã.',
      consoadaSubtitulo: 'O Fygmo e o Fygmo II querem ajudar na ceia',
      consoadaCenas: [
        { situacao: 'O bacalhau está de molho desde ontem. O Fygmo debruça-se sobre o alguidar e anuncia que a água precisa de ser provada, por segurança.', opcoes: ['Deixá-lo provar só um gole, por cortesia', 'Mudar a água e tapar bem o alguidar', 'Explicar-lhe a história do bacalhau seco'], correta: 1 },
        { situacao: 'O Fygmo II conta as cadeiras da consoada três vezes e garante que falta uma. A dele, claro, e de preferência ao lado das rabanadas.', opcoes: ['Pôr-lhe um prato no fim da mesa, longe dos doces', 'Dar-lhe a cadeira junto às rabanadas, que é Natal', 'Contar as cadeiras com ele uma quarta vez'], correta: 0 },
        { situacao: 'No presépio há um boi, uma vaca e um animal cor-de-rosa que não estava lá ontem. Respira devagar e está virado para a cozinha.', opcoes: ['Acrescentar-lhe uma estrela, que fica bonito', 'Mudar o presépio todo para longe da cozinha', 'Contar os bichos e mandar sair o que sobra'], correta: 2 },
        { situacao: 'Os dois porcos oferecem-se para apanhar as couves da consoada. Voltam com seis folhas, todas mordidas na ponta, e um ar muito satisfeito.', opcoes: ['Ir à horta com o Chizo e escolher as couves', 'Agradecer muito e cozer as folhas assim mesmo', 'Mandá-los outra vez, agora com um cesto'], correta: 0 },
        { situacao: 'A família sai para a Missa do Galo. O Fygmo e o Fygmo II ficam à porta e dizem, com muita solenidade, que tomam conta da casa.', opcoes: ['Aceitar e deixar-lhes as rabanadas à vista', 'Pedir-lhes que guardem a mesa até ao regresso', 'Fechar a cozinha e levar a chave no bolso'], correta: 2 },
        { situacao: 'O Fygmo II oferece-se para descascar as batatas. Ao fim de um quarto de hora há uma batata descascada e três desaparecidas.', opcoes: ['Dar-lhe antes os guardanapos para dobrar', 'Deixá-lo continuar, que vai ganhando prática', 'Contar as batatas e esperar que voltem'], correta: 0 },
        { situacao: 'As rabanadas arrefecem no parapeito da janela. Lá fora, o Fygmo encosta um caixote à parede e sobe com toda a calma do mundo.', opcoes: ['Abrir bem a janela para lhe dar as boas-noites', 'Pôr as rabanadas na mesa e o Chizo à janela', 'Mudar o caixote de sítio enquanto ele sobe'], correta: 1 }
      ],
      consoadaVitoria: 'A mesa da consoada fica posta e ninguém se lembra de contar as cadeiras. O YoshiCat senta-se, o Chizo instala-se por baixo da mesa à espera do que cair, e a Quinta fica com mais calor.',
      consoadaDerrota: 'Desta vez os Fygmos foram mais rápidos e a cozinha ficou com menos qualquer coisa. A mesa põe-se na mesma. Nada se perdeu.',

      docesTitulo: 'Os Doces da Quinta',
      docesJaFeitaHoje: 'Já fizeste doces hoje. Os de amanhã ficam para amanhã.',
      docesFalta: 'Ainda faltam Gotas para os doces. Junta mais e volta cá.',
      docesSucesso: 'A cozinha da Quinta cheira a Natal: rabanadas a dourar, filhós a levantar. O Fygmo e o Fygmo II juram que só passaram por ali para "provar a qualidade".',

      boloReiTitulo: 'O Bolo-Rei',
      boloReiSubtitulo: 'O Fygmo e o Fygmo II andam a rondar o bolo',
      boloReiJaFeitaHoje: 'Hoje o bolo-rei já foi defendido. Amanhã há outra ronda.',
      boloReiCenas: [
        { situacao: 'O bolo-rei arrefece na mesa da consoada. O Fygmo e o Fygmo II contemplam-no com o respeito de quem já escolheu a fatia.', opcoes: ['Pedir-lhes que esperem pela meia-noite, como manda a tradição', 'Cobrir o bolo com um pano e deixar o Chizo a vigiar', 'Servir já uma fatia grande a cada um, para encerrar o assunto'], correta: 1 },
        { situacao: 'O Fygmo II sobe para uma cadeira e estica o focinho para o bolo-rei, com o ar de quem só veio ver se está bem cozinhado.', opcoes: ['Pôr o bolo em cima do armário, onde a cadeira não chega', 'Explicar-lhe que o bolo-rei é só depois da Missa do Galo', 'Afastar a cadeira devagar, com ele ainda lá em cima'], correta: 0 },
        { situacao: 'O Fygmo puxa conversa sobre o preço do bacalhau enquanto o Fygmo II contorna a mesa, pé ante pé, rumo ao bolo.', opcoes: ['Responder com paciência, que o bacalhau é assunto sério', 'Esconder o bolo debaixo do casaco e sair de fininho', 'Chamar o Chizo para tomar conta do bolo e da mesa toda'], correta: 2 },
        { situacao: 'O Fygmo II aparece com a fava na pata e anuncia que, por isso, o próximo bolo-rei é todo dele.', opcoes: ['Dar-lhe os parabéns e o bolo-rei inteiro, claro', 'Lembrar-lhe que quem tem a fava paga o bolo', 'Esconder a fava dentro de uma fatia nova'], correta: 1 },
        { situacao: 'O bolo-rei acabou de sair do forno e arrefece no parapeito. Cá em baixo, o Fygmo já encostou uma escada à parede.', opcoes: ['Trazer o bolo para dentro e fechar a janela', 'Tirar-lhe a escada e deixar o bolo onde está', 'Pedir ao Fygmo que segure bem firme a escada'], correta: 0 },
        { situacao: 'O Fygmo propõe cortar o bolo-rei em três fatias: uma para ele, uma para o Fygmo II e uma para a família inteira.', opcoes: ['Aceitar, que a matemática dele é original', 'Cortar só duas fatias e dar-lhes uma a cada', 'Cortar fatias iguais para toda a gente'], correta: 2 },
        { situacao: 'O bolo-rei chega à mesa sem uma única fruta cristalizada. O Fygmo e o Fygmo II têm os focinhos verdes e vermelhos.', opcoes: ['Perguntar ao Chizo se viu alguma coisa', 'Elogiar-lhes as cores e servir o bolo assim', 'Pedir-lhes as frutas de volta, uma a uma'], correta: 2 }
      ],
      boloReiVitoria: 'O bolo-rei fica a salvo. O Fygmo e o Fygmo II olham para as migalhas que não existem, suspiram e prometem portar-se bem até ao Dia de Reis.',
      boloReiDerrota: 'Tarde demais: o Fygmo e o Fygmo II já vão a caminho da mata, uma fatia cada. Quem encontrar a fava paga o próximo bolo-rei. Nada se perdeu.'
    },
    en: {
      faixa: "It's Christmas on the Quinta!",
      titulo: 'Christmas on the Quinta',
      subtitulo: 'A week of Christmas, with the big day on Christmas Day.',
      diaGrandeAviso: 'Today is Christmas Day! Prizes count double.',
      tarefaFeitaHoje: 'already done today',
      modoTesteAviso: '(Test mode: nothing was saved.)',
      btnConsoada: 'The Consoada',
      btnDoces: 'Quinta Sweets',
      btnBoloRei: 'The Bolo-Rei',
      btnVoltar: 'Back',

      consoadaTitulo: 'The Consoada on the Quinta',
      consoadaJaFeitaHoje: "You've already set the table today. Tomorrow's consoada is for tomorrow.",
      consoadaSubtitulo: 'Fygmo and Fygmo II want to help with the supper',
      consoadaCenas: [
        { situacao: 'The salt cod has been soaking since yesterday. Fygmo leans over the basin and announces that the water needs tasting, for safety reasons.', opcoes: ['Let him have just one sip, out of courtesy', 'Change the water and cover the basin well', 'Explain to him the whole history of salt cod'], correta: 1 },
        { situacao: 'Fygmo II counts the consoada chairs three times and insists one is missing. His, of course, and preferably next to the rabanadas.', opcoes: ['Set him a plate at the far end, away from sweets', 'Give him the seat by the rabanadas, it is Christmas', 'Count all the chairs with him for a fourth time'], correta: 0 },
        { situacao: 'The nativity scene has an ox, a cow and a pink animal that was not there yesterday. It breathes slowly and faces the kitchen.', opcoes: ['Add a star right next to it, it looks rather nice', 'Move the whole nativity far from the kitchen', 'Count the animals and send the extra one out'], correta: 2 },
        { situacao: 'The two pigs volunteer to pick the cabbage for the consoada. They come back with six leaves, each bitten at the tip, looking very pleased.', opcoes: ['Go to the garden with Chizo to pick cabbage', 'Thank them and boil the leaves just as they are', 'Send them out again, this time with a basket'], correta: 0 },
        { situacao: 'The family leaves for Midnight Mass. Fygmo and Fygmo II stay at the door and declare, very solemnly, that they will look after the house.', opcoes: ['Agree, and leave the rabanadas in plain view', 'Ask them to guard the table until you return', 'Lock the kitchen and take the key with you'], correta: 2 },
        { situacao: 'Fygmo II volunteers to peel the potatoes. A quarter of an hour later, one potato is peeled and three have vanished.', opcoes: ['Give him the napkins to fold instead', 'Let him carry on, he is getting practice', 'Count the potatoes and wait for them'], correta: 0 },
        { situacao: 'The rabanadas are cooling on the windowsill. Outside, Fygmo pushes a crate against the wall and climbs up with all the calm in the world.', opcoes: ['Open the window wide to wish him a good evening', 'Move the rabanadas inside, Chizo to the window', 'Pull the crate away while he is still climbing'], correta: 1 }
      ],
      consoadaVitoria: 'The consoada table is set and nobody remembers to count the chairs. YoshiCat sits down, Chizo settles under the table waiting for whatever falls, and the Quinta feels warmer.',
      consoadaDerrota: 'This time the Fygmos were quicker, and the kitchen is missing a little something. The table gets set all the same. Nothing was lost.',

      docesTitulo: 'The Quinta Sweets',
      docesJaFeitaHoje: "You've already made sweets today. Tomorrow's will wait until tomorrow.",
      docesFalta: 'You still need more Drops for the sweets. Gather some more and come back.',
      docesSucesso: 'The Quinta kitchen smells of Christmas: rabanadas turning golden, filhós rising. Fygmo and Fygmo II swear they only dropped by to "check the quality".',

      boloReiTitulo: 'The Bolo-Rei',
      boloReiSubtitulo: 'Fygmo and Fygmo II are circling the cake',
      boloReiJaFeitaHoje: "Today the bolo-rei has already been defended. Tomorrow there's another round.",
      boloReiCenas: [
        { situacao: 'The bolo-rei is cooling on the consoada table. Fygmo and Fygmo II contemplate it with the respect of those who have already picked their slice.', opcoes: ['Ask them to wait until midnight, as tradition demands', 'Cover the cake with a cloth and leave Chizo on watch', 'Serve each of them a big slice right now, to close the matter'], correta: 1 },
        { situacao: 'Fygmo II climbs onto a chair and stretches his snout towards the bolo-rei, looking like he only came to check it is properly baked.', opcoes: ['Put the cake on the cupboard, where no chair reaches', 'Explain that bolo-rei is only for after Midnight Mass', 'Slowly pull the chair away, with him still up there'], correta: 0 },
        { situacao: 'Fygmo strikes up a chat about the price of salt cod while Fygmo II circles the table, tiptoeing towards the cake.', opcoes: ['Answer patiently, since salt cod is serious business', 'Hide the cake under your coat and slip away quietly', 'Call Chizo to guard the cake and the whole table'], correta: 2 },
        { situacao: 'Fygmo II turns up with the fava in his paw and announces that, because of it, the next bolo-rei is all his.', opcoes: ['Congratulate him and hand over the whole cake', 'Remind him: whoever finds the fava pays', 'Hide the fava inside a brand new slice'], correta: 1 },
        { situacao: 'The bolo-rei has just come out of the oven and is cooling on the windowsill. Down below, Fygmo has already set a ladder against the wall.', opcoes: ['Bring the cake inside and shut the window', 'Take the ladder away and leave the cake there', 'Ask Fygmo to hold the ladder nice and steady'], correta: 0 },
        { situacao: 'Fygmo suggests cutting the bolo-rei into three slices: one for him, one for Fygmo II and one for the whole family.', opcoes: ['Agree, his arithmetic is rather original', 'Cut only two slices and give them one each', 'Cut equal slices for absolutely everyone'], correta: 2 },
        { situacao: 'The bolo-rei reaches the table without a single piece of candied fruit. Fygmo and Fygmo II have green and red snouts.', opcoes: ['Ask Chizo whether he noticed anything', 'Praise their colours and serve the cake as is', 'Ask them for the fruit back, one by one'], correta: 2 }
      ],
      boloReiVitoria: 'The bolo-rei stays safe. Fygmo and Fygmo II look at the crumbs that do not exist, sigh and promise to behave until Three Kings Day.',
      boloReiDerrota: 'Too late: Fygmo and Fygmo II are already on their way to the woods, a slice each. Whoever finds the fava pays for the next bolo-rei. Nothing was lost.'
    },
    es: {
      faixa: '¡Es Navidad en la Quinta!',
      titulo: 'Navidad en la Quinta',
      subtitulo: 'Una semana de Navidad, con el día grande el día de Navidad.',
      diaGrandeAviso: '¡Hoy es día de Navidad! Los premios cuentan el doble.',
      tarefaFeitaHoje: 'ya hecha hoy',
      modoTesteAviso: '(Modo de prueba: no se ha guardado nada.)',
      btnConsoada: 'La Consoada',
      btnDoces: 'Dulces de la Quinta',
      btnBoloRei: 'El Bolo-Rei',
      btnVoltar: 'Volver',

      consoadaTitulo: 'La Consoada en la Quinta',
      consoadaJaFeitaHoje: 'Ya has puesto la mesa hoy. La consoada de mañana, mañana.',
      consoadaSubtitulo: 'El Fygmo y el Fygmo II quieren ayudar con la cena',
      consoadaCenas: [
        { situacao: 'El bacalao está en remojo desde ayer. El Fygmo se asoma al barreño y anuncia que hay que probar el agua, por seguridad.', opcoes: ['Dejarle probar solo un sorbo, por cortesía', 'Cambiar el agua y tapar bien el barreño', 'Explicarle la historia del bacalao seco'], correta: 1 },
        { situacao: 'El Fygmo II cuenta las sillas de la consoada tres veces y asegura que falta una. La suya, claro, y a ser posible junto a las rabanadas.', opcoes: ['Ponerle un plato al final, lejos de los dulces', 'Darle la silla junto a las rabanadas, que es Navidad', 'Contar todas las sillas con él por cuarta vez'], correta: 0 },
        { situacao: 'En el belén hay un buey, una vaca y un animal rosa que ayer no estaba. Respira despacio y mira hacia la cocina.', opcoes: ['Ponerle una estrella al lado, que queda bonito', 'Llevar todo el belén lejos de la cocina', 'Contar los animales y sacar al que sobra'], correta: 2 },
        { situacao: 'Los dos cerdos se ofrecen a coger las coles de la consoada. Vuelven con seis hojas, todas mordidas en la punta, y muy satisfechos.', opcoes: ['Ir a la huerta con el Chizo a por las coles', 'Darles las gracias y cocer las hojas tal cual', 'Mandarlos otra vez a la huerta, con una cesta'], correta: 0 },
        { situacao: 'La familia sale hacia la Misa del Gallo. El Fygmo y el Fygmo II se quedan en la puerta y dicen, muy solemnes, que cuidarán la casa.', opcoes: ['Aceptar y dejar las rabanadas a la vista', 'Pedirles que vigilen la mesa hasta la vuelta', 'Cerrar la cocina y llevarse la llave'], correta: 2 },
        { situacao: 'El Fygmo II se ofrece a pelar las patatas. Al cabo de un cuarto de hora hay una patata pelada y tres desaparecidas.', opcoes: ['Darle mejor las servilletas para doblar', 'Dejarle seguir, que así va cogiendo práctica', 'Contar las patatas y esperar que vuelvan'], correta: 0 },
        { situacao: 'Las rabanadas se enfrían en el alféizar. Fuera, el Fygmo arrima un cajón a la pared y sube con toda la calma del mundo.', opcoes: ['Abrir bien la ventana para darle las buenas noches', 'Meter las rabanadas y poner al Chizo de guardia', 'Apartar el cajón mientras él todavía va subiendo'], correta: 1 }
      ],
      consoadaVitoria: 'La mesa de la consoada queda puesta y a nadie se le ocurre contar las sillas. El YoshiCat se sienta, el Chizo se acomoda debajo de la mesa esperando lo que caiga, y la Quinta se vuelve más cálida.',
      consoadaDerrota: 'Esta vez los Fygmos fueron más rápidos y a la cocina le falta algo. La mesa se pone igual. No se perdió nada.',

      docesTitulo: 'Los Dulces de la Quinta',
      docesJaFeitaHoje: 'Ya has hecho dulces hoy. Los de mañana, para mañana.',
      docesFalta: 'Todavía faltan Gotas para los dulces. Junta más y vuelve.',
      docesSucesso: 'La cocina de la Quinta huele a Navidad: rabanadas dorándose, filhós creciendo. El Fygmo y el Fygmo II juran que solo pasaron por allí para "comprobar la calidad".',

      boloReiTitulo: 'El Bolo-Rei',
      boloReiSubtitulo: 'El Fygmo y el Fygmo II rondan el bizcocho',
      boloReiJaFeitaHoje: 'Hoy el bolo-rei ya ha sido defendido. Mañana hay otra ronda.',
      boloReiCenas: [
        { situacao: 'El bolo-rei se enfría en la mesa de la consoada. El Fygmo y el Fygmo II lo contemplan con el respeto de quien ya ha elegido su porción.', opcoes: ['Pedirles que esperen a la medianoche, como manda la tradición', 'Tapar el bolo con un paño y dejar al Chizo vigilando', 'Servir ya una porción grande a cada uno, para cerrar el asunto'], correta: 1 },
        { situacao: 'El Fygmo II se sube a una silla y estira el hocico hacia el bolo-rei, con aire de quien solo viene a ver si está bien cocido.', opcoes: ['Poner el bolo encima del armario, donde la silla no llega', 'Explicarle que el bolo-rei es solo después de la Misa del Gallo', 'Apartar la silla despacio, con él todavía allí arriba'], correta: 0 },
        { situacao: 'El Fygmo da conversación sobre el precio del bacalao mientras el Fygmo II rodea la mesa de puntillas, rumbo al bolo.', opcoes: ['Responder con paciencia, que el bacalao es cosa seria', 'Esconder el bolo bajo el abrigo y marcharse con disimulo', 'Llamar al Chizo para que cuide del bolo y de la mesa'], correta: 2 },
        { situacao: 'El Fygmo II aparece con el haba en la pata y anuncia que, por eso, el próximo bolo-rei es todo suyo.', opcoes: ['Felicitarle y entregarle el bolo entero', 'Recordarle que quien tiene el haba paga', 'Esconder el haba dentro de otra porción nueva'], correta: 1 },
        { situacao: 'El bolo-rei acaba de salir del horno y se enfría en el alféizar. Abajo, el Fygmo ya ha apoyado una escalera en la pared.', opcoes: ['Meter el bolo en casa y cerrar la ventana', 'Quitar la escalera y dejar el bolo donde está', 'Pedirle al Fygmo que sujete bien la escalera'], correta: 0 },
        { situacao: 'El Fygmo propone cortar el bolo-rei en tres porciones: una para él, otra para el Fygmo II y otra para toda la familia.', opcoes: ['Aceptar, que sus cuentas son originales', 'Cortar solo dos porciones, una para cada uno', 'Cortar porciones iguales para todo el mundo'], correta: 2 },
        { situacao: 'El bolo-rei llega a la mesa sin una sola fruta confitada. El Fygmo y el Fygmo II tienen el hocico verde y rojo.', opcoes: ['Preguntarle al Chizo si ha visto algo', 'Elogiarles los colores y servir el bolo así', 'Pedirles las frutas de vuelta, una a una'], correta: 2 }
      ],
      boloReiVitoria: 'El bolo-rei queda a salvo. El Fygmo y el Fygmo II miran las migas que no hay, suspiran y prometen portarse bien hasta el Día de Reyes.',
      boloReiDerrota: 'Demasiado tarde: el Fygmo y el Fygmo II ya van camino del monte, una porción cada uno. Quien encuentre el haba paga el próximo bolo-rei. No se perdió nada.'
    },
    fr: {
      faixa: 'C’est Noël à la Quinta !',
      titulo: 'Noël à la Quinta',
      subtitulo: 'Une semaine de Noël, avec le grand jour le jour de Noël.',
      diaGrandeAviso: 'Aujourd’hui, c’est Noël ! Les récompenses comptent double.',
      tarefaFeitaHoje: 'déjà faite aujourd’hui',
      modoTesteAviso: '(Mode test : rien n’a été enregistré.)',
      btnConsoada: 'La Consoada',
      btnDoces: 'Douceurs de la Quinta',
      btnBoloRei: 'Le Bolo-Rei',
      btnVoltar: 'Retour',

      consoadaTitulo: 'La Consoada à la Quinta',
      consoadaJaFeitaHoje: 'Tu as déjà mis la table aujourd’hui. La consoada de demain, ce sera demain.',
      consoadaSubtitulo: 'Fygmo et Fygmo II veulent aider pour le réveillon',
      consoadaCenas: [
        { situacao: 'La morue trempe depuis hier. Fygmo se penche sur la bassine et annonce que l’eau doit être goûtée, par sécurité.', opcoes: ['Le laisser goûter une seule gorgée, par politesse', 'Changer l’eau et bien couvrir la bassine', 'Lui raconter l’histoire de la morue séchée'], correta: 1 },
        { situacao: 'Fygmo II compte les chaises de la consoada trois fois et assure qu’il en manque une. La sienne, bien sûr, et de préférence à côté des rabanadas.', opcoes: ['Lui mettre une assiette au bout de la table, loin des sucreries', 'Lui donner la chaise près des rabanadas, c’est Noël', 'Compter les chaises avec lui une quatrième fois'], correta: 0 },
        { situacao: 'Dans la crèche, il y a un bœuf, une vache et un animal rose qui n’y était pas hier. Il respire doucement et fait face à la cuisine.', opcoes: ['Lui ajouter une étoile, ça fera joli', 'Déplacer toute la crèche loin de la cuisine', 'Compter les bêtes et faire sortir celle qui est en trop'], correta: 2 },
        { situacao: 'Les deux cochons proposent d’aller cueillir les choux de la consoada. Ils reviennent avec six feuilles, toutes mordillées au bout, l’air très content.', opcoes: ['Aller au potager avec Chizo et choisir les choux', 'Les remercier beaucoup et cuire les feuilles telles quelles', 'Les renvoyer, cette fois avec un panier'], correta: 0 },
        { situacao: 'La famille part pour la Messe de Minuit. Fygmo et Fygmo II restent à la porte et disent, très solennellement, qu’ils gardent la maison.', opcoes: ['Accepter et leur laisser les rabanadas bien en vue', 'Leur demander de garder la table jusqu’au retour', 'Fermer la cuisine et emporter la clé dans la poche'], correta: 2 },
        { situacao: 'Fygmo II propose d’éplucher les pommes de terre. Au bout d’un quart d’heure, il y a une pomme de terre épluchée et trois disparues.', opcoes: ['Lui donner plutôt les serviettes à plier', 'Le laisser continuer, il prend de l’expérience', 'Compter les pommes de terre et attendre qu’elles reviennent'], correta: 0 },
        { situacao: 'Les rabanadas refroidissent sur le rebord de la fenêtre. Dehors, Fygmo appuie une caisse contre le mur et monte avec un calme olympien.', opcoes: ['Ouvrir grand la fenêtre pour lui souhaiter bonne nuit', 'Mettre les rabanadas sur la table et Chizo à la fenêtre', 'Déplacer la caisse pendant qu’il monte'], correta: 1 }
      ],
      consoadaVitoria: 'La table de la consoada est dressée et personne ne pense à compter les chaises. YoshiCat s’assoit, Chizo s’installe sous la table en attendant ce qui tombera, et la Quinta se réchauffe.',
      consoadaDerrota: 'Cette fois, les Fygmos ont été plus rapides et il manque un peu quelque chose dans la cuisine. La table se dresse quand même. Rien n’est perdu.',

      docesTitulo: 'Les Douceurs de la Quinta',
      docesJaFeitaHoje: 'Tu as déjà fait des douceurs aujourd’hui. Celles de demain, ce sera demain.',
      docesFalta: 'Il manque encore des Gouttes pour les douceurs. Rassemble-en plus et reviens.',
      docesSucesso: 'La cuisine de la Quinta sent Noël : des rabanadas qui dorent, des filhós qui lèvent. Fygmo et Fygmo II jurent qu’ils ne sont passés par là que pour « goûter la qualité ».',

      boloReiTitulo: 'Le Bolo-Rei',
      boloReiSubtitulo: 'Fygmo et Fygmo II rôdent autour du gâteau',
      boloReiJaFeitaHoje: 'Aujourd’hui, le bolo-rei a déjà été défendu. Demain, il y a une autre ronde.',
      boloReiCenas: [
        { situacao: 'Le bolo-rei refroidit sur la table de la consoada. Fygmo et Fygmo II le contemplent avec le respect de ceux qui ont déjà choisi leur part.', opcoes: ['Leur demander d’attendre minuit, comme le veut la tradition', 'Couvrir le gâteau d’un linge et laisser Chizo le surveiller', 'Servir tout de suite une grosse part à chacun, pour clore l’affaire'], correta: 1 },
        { situacao: 'Fygmo II monte sur une chaise et tend le groin vers le bolo-rei, l’air de venir seulement vérifier s’il est bien cuit.', opcoes: ['Poser le gâteau sur l’armoire, là où la chaise n’arrive pas', 'Lui expliquer que le bolo-rei, c’est seulement après la Messe de Minuit', 'Éloigner doucement la chaise avec lui encore dessus'], correta: 0 },
        { situacao: 'Fygmo lance la conversation sur le prix de la morue pendant que Fygmo II contourne la table, sur la pointe des pattes, en direction du gâteau.', opcoes: ['Répondre avec patience, la morue est une affaire sérieuse', 'Cacher le gâteau sous le manteau et filer discrètement', 'Appeler Chizo pour garder le gâteau et toute la table'], correta: 2 },
        { situacao: 'Fygmo II arrive avec la fève dans la patte et annonce que, du coup, le prochain bolo-rei est tout à lui.', opcoes: ['Le féliciter et lui donner le bolo-rei entier, bien sûr', 'Lui rappeler que celui qui a la fève paie le gâteau', 'Cacher la fève dans une nouvelle part'], correta: 1 },
        { situacao: 'Le bolo-rei vient de sortir du four et refroidit sur le rebord de la fenêtre. En bas, Fygmo a déjà appuyé une échelle contre le mur.', opcoes: ['Rentrer le gâteau et fermer la fenêtre', 'Lui retirer l’échelle et laisser le gâteau où il est', 'Demander à Fygmo de bien tenir l’échelle'], correta: 0 },
        { situacao: 'Fygmo propose de couper le bolo-rei en trois parts : une pour lui, une pour Fygmo II et une pour toute la famille.', opcoes: ['Accepter, ses mathématiques sont originales', 'Ne couper que deux parts et leur en donner une à chacun', 'Couper des parts égales pour tout le monde'], correta: 2 },
        { situacao: 'Le bolo-rei arrive à table sans un seul fruit confit. Fygmo et Fygmo II ont le groin vert et rouge.', opcoes: ['Demander à Chizo s’il a vu quelque chose', 'Les féliciter pour leurs couleurs et servir le gâteau tel quel', 'Leur demander de rendre les fruits, un par un'], correta: 2 }
      ],
      boloReiVitoria: 'Le bolo-rei est sauf. Fygmo et Fygmo II regardent les miettes qui n’existent pas, soupirent et promettent d’être sages jusqu’au jour des Rois.',
      boloReiDerrota: 'Trop tard : Fygmo et Fygmo II sont déjà en route vers le bois, une part chacun. Celui qui trouvera la fève paiera le prochain bolo-rei. Rien n’est perdu.'
    },
    de: {
      faixa: 'Es ist Weihnachten auf der Quinta!',
      titulo: 'Weihnachten auf der Quinta',
      subtitulo: 'Eine Weihnachtswoche, mit dem großen Tag am Weihnachtstag.',
      diaGrandeAviso: 'Heute ist Weihnachten! Die Belohnungen zählen doppelt.',
      tarefaFeitaHoje: 'heute schon erledigt',
      modoTesteAviso: '(Testmodus: Es wurde nichts gespeichert.)',
      btnConsoada: 'Die Consoada',
      btnDoces: 'Süßes von der Quinta',
      btnBoloRei: 'Der Bolo-Rei',
      btnVoltar: 'Zurück',

      consoadaTitulo: 'Die Consoada auf der Quinta',
      consoadaJaFeitaHoje: 'Du hast heute schon den Tisch gedeckt. Die Consoada von morgen gibt es morgen.',
      consoadaSubtitulo: 'Fygmo und Fygmo II wollen beim Heiligabend helfen',
      consoadaCenas: [
        { situacao: 'Der Stockfisch weicht seit gestern ein. Fygmo beugt sich über die Schüssel und verkündet, das Wasser müsse zur Sicherheit probiert werden.', opcoes: ['Ihn aus Höflichkeit nur einen einzigen Schluck probieren lassen', 'Das Wasser wechseln und die Schüssel gut zudecken', 'Ihm die Geschichte vom getrockneten Stockfisch erzählen'], correta: 1 },
        { situacao: 'Fygmo II zählt die Stühle der Consoada dreimal und versichert, dass einer fehlt. Seiner natürlich, und am liebsten neben den Rabanadas.', opcoes: ['Ihm einen Teller am Ende des Tisches hinstellen, weit weg vom Süßen', 'Ihm den Stuhl bei den Rabanadas geben, es ist Weihnachten', 'Die Stühle ein viertes Mal mit ihm zusammen zählen'], correta: 0 },
        { situacao: 'In der Krippe stehen ein Ochse, eine Kuh und ein rosa Tier, das gestern noch nicht da war. Es atmet leise und schaut zur Küche.', opcoes: ['Ihm einen Stern dazustellen, das sieht hübsch aus', 'Die ganze Krippe weit weg von der Küche verschieben', 'Die Tiere zählen und das überzählige hinausbringen'], correta: 2 },
        { situacao: 'Die beiden Schweine bieten an, den Kohl für die Consoada zu holen. Sie kommen mit sechs Blättern zurück, alle am Ende angeknabbert, und sehen sehr zufrieden aus.', opcoes: ['Mit Chizo in den Gemüsegarten gehen und den Kohl selbst aussuchen', 'Ihnen herzlich danken und die Blätter so kochen, wie sie sind', 'Sie noch einmal losschicken, diesmal mit einem Korb'], correta: 0 },
        { situacao: 'Die Familie bricht zur Christmette auf. Fygmo und Fygmo II bleiben an der Tür und sagen sehr feierlich, sie bewachten das Haus.', opcoes: ['Zustimmen und ihnen die Rabanadas gut sichtbar dalassen', 'Sie bitten, den Tisch bis zur Rückkehr zu bewachen', 'Die Küche abschließen und den Schlüssel in die Tasche stecken'], correta: 2 },
        { situacao: 'Fygmo II bietet an, die Kartoffeln zu schälen. Nach einer Viertelstunde gibt es eine geschälte Kartoffel und drei verschwundene.', opcoes: ['Ihm lieber die Servietten zum Falten geben', 'Ihn weitermachen lassen, er sammelt Erfahrung', 'Die Kartoffeln zählen und warten, bis sie zurückkommen'], correta: 0 },
        { situacao: 'Die Rabanadas kühlen auf dem Fensterbrett ab. Draußen lehnt Fygmo eine Kiste an die Wand und steigt mit olympischer Ruhe hinauf.', opcoes: ['Das Fenster weit öffnen, um ihm gute Nacht zu sagen', 'Die Rabanadas auf den Tisch stellen und Chizo ans Fenster', 'Die Kiste wegschieben, während er noch hinaufsteigt'], correta: 1 }
      ],
      consoadaVitoria: 'Der Tisch der Consoada ist gedeckt, und niemand denkt ans Stühlezählen. YoshiCat setzt sich, Chizo macht es sich unter dem Tisch bequem und wartet auf das, was herunterfällt, und die Quinta wird warm ums Herz.',
      consoadaDerrota: 'Diesmal waren die Fygmos schneller, und in der Küche fehlt ein bisschen etwas. Der Tisch wird trotzdem gedeckt. Nichts ist verloren.',

      docesTitulo: 'Das Süße von der Quinta',
      docesJaFeitaHoje: 'Du hast heute schon Süßes gemacht. Das von morgen gibt es morgen.',
      docesFalta: 'Für das Süße fehlen noch Tropfen. Sammle mehr und komm wieder.',
      docesSucesso: 'Die Küche der Quinta duftet nach Weihnachten: Rabanadas, die goldbraun werden, Filhós, die aufgehen. Fygmo und Fygmo II schwören, sie seien nur vorbeigekommen, um «die Qualität zu probieren».',

      boloReiTitulo: 'Der Bolo-Rei',
      boloReiSubtitulo: 'Fygmo und Fygmo II schleichen um den Kuchen',
      boloReiJaFeitaHoje: 'Heute wurde der Bolo-Rei schon verteidigt. Morgen gibt es eine neue Runde.',
      boloReiCenas: [
        { situacao: 'Der Bolo-Rei kühlt auf dem Tisch der Consoada ab. Fygmo und Fygmo II betrachten ihn mit dem Respekt von Leuten, die ihr Stück schon ausgesucht haben.', opcoes: ['Sie bitten, bis Mitternacht zu warten, wie es die Tradition will', 'Den Kuchen mit einem Tuch bedecken und Chizo aufpassen lassen', 'Jedem gleich ein großes Stück geben, um die Sache abzuschließen'], correta: 1 },
        { situacao: 'Fygmo II steigt auf einen Stuhl und streckt die Schnauze zum Bolo-Rei, als wolle er nur prüfen, ob er gut durchgebacken ist.', opcoes: ['Den Kuchen auf den Schrank stellen, wohin der Stuhl nicht reicht', 'Ihm erklären, dass der Bolo-Rei erst nach der Christmette gegessen wird', 'Den Stuhl behutsam wegschieben, während er noch darauf steht'], correta: 0 },
        { situacao: 'Fygmo beginnt ein Gespräch über den Preis des Stockfischs, während Fygmo II auf Zehenspitzen um den Tisch herum zum Kuchen schleicht.', opcoes: ['Geduldig antworten, Stockfisch ist eine ernste Sache', 'Den Kuchen unter dem Mantel verstecken und sich leise davonmachen', 'Chizo rufen, damit er den Kuchen und den ganzen Tisch bewacht'], correta: 2 },
        { situacao: 'Fygmo II kommt mit der Bohne in der Pfote an und verkündet, damit gehöre ihm der nächste Bolo-Rei ganz allein.', opcoes: ['Ihm gratulieren und ihm natürlich den ganzen Bolo-Rei geben', 'Ihn daran erinnern, dass der, der die Bohne findet, den Kuchen bezahlt', 'Die Bohne in einem neuen Stück verstecken'], correta: 1 },
        { situacao: 'Der Bolo-Rei ist gerade aus dem Ofen gekommen und kühlt auf dem Fensterbrett ab. Unten hat Fygmo schon eine Leiter an die Wand gelehnt.', opcoes: ['Den Kuchen hineinholen und das Fenster schließen', 'Ihm die Leiter wegnehmen und den Kuchen dort lassen, wo er ist', 'Fygmo bitten, die Leiter gut festzuhalten'], correta: 0 },
        { situacao: 'Fygmo schlägt vor, den Bolo-Rei in drei Stücke zu teilen: eins für ihn, eins für Fygmo II und eins für die ganze Familie.', opcoes: ['Zustimmen, seine Mathematik ist originell', 'Nur zwei Stücke schneiden und jedem eins geben', 'Gleich große Stücke für alle schneiden'], correta: 2 },
        { situacao: 'Der Bolo-Rei kommt ohne eine einzige kandierte Frucht auf den Tisch. Fygmo und Fygmo II haben grün-rote Schnauzen.', opcoes: ['Chizo fragen, ob er etwas gesehen hat', 'Ihnen zu ihren Farben gratulieren und den Kuchen so servieren', 'Sie bitten, die Früchte zurückzugeben, eine nach der anderen'], correta: 2 }
      ],
      boloReiVitoria: 'Der Bolo-Rei ist gerettet. Fygmo und Fygmo II betrachten die Krümel, die es nicht gibt, seufzen und versprechen, bis zum Dreikönigstag brav zu sein.',
      boloReiDerrota: 'Zu spät: Fygmo und Fygmo II sind schon auf dem Weg in den Wald, jeder mit einem Stück. Wer die Bohne findet, zahlt den nächsten Bolo-Rei. Nichts ist verloren.'
    },
    it: {
      faixa: 'È Natale alla Quinta!',
      titulo: 'Natale alla Quinta',
      subtitulo: 'Una settimana di Natale, con il giorno grande il giorno di Natale.',
      diaGrandeAviso: 'Oggi è Natale! I premi valgono il doppio.',
      tarefaFeitaHoje: 'già fatta oggi',
      modoTesteAviso: '(Modalità di prova: non è stato salvato nulla.)',
      btnConsoada: 'La Consoada',
      btnDoces: 'Dolci della Quinta',
      btnBoloRei: 'Il Bolo-Rei',
      btnVoltar: 'Indietro',

      consoadaTitulo: 'La Consoada alla Quinta',
      consoadaJaFeitaHoje: 'Hai già apparecchiato oggi. La consoada di domani sarà domani.',
      consoadaSubtitulo: 'Fygmo e Fygmo II vogliono aiutare per la Vigilia',
      consoadaCenas: [
        { situacao: 'Il baccalà è in ammollo da ieri. Fygmo si china sulla bacinella e annuncia che l’acqua va assaggiata, per sicurezza.', opcoes: ['Lasciargli assaggiare un solo sorso, per cortesia', 'Cambiare l’acqua e coprire bene la bacinella', 'Raccontargli la storia del baccalà essiccato'], correta: 1 },
        { situacao: 'Fygmo II conta tre volte le sedie della consoada e assicura che ne manca una. La sua, naturalmente, e preferibilmente accanto alle rabanadas.', opcoes: ['Mettergli un piatto in fondo al tavolo, lontano dai dolci', 'Dargli la sedia vicino alle rabanadas, è Natale', 'Contare le sedie con lui una quarta volta'], correta: 0 },
        { situacao: 'Nel presepe ci sono un bue, una mucca e un animale rosa che ieri non c’era. Respira piano e guarda verso la cucina.', opcoes: ['Aggiungergli una stella, starà bene', 'Spostare tutto il presepe lontano dalla cucina', 'Contare gli animali e far uscire quello di troppo'], correta: 2 },
        { situacao: 'I due maiali si offrono di andare a prendere i cavoli per la consoada. Tornano con sei foglie, tutte mordicchiate in punta, molto soddisfatti.', opcoes: ['Andare nell’orto con Chizo e scegliere i cavoli', 'Ringraziarli molto e cuocere le foglie così come sono', 'Rimandarli, stavolta con un cesto'], correta: 0 },
        { situacao: 'La famiglia parte per la Messa di Mezzanotte. Fygmo e Fygmo II restano alla porta e dicono, molto solennemente, che fanno la guardia alla casa.', opcoes: ['Accettare e lasciare le rabanadas bene in vista', 'Chiedere loro di sorvegliare la tavola fino al ritorno', 'Chiudere la cucina e portarsi via la chiave in tasca'], correta: 2 },
        { situacao: 'Fygmo II si offre di sbucciare le patate. Dopo un quarto d’ora c’è una patata sbucciata e tre sparite.', opcoes: ['Dargli invece i tovaglioli da piegare', 'Lasciarlo continuare, si sta facendo esperienza', 'Contare le patate e aspettare che tornino'], correta: 0 },
        { situacao: 'Le rabanadas si raffreddano sul davanzale. Fuori, Fygmo appoggia una cassa al muro e ci sale con calma olimpica.', opcoes: ['Aprire bene la finestra per dargli la buonanotte', 'Mettere le rabanadas sul tavolo e Chizo alla finestra', 'Spostare la cassa mentre lui sale'], correta: 1 }
      ],
      consoadaVitoria: 'La tavola della consoada è apparecchiata e nessuno pensa a contare le sedie. YoshiCat si siede, Chizo si sistema sotto la tavola in attesa di ciò che cadrà, e la Quinta si scalda.',
      consoadaDerrota: 'Stavolta i Fygmo sono stati più veloci e in cucina manca qualcosa. La tavola si apparecchia comunque. Non si è perso nulla.',

      docesTitulo: 'I Dolci della Quinta',
      docesJaFeitaHoje: 'Hai già fatto i dolci oggi. Quelli di domani saranno domani.',
      docesFalta: 'Per i dolci mancano ancora Gocce. Mettine insieme di più e torna.',
      docesSucesso: 'La cucina della Quinta sa di Natale: rabanadas che dorano, filhós che lievitano. Fygmo e Fygmo II giurano di essere passati di lì solo per «assaggiare la qualità».',

      boloReiTitulo: 'Il Bolo-Rei',
      boloReiSubtitulo: 'Fygmo e Fygmo II si aggirano intorno al dolce',
      boloReiJaFeitaHoje: 'Oggi il bolo-rei è già stato difeso. Domani c’è un altro giro.',
      boloReiCenas: [
        { situacao: 'Il bolo-rei si raffredda sul tavolo della consoada. Fygmo e Fygmo II lo guardano con il rispetto di chi ha già scelto la propria fetta.', opcoes: ['Chiedere loro di aspettare la mezzanotte, come vuole la tradizione', 'Coprire il dolce con un panno e lasciare che Chizo lo sorvegli', 'Servire subito una fetta grossa a ciascuno, per chiudere la questione'], correta: 1 },
        { situacao: 'Fygmo II sale su una sedia e allunga il muso verso il bolo-rei, con l’aria di chi viene solo a controllare se è ben cotto.', opcoes: ['Mettere il dolce sull’armadio, dove la sedia non arriva', 'Spiegargli che il bolo-rei si mangia solo dopo la Messa di Mezzanotte', 'Allontanare piano la sedia con lui ancora sopra'], correta: 0 },
        { situacao: 'Fygmo attacca discorso sul prezzo del baccalà mentre Fygmo II aggira il tavolo in punta di zampe, in direzione del dolce.', opcoes: ['Rispondere con pazienza, il baccalà è una cosa seria', 'Nascondere il dolce sotto il cappotto e svignarsela con discrezione', 'Chiamare Chizo a fare la guardia al dolce e a tutta la tavola'], correta: 2 },
        { situacao: 'Fygmo II arriva con la fava in zampa e annuncia che, a questo punto, il prossimo bolo-rei è tutto suo.', opcoes: ['Congratularsi e dargli l’intero bolo-rei, naturalmente', 'Ricordargli che chi trova la fava paga il dolce', 'Nascondere la fava in un’altra fetta'], correta: 1 },
        { situacao: 'Il bolo-rei è appena uscito dal forno e si raffredda sul davanzale. Giù in strada, Fygmo ha già appoggiato una scala al muro.', opcoes: ['Portare dentro il dolce e chiudere la finestra', 'Togliergli la scala e lasciare il dolce dov’è', 'Chiedere a Fygmo di tenere bene ferma la scala'], correta: 0 },
        { situacao: 'Fygmo propone di tagliare il bolo-rei in tre parti: una per lui, una per Fygmo II e una per tutta la famiglia.', opcoes: ['Accettare, la sua matematica è originale', 'Tagliare solo due parti e darne una per ciascuno', 'Tagliare parti uguali per tutti'], correta: 2 },
        { situacao: 'Il bolo-rei arriva in tavola senza un solo frutto candito. Fygmo e Fygmo II hanno il muso verde e rosso.', opcoes: ['Chiedere a Chizo se ha visto qualcosa', 'Complimentarsi per i loro colori e servire il dolce così com’è', 'Chiedere loro di restituire i frutti, uno per uno'], correta: 2 }
      ],
      boloReiVitoria: 'Il bolo-rei è salvo. Fygmo e Fygmo II guardano le briciole che non ci sono, sospirano e promettono di fare i bravi fino al giorno dei Re.',
      boloReiDerrota: 'Troppo tardi: Fygmo e Fygmo II sono già in cammino verso il bosco, una fetta a testa. Chi troverà la fava pagherà il prossimo bolo-rei. Non si è perso nulla.'
    },
    uk: {
      faixa: 'У Quinta Різдво!',
      titulo: 'Різдво в Quinta',
      subtitulo: 'Різдвяний тиждень, а головний день — саме Різдво.',
      diaGrandeAviso: 'Сьогодні Різдво! Нагороди подвоюються.',
      tarefaFeitaHoje: 'сьогодні вже зроблено',
      modoTesteAviso: '(Тестовий режим: нічого не збережено.)',
      btnConsoada: 'Consoada',
      btnDoces: 'Солодощі Quinta',
      btnBoloRei: 'Bolo-Rei',
      btnVoltar: 'Назад',

      consoadaTitulo: 'Consoada в Quinta',
      consoadaJaFeitaHoje: 'Сьогодні стіл уже накрито. Завтрашня Consoada — лише завтра.',
      consoadaSubtitulo: 'Fygmo і Fygmo II хочуть допомогти з вечерею',
      consoadaCenas: [
        { situacao: 'Тріска вимочується з учорашнього дня. Fygmo схиляється над мискою й оголошує, що воду треба скуштувати, про всяк випадок.', opcoes: ['Дозволити йому лише ковток, із ввічливості', 'Змінити воду й добре накрити миску', 'Розповісти йому історію сушеної тріски'], correta: 1 },
        { situacao: 'Fygmo II тричі перераховує стільці для Consoada й запевняє, що одного бракує. Його власного, звісно, і бажано біля rabanadas.', opcoes: ['Поставити йому тарілку в кінці столу, подалі від солодощів', 'Дати йому стілець біля rabanadas, бо ж Різдво', 'Перерахувати стільці з ним учетверте'], correta: 0 },
        { situacao: 'У вертепі є віл, корова і рожева тварина, якої вчора там не було. Вона повільно дихає й дивиться в бік кухні.', opcoes: ['Додати їй зірку, бо так гарно', 'Перенести весь вертеп подалі від кухні', 'Порахувати тварин і вивести зайву'], correta: 2 },
        { situacao: 'Дві свині зголошуються нарвати капусти для Consoada. Повертаються із шістьма листками, кожен надкушений на кінчику, і з дуже задоволеним виглядом.', opcoes: ['Піти на город із Chizo й самому вибрати капусту', 'Щиро подякувати й зварити листя як є', 'Послати їх ще раз, тепер із кошиком'], correta: 0 },
        { situacao: 'Родина йде на нічну різдвяну месу. Fygmo і Fygmo II лишаються біля дверей і дуже урочисто кажуть, що доглянуть дім.', opcoes: ['Погодитися й лишити rabanadas на видноті', 'Попросити їх стерегти стіл до повернення', 'Зачинити кухню й забрати ключ у кишені'], correta: 2 },
        { situacao: 'Fygmo II зголошується почистити картоплю. За чверть години є одна почищена картоплина і три зниклі.', opcoes: ['Краще дати йому складати серветки', 'Нехай чистить далі, набирається досвіду', 'Порахувати картоплю й чекати, поки повернеться'], correta: 0 },
        { situacao: 'Rabanadas холонуть на підвіконні. Надворі Fygmo притуляє до стіни ящик і з цілковитим спокоєм вилазить нагору.', opcoes: ['Широко відчинити вікно й побажати йому доброї ночі', 'Поставити rabanadas на стіл, а Chizo — біля вікна', 'Пересунути ящик, поки він лізе'], correta: 1 }
      ],
      consoadaVitoria: 'Стіл для Consoada накрито, і ніхто не згадує про лік стільців. YoshiCat сідає, Chizo вмощується під столом, чекаючи, що впаде, і в Quinta стає тепліше.',
      consoadaDerrota: 'Цього разу Fygmo і Fygmo II виявилися спритнішими, і на кухні дечого поменшало. Стіл однаково накривають. Нічого не втрачено.',

      docesTitulo: 'Солодощі Quinta',
      docesJaFeitaHoje: 'Сьогодні солодощі вже зроблено. Завтрашні — завтра.',
      docesFalta: 'Для солодощів ще бракує Крапель. Збери більше й повертайся.',
      docesSucesso: 'Кухня Quinta пахне Різдвом: rabanadas підрум’янюються, filhós підходять. Fygmo і Fygmo II клянуться, що лише проходили повз, щоб «перевірити якість».',

      boloReiTitulo: 'Bolo-Rei',
      boloReiSubtitulo: 'Fygmo і Fygmo II кружляють довкола пирога',
      boloReiJaFeitaHoje: 'Сьогодні Bolo-Rei вже захищено. Завтра буде новий раунд.',
      boloReiCenas: [
        { situacao: 'Bolo-Rei холоне на столі для Consoada. Fygmo і Fygmo II споглядають його з повагою тих, хто вже вибрав собі шматок.', opcoes: ['Попросити їх дочекатися півночі, як велить традиція', 'Накрити пиріг рушником і лишити Chizo вартувати', 'Одразу дати кожному великий шматок, щоб закрити питання'], correta: 1 },
        { situacao: 'Fygmo II вилазить на стілець і тягне рильце до Bolo-Rei з виглядом того, хто лише перевіряє, чи добре він випікся.', opcoes: ['Поставити пиріг на шафу, куди зі стільця не дістати', 'Пояснити йому, що Bolo-Rei їдять лише після нічної меси', 'Тихенько відсунути стілець, поки він на ньому стоїть'], correta: 0 },
        { situacao: 'Fygmo заводить розмову про ціну тріски, а Fygmo II тим часом навшпиньки обходить стіл, прямуючи до пирога.', opcoes: ['Терпляче відповідати, бо тріска — справа серйозна', 'Сховати пиріг під куртку й тихенько вийти', 'Покликати Chizo, щоб стеріг пиріг і весь стіл'], correta: 2 },
        { situacao: 'Fygmo II з’являється з бобом у ратиці й оголошує, що через це наступний Bolo-Rei увесь його.', opcoes: ['Привітати його й віддати весь Bolo-Rei, звісно', 'Нагадати йому, що хто знайшов біб, той купує пиріг', 'Сховати біб у новий шматок'], correta: 1 },
        { situacao: 'Bolo-Rei щойно з печі й холоне на підвіконні. Унизу Fygmo вже приставив до стіни драбину.', opcoes: ['Занести пиріг досередини й зачинити вікно', 'Забрати в нього драбину й лишити пиріг, де є', 'Попросити Fygmo міцно тримати драбину'], correta: 0 },
        { situacao: 'Fygmo пропонує розрізати Bolo-Rei на три шматки: один йому, один для Fygmo II і один для всієї родини.', opcoes: ['Погодитися, бо його математика оригінальна', 'Відрізати лише два шматки й дати їм по одному', 'Порізати рівні шматки для всіх'], correta: 2 },
        { situacao: 'Bolo-Rei прибуває на стіл без жодного цукату. У Fygmo і Fygmo II зелені й червоні рильця.', opcoes: ['Спитати Chizo, чи він щось бачив', 'Похвалити їхні кольори й подати пиріг як є', 'Попросити повернути цукати, один за одним'], correta: 2 }
      ],
      boloReiVitoria: 'Bolo-Rei у безпеці. Fygmo і Fygmo II дивляться на крихти, яких немає, зітхають і обіцяють поводитися чемно до Дня Трьох Царів.',
      boloReiDerrota: 'Запізно: Fygmo і Fygmo II вже прямують до лісу, кожен зі шматком. Хто знайде біб, той купує наступний Bolo-Rei. Нічого не втрачено.'
    },
    ru: {
      faixa: 'В Усадьбе Рождество!',
      titulo: 'Рождество в Усадьбе',
      subtitulo: 'Рождественская неделя, а главный день приходится на само Рождество.',
      diaGrandeAviso: 'Сегодня Рождество! Награды удваиваются.',
      tarefaFeitaHoje: 'сегодня уже сделано',
      modoTesteAviso: '(Тестовый режим: ничего не сохранено.)',
      btnConsoada: 'Консоада',
      btnDoces: 'Сладости Усадьбы',
      btnBoloRei: 'Болу-Рей',
      btnVoltar: 'Назад',

      consoadaTitulo: 'Консоада в Усадьбе',
      consoadaJaFeitaHoje: 'Сегодня стол уже накрыт. Завтрашнюю консоаду накроем завтра.',
      consoadaSubtitulo: 'Fygmo и Fygmo II хотят помочь с ужином',
      consoadaCenas: [
        { situacao: 'Треска вымачивается со вчерашнего дня. Fygmo склоняется над тазом и объявляет, что воду нужно попробовать, на всякий случай.', opcoes: ['Дать ему отпить только глоточек, из вежливости', 'Сменить воду и плотно накрыть таз', 'Рассказать ему историю сушёной трески'], correta: 1 },
        { situacao: 'Fygmo II трижды пересчитывает стулья для консоады и уверяет, что одного не хватает. Его собственного, конечно, и желательно рядом с рабанадаш.', opcoes: ['Поставить ему тарелку в конце стола, подальше от сладкого', 'Дать ему стул рядом с рабанадаш: Рождество же', 'Пересчитать с ним стулья в четвёртый раз'], correta: 0 },
        { situacao: 'В рождественском вертепе бык, корова и какое-то розовое животное, которого вчера там не было. Оно медленно дышит и смотрит в сторону кухни.', opcoes: ['Добавить ему звезду: так красивее', 'Перенести весь вертеп подальше от кухни', 'Пересчитать зверей и попросить лишнего выйти'], correta: 2 },
        { situacao: 'Обе свиньи вызываются нарвать капусты к консоаде. Они возвращаются с шестью листьями, надкушенными с краю, и с очень довольным видом.', opcoes: ['Сходить в огород с Chizo и выбрать капусту', 'Горячо поблагодарить и сварить листья как есть', 'Отправить их снова, теперь с корзиной'], correta: 0 },
        { situacao: 'Семья уходит на Полуночную мессу. Fygmo и Fygmo II остаются у двери и очень торжественно объявляют, что присмотрят за домом.', opcoes: ['Согласиться и оставить рабанадаш на виду', 'Попросить их стеречь стол до возвращения', 'Закрыть кухню и унести ключ в кармане'], correta: 2 },
        { situacao: 'Fygmo II вызывается почистить картошку. Через четверть часа одна картофелина почищена, а три пропали.', opcoes: ['Лучше дать ему сложить салфетки', 'Пусть продолжает: так набирается опыта', 'Пересчитать картошку и ждать, когда пропавшие вернутся'], correta: 0 },
        { situacao: 'Рабанадаш остывают на подоконнике. Снаружи Fygmo приставляет к стене ящик и с величайшим спокойствием забирается на него.', opcoes: ['Распахнуть окно и пожелать ему доброй ночи', 'Переставить рабанадаш на стол и посадить Chizo у окна', 'Передвинуть ящик, пока он лезет'], correta: 1 }
      ],
      consoadaVitoria: 'Стол для консоады накрыт, и никто уже не вспоминает про стулья. YoshiCat садится, Chizo устраивается под столом и ждёт, не упадёт ли что-нибудь, а в Усадьбе становится теплее.',
      consoadaDerrota: 'На этот раз оба Fygmo оказались проворнее, и на кухне чего-то стало меньше. Стол всё равно накрывается. Ничего не потеряно.',

      docesTitulo: 'Сладости Усадьбы',
      docesJaFeitaHoje: 'Сегодня сладости уже приготовлены. Новые будут завтра.',
      docesFalta: 'Для сладостей ещё не хватает капель. Собери ещё и возвращайся.',
      docesSucesso: 'Кухня Усадьбы пахнет Рождеством: рабанадаш румянятся, фильош поднимаются. Fygmo и Fygmo II клянутся, что просто проходили мимо, чтобы «проверить качество».',

      boloReiTitulo: 'Болу-Рей',
      boloReiSubtitulo: 'Fygmo и Fygmo II кружат вокруг пирога',
      boloReiJaFeitaHoje: 'Сегодня болу-рей уже защищён. Завтра будет новый обход.',
      boloReiCenas: [
        { situacao: 'Болу-рей остывает на столе для консоады. Fygmo и Fygmo II созерцают его с почтением тех, кто уже выбрал себе кусок.', opcoes: ['Попросить их дождаться полуночи, как велит традиция', 'Накрыть пирог полотенцем и оставить Chizo сторожить', 'Сразу подать каждому по большому куску, чтобы закрыть вопрос'], correta: 1 },
        { situacao: 'Fygmo II забирается на стул и тянет пятачок к болу-рей с видом того, кто просто пришёл проверить, хорошо ли он пропёкся.', opcoes: ['Поставить пирог на шкаф, куда со стула не достать', 'Объяснить ему, что болу-рей едят только после Полуночной мессы', 'Медленно отодвинуть стул, пока он ещё наверху'], correta: 0 },
        { situacao: 'Fygmo заводит разговор о цене трески, а Fygmo II тем временем на цыпочках обходит стол, держа курс на пирог.', opcoes: ['Терпеливо отвечать: про треску говорят всерьёз', 'Спрятать пирог под пальто и тихонько уйти', 'Позвать Chizo присмотреть за пирогом и за всем столом'], correta: 2 },
        { situacao: 'Fygmo II появляется с бобом в лапе и объявляет, что поэтому следующий болу-рей целиком его.', opcoes: ['Поздравить его и отдать ему весь болу-рей, конечно', 'Напомнить ему, что кому достался боб, тот и платит за пирог', 'Спрятать боб в новый кусок'], correta: 1 },
        { situacao: 'Болу-рей только что из печи и остывает на подоконнике. Внизу Fygmo уже приставил к стене лестницу.', opcoes: ['Занести пирог в дом и закрыть окно', 'Убрать лестницу, а пирог оставить на месте', 'Попросить Fygmo покрепче держать лестницу'], correta: 0 },
        { situacao: 'Fygmo предлагает разрезать болу-рей на три куска: один ему, один Fygmo II и один всей семье.', opcoes: ['Согласиться: у него оригинальная математика', 'Отрезать только два куска и дать им по одному', 'Нарезать всем равные куски'], correta: 2 },
        { situacao: 'Болу-рей попадает на стол без единого цуката. У Fygmo и Fygmo II зелёные и красные пятачки.', opcoes: ['Спросить у Chizo, не видел ли он чего', 'Похвалить их цвета и подать пирог так', 'Попросить вернуть цукаты, по одному'], correta: 2 }
      ],
      boloReiVitoria: 'Болу-рей спасён. Fygmo и Fygmo II смотрят на несуществующие крошки, вздыхают и обещают хорошо себя вести до Дня волхвов.',
      boloReiDerrota: 'Слишком поздно: Fygmo и Fygmo II уже направляются в рощу, каждый со своим куском. Кому попадётся боб, тот и платит за следующий болу-рей. Ничего не потеряно.'
    },
    hi: {
      faixa: 'फ़ार्म पर क्रिसमस है!',
      titulo: 'फ़ार्म पर क्रिसमस',
      subtitulo: 'क्रिसमस का एक हफ़्ता, और मुख्य दिन क्रिसमस के दिन।',
      diaGrandeAviso: 'आज क्रिसमस का दिन है! इनाम दोगुने गिने जाते हैं।',
      tarefaFeitaHoje: 'आज हो चुका',
      modoTesteAviso: '(टेस्ट मोड: कुछ भी सहेजा नहीं गया।)',
      btnConsoada: 'कोंसुआदा',
      btnDoces: 'फ़ार्म की मिठाइयाँ',
      btnBoloRei: 'बोलु-रेइ',
      btnVoltar: 'वापस',
      consoadaTitulo: 'फ़ार्म पर कोंसुआदा',
      consoadaJaFeitaHoje: 'आज मेज़ सजाई जा चुकी है। कल की कोंसुआदा कल ही।',
      consoadaSubtitulo: 'Fygmo और Fygmo II रात के भोज में मदद करना चाहते हैं',
      consoadaCenas: [
        { situacao: 'बकाल्याउ, यानी नमक में सुखाई कॉड मछली, कल से पानी में भीग रही है। Fygmo टब पर झुकता है और ऐलान करता है कि सुरक्षा के लिए पानी को चखना ज़रूरी है।', opcoes: ['शिष्टाचार में उसे बस एक घूँट चखने देना', 'पानी बदलना और टब को अच्छी तरह ढक देना', 'उसे सूखे बकाल्याउ का इतिहास समझाना'], correta: 1 },
        { situacao: 'Fygmo II कोंसुआदा की कुर्सियाँ तीन बार गिनता है और दावा करता है कि एक कम है। उसकी अपनी, ज़ाहिर है, और हो सके तो राबानादाश के बग़ल में।', opcoes: ['उसकी प्लेट मेज़ के आख़िरी सिरे पर रखना, मिठाइयों से दूर', 'उसे राबानादाश के पास वाली कुर्सी देना, आख़िर क्रिसमस है', 'उसके साथ चौथी बार कुर्सियाँ गिनना'], correta: 0 },
        { situacao: 'चरनी की झाँकी में एक बैल, एक गधा और एक गुलाबी जानवर है जो कल वहाँ नहीं था। वह धीरे-धीरे साँस लेता है और उसका मुँह रसोई की ओर है।', opcoes: ['उसके ऊपर एक तारा लगा देना, अच्छा लगेगा', 'पूरी झाँकी को रसोई से दूर ले जाना', 'जानवरों को गिनना और जो फ़ालतू है उसे बाहर भेजना'], correta: 2 },
        { situacao: 'दोनों सूअर कोंसुआदा के लिए पत्तागोभी तोड़ लाने की पेशकश करते हैं। वे छह पत्ते लेकर लौटते हैं, सबके सिरे कुतरे हुए, और चेहरे पर बड़ा संतोष।', opcoes: ['Chizo के साथ सब्ज़ियों की क्यारी में जाकर पत्तागोभी चुनना', 'ख़ूब धन्यवाद देना और पत्ते वैसे ही उबाल देना', 'उन्हें फिर भेजना, इस बार एक टोकरी के साथ'], correta: 0 },
        { situacao: 'परिवार आधी रात की मिस्सा के लिए निकलता है। Fygmo और Fygmo II दरवाज़े पर रुक जाते हैं और बड़ी गंभीरता से कहते हैं कि वे घर की देखभाल करेंगे।', opcoes: ['मान जाना और राबानादाश को उनकी नज़रों के सामने छोड़ देना', 'उनसे कहना कि लौटने तक मेज़ की रखवाली करें', 'रसोई बंद करना और चाबी जेब में ले जाना'], correta: 2 },
        { situacao: 'Fygmo II आलू छीलने की पेशकश करता है। पंद्रह मिनट बाद एक आलू छिला हुआ है और तीन ग़ायब हैं।', opcoes: ['उसे इसकी जगह नैपकिन तह करने को देना', 'उसे लगे रहने देना, अभ्यास हो रहा है', 'आलू गिनना और उनके लौटने का इंतज़ार करना'], correta: 0 },
        { situacao: 'राबानादाश खिड़की की चौखट पर ठंडी हो रही हैं। बाहर Fygmo दीवार से एक पेटी टिकाता है और दुनिया भर के इत्मीनान से ऊपर चढ़ता है।', opcoes: ['खिड़की पूरी खोलकर उसे शुभ रात्रि कहना', 'राबानादाश को मेज़ पर रखना और Chizo को खिड़की पर', 'उसके चढ़ते-चढ़ते पेटी की जगह बदल देना'], correta: 1 }
      ],
      consoadaVitoria: 'कोंसुआदा की मेज़ सज जाती है और किसी को कुर्सियाँ गिनना याद नहीं रहता। YoshiCat बैठ जाता है, Chizo जो गिरे उसकी उम्मीद में मेज़ के नीचे जम जाता है, और फ़ार्म में और गर्माहट आ जाती है।',
      consoadaDerrota: 'इस बार दोनों Fygmo ज़्यादा तेज़ निकले और रसोई में कुछ कम रह गया। मेज़ फिर भी सजती है। कुछ नहीं खोया।',
      docesTitulo: 'फ़ार्म की मिठाइयाँ',
      docesJaFeitaHoje: 'आज मिठाइयाँ बन चुकी हैं। कल की मिठाइयाँ कल।',
      docesFalta: 'मिठाइयों के लिए अभी बूँदें कम हैं। और जमा कीजिए और फिर आइए।',
      docesSucesso: 'फ़ार्म की रसोई में क्रिसमस की ख़ुशबू है: राबानादाश सुनहरी हो रही हैं, फ़िल्योश फूल रहे हैं। Fygmo और Fygmo II क़सम खाते हैं कि वे बस «गुणवत्ता चखने» के लिए वहाँ से गुज़रे थे।',
      boloReiTitulo: 'बोलु-रेइ',
      boloReiSubtitulo: 'Fygmo और Fygmo II केक के आसपास मँडरा रहे हैं',
      boloReiJaFeitaHoje: 'आज बोलु-रेइ की रखवाली हो चुकी है। कल फिर पहरा है।',
      boloReiCenas: [
        { situacao: 'बोलु-रेइ कोंसुआदा की मेज़ पर ठंडा हो रहा है। Fygmo और Fygmo II उसे ऐसे आदर से निहार रहे हैं जैसे टुकड़ा पहले ही चुन लिया हो।', opcoes: ['उनसे कहना कि परंपरा के मुताबिक़ आधी रात तक रुकें', 'केक को कपड़े से ढकना और Chizo को पहरे पर छोड़ना', 'बात ख़त्म करने के लिए अभी दोनों को एक-एक बड़ा टुकड़ा परोसना'], correta: 1 },
        { situacao: 'Fygmo II एक कुर्सी पर चढ़ता है और बोलु-रेइ की ओर थूथन बढ़ाता है, ऐसे जैसे बस यह देखने आया हो कि वह ठीक से पका है या नहीं।', opcoes: ['केक को अलमारी के ऊपर रखना, जहाँ कुर्सी से पहुँच न हो', 'उसे समझाना कि बोलु-रेइ आधी रात की मिस्सा के बाद ही खाया जाता है', 'कुर्सी को धीरे से खिसकाना, जबकि वह अभी ऊपर ही है'], correta: 0 },
        { situacao: 'Fygmo बकाल्याउ के दाम पर बातचीत छेड़ता है, जबकि Fygmo II दबे पाँव मेज़ का चक्कर लगाकर केक की ओर बढ़ता है।', opcoes: ['धीरज से जवाब देना, बकाल्याउ गंभीर मामला है', 'केक को कोट के नीचे छिपाकर चुपके से निकल जाना', 'Chizo को बुलाना ताकि वह केक और पूरी मेज़ की रखवाली करे'], correta: 2 },
        { situacao: 'Fygmo II पंजे में फ़ावा लिए आता है और ऐलान करता है कि इसलिए अगला बोलु-रेइ पूरा उसका है।', opcoes: ['उसे बधाई देना और पूरा बोलु-रेइ भी, बेशक', 'उसे याद दिलाना कि जिसके पास फ़ावा हो, वही केक का दाम चुकाता है', 'फ़ावा को एक नए टुकड़े में छिपा देना'], correta: 1 },
        { situacao: 'बोलु-रेइ अभी-अभी ओवन से निकला है और खिड़की की चौखट पर ठंडा हो रहा है। नीचे Fygmo पहले ही दीवार से सीढ़ी टिका चुका है।', opcoes: ['केक को अंदर लाना और खिड़की बंद करना', 'उसकी सीढ़ी हटा देना और केक को वहीं रहने देना', 'Fygmo से कहना कि सीढ़ी को मज़बूती से पकड़े रहे'], correta: 0 },
        { situacao: 'Fygmo सुझाव देता है कि बोलु-रेइ के तीन टुकड़े किए जाएँ: एक उसके लिए, एक Fygmo II के लिए और एक पूरे परिवार के लिए।', opcoes: ['मान जाना, उसका गणित अनोखा है', 'सिर्फ़ दो टुकड़े काटना और दोनों को एक-एक देना', 'सबके लिए बराबर टुकड़े काटना'], correta: 2 },
        { situacao: 'बोलु-रेइ मेज़ पर पहुँचता है और उस पर चाशनी वाला एक भी फल नहीं बचा। Fygmo और Fygmo II के थूथन हरे और लाल हैं।', opcoes: ['Chizo से पूछना कि उसने कुछ देखा क्या', 'उनके रंगों की तारीफ़ करना और केक वैसे ही परोसना', 'उनसे फल वापस माँगना, एक-एक करके'], correta: 2 }
      ],
      boloReiVitoria: 'बोलु-रेइ बच जाता है। Fygmo और Fygmo II उन चूरों को देखते हैं जो हैं ही नहीं, आह भरते हैं और तीन राजाओं के दिन तक अच्छे से रहने का वादा करते हैं।',
      boloReiDerrota: 'बहुत देर हो गई: Fygmo और Fygmo II एक-एक टुकड़ा लेकर जंगल की ओर निकल चुके हैं। जिसे फ़ावा मिलेगा, वही अगले बोलु-रेइ का दाम चुकाएगा। कुछ नहीं खोया।'
    },
    ind: {
      faixa: 'Natal di Quinta!',
      titulo: 'Natal di Quinta',
      subtitulo: 'Seminggu penuh suasana Natal, dengan hari besarnya pada hari Natal.',
      diaGrandeAviso: 'Hari ini hari Natal! Hadiahnya dihitung dua kali lipat.',
      tarefaFeitaHoje: 'sudah dilakukan hari ini',
      modoTesteAviso: '(Mode uji: tidak ada yang disimpan.)',
      btnConsoada: 'Consoada',
      btnDoces: 'Kue Manis Quinta',
      btnBoloRei: 'Bolo-Rei',
      btnVoltar: 'Kembali',

      consoadaTitulo: 'Consoada di Quinta',
      consoadaJaFeitaHoje: 'Hari ini kamu sudah menyiapkan meja. Consoada berikutnya baru besok.',
      consoadaSubtitulo: 'Fygmo dan Fygmo II ingin membantu makan malam Natal',
      consoadaCenas: [
        { situacao: 'Ikan kod asin sudah direndam sejak kemarin. Fygmo membungkuk di atas baskom dan mengumumkan bahwa airnya perlu dicicipi, demi keamanan.', opcoes: ['Membiarkannya mencicipi seteguk saja, demi sopan santun', 'Mengganti airnya dan menutup baskom rapat-rapat', 'Menceritakan sejarah ikan kod asin kepadanya'], correta: 1 },
        { situacao: 'Fygmo II menghitung kursi Consoada tiga kali dan bersikeras ada satu yang kurang. Kursinya sendiri, tentu saja, sebaiknya di samping rabanadas.', opcoes: ['Menaruh piring untuknya di ujung meja, jauh dari kue manis', 'Memberinya kursi di samping rabanadas, kan Natal', 'Menghitung kursi bersamanya untuk keempat kalinya'], correta: 0 },
        { situacao: 'Di kandang Natal ada seekor sapi jantan, seekor sapi betina, dan seekor hewan merah muda yang kemarin belum ada. Napasnya pelan dan wajahnya menghadap ke dapur.', opcoes: ['Menambahkan bintang di atasnya, supaya cantik', 'Memindahkan seluruh kandang Natal jauh dari dapur', 'Menghitung hewan-hewannya dan menyuruh yang berlebih keluar'], correta: 2 },
        { situacao: 'Kedua babi menawarkan diri memetik kubis untuk Consoada. Mereka kembali membawa enam lembar daun, semuanya tergigit di ujungnya, dengan wajah puas sekali.', opcoes: ['Pergi ke kebun sayur bersama Chizo dan memilih kubisnya sendiri', 'Berterima kasih banyak dan merebus daun-daun itu apa adanya', 'Menyuruh mereka pergi lagi, kali ini membawa keranjang'], correta: 0 },
        { situacao: 'Keluarga berangkat ke Misa Tengah Malam. Fygmo dan Fygmo II berdiri di depan pintu dan berkata, dengan penuh khidmat, bahwa mereka akan menjaga rumah.', opcoes: ['Setuju dan membiarkan rabanadas terlihat di meja', 'Meminta mereka menjaga meja sampai semua kembali', 'Mengunci dapur dan membawa kuncinya di saku'], correta: 2 },
        { situacao: 'Fygmo II menawarkan diri mengupas kentang. Setelah seperempat jam, ada satu kentang terkupas dan tiga kentang hilang.', opcoes: ['Memberinya serbet untuk dilipat saja', 'Membiarkannya lanjut, lama-lama juga terlatih', 'Menghitung kentangnya dan menunggu yang hilang kembali'], correta: 0 },
        { situacao: 'Rabanadas didinginkan di ambang jendela. Di luar, Fygmo menyandarkan sebuah peti ke dinding dan memanjat dengan tenang sekali.', opcoes: ['Membuka jendela lebar-lebar untuk mengucapkan selamat malam', 'Menaruh rabanadas di meja dan Chizo di dekat jendela', 'Memindahkan peti itu selagi dia memanjat'], correta: 1 }
      ],
      consoadaVitoria: 'Meja Consoada sudah siap dan tidak ada yang ingat menghitung kursi. YoshiCat duduk, Chizo berbaring di bawah meja menunggu apa saja yang jatuh, dan Quinta terasa makin hangat.',
      consoadaDerrota: 'Kali ini para Fygmo lebih cepat dan dapur kehilangan sesuatu. Meja tetap disiapkan. Tidak ada yang hilang.',

      docesTitulo: 'Kue Manis Quinta',
      docesJaFeitaHoje: 'Hari ini kamu sudah membuat kue manis. Yang untuk besok, besok saja.',
      docesFalta: 'Tetes untuk kue manisnya masih kurang. Kumpulkan lagi lalu kembali ke sini.',
      docesSucesso: 'Dapur Quinta beraroma Natal: rabanadas mulai keemasan, filhós mulai mengembang. Fygmo dan Fygmo II bersumpah cuma lewat untuk "memeriksa mutu".',

      boloReiTitulo: 'Bolo-Rei',
      boloReiSubtitulo: 'Fygmo dan Fygmo II berkeliaran di sekitar kue',
      boloReiJaFeitaHoje: 'Hari ini Bolo-Rei sudah dipertahankan. Besok ada giliran lagi.',
      boloReiCenas: [
        { situacao: 'Bolo-Rei sedang didinginkan di meja Consoada. Fygmo dan Fygmo II memandanginya dengan hormat, seperti yang sudah memilih potongannya.', opcoes: ['Meminta mereka menunggu sampai tengah malam, sesuai tradisi', 'Menutup kuenya dengan kain dan membiarkan Chizo berjaga', 'Langsung memberi masing-masing sepotong besar, supaya urusannya selesai'], correta: 1 },
        { situacao: 'Fygmo II naik ke kursi dan menjulurkan moncongnya ke arah Bolo-Rei, seolah cuma ingin melihat apakah kuenya matang.', opcoes: ['Menaruh kuenya di atas lemari, yang tidak terjangkau dari kursi', 'Menjelaskan bahwa Bolo-Rei baru dimakan sesudah Misa Tengah Malam', 'Menggeser kursinya pelan-pelan, dengan dia masih di atasnya'], correta: 0 },
        { situacao: 'Fygmo mengajak mengobrol soal harga ikan kod asin sementara Fygmo II mengitari meja, berjingkat-jingkat, menuju kue.', opcoes: ['Menjawab dengan sabar, karena ikan kod asin itu urusan serius', 'Menyembunyikan kue di balik jaket dan menyelinap pergi', 'Memanggil Chizo untuk menjaga kue dan seluruh meja'], correta: 2 },
        { situacao: 'Fygmo II muncul dengan kacang fava di kakinya dan mengumumkan bahwa, karena itu, Bolo-Rei berikutnya miliknya seorang.', opcoes: ['Memberinya selamat dan seluruh Bolo-Rei, tentu saja', 'Mengingatkannya bahwa yang mendapat kacang fava membayar kue berikutnya', 'Menyembunyikan kacang fava itu di dalam potongan baru'], correta: 1 },
        { situacao: 'Bolo-Rei baru keluar dari oven dan sedang didinginkan di ambang jendela. Di bawah, Fygmo sudah menyandarkan tangga ke dinding.', opcoes: ['Membawa kuenya masuk dan menutup jendela', 'Mengambil tangganya dan membiarkan kue di tempatnya', 'Meminta Fygmo memegangi tangganya kuat-kuat'], correta: 0 },
        { situacao: 'Fygmo mengusulkan memotong Bolo-Rei menjadi tiga: satu untuknya, satu untuk Fygmo II, dan satu untuk seluruh keluarga.', opcoes: ['Setuju, matematikanya memang orisinal', 'Memotong dua potong saja dan memberi masing-masing satu', 'Memotong sama besar untuk semua orang'], correta: 2 },
        { situacao: 'Bolo-Rei sampai di meja tanpa satu pun buah manisan. Moncong Fygmo dan Fygmo II berwarna hijau dan merah.', opcoes: ['Bertanya kepada Chizo apakah dia melihat sesuatu', 'Memuji warna-warna mereka dan menghidangkan kuenya begitu saja', 'Meminta buah-buahnya dikembalikan, satu per satu'], correta: 2 }
      ],
      boloReiVitoria: 'Bolo-Rei selamat. Fygmo dan Fygmo II memandangi remah-remah yang tidak ada, mendesah, dan berjanji berkelakuan baik sampai Hari Raya Tiga Raja.',
      boloReiDerrota: 'Terlambat: Fygmo dan Fygmo II sudah dalam perjalanan ke hutan, masing-masing membawa sepotong. Siapa yang menemukan kacang fava membayar Bolo-Rei berikutnya. Tidak ada yang hilang.'
    },
    ar: {
      faixa: 'إنه عيد الميلاد في المزرعة!',
      titulo: 'عيد الميلاد في المزرعة',
      subtitulo: 'أسبوع من عيد الميلاد، واليوم الكبير يوم الميلاد.',
      diaGrandeAviso: 'اليوم يوم الميلاد! الجوائز مضاعفة.',
      tarefaFeitaHoje: 'تمت اليوم',
      modoTesteAviso: '(وضع التجربة: لم يحفظ شيء.)',
      btnConsoada: 'الكونسوادا',
      btnDoces: 'حلويات المزرعة',
      btnBoloRei: 'البولو ري',
      btnVoltar: 'رجوع',
      consoadaTitulo: 'الكونسوادا في المزرعة',
      consoadaJaFeitaHoje: 'أعددت المائدة اليوم. كونسوادا الغد تبقى للغد.',
      consoadaSubtitulo: 'Fygmo وFygmo II يريدان المساعدة في العشاء',
      consoadaCenas: [
        { situacao: 'البكالاو منقوع في الماء منذ الأمس. ينحني Fygmo فوق الطست ويعلن أن الماء يحتاج إلى تذوق، من باب الأمان.', opcoes: ['السماح له بتذوق رشفة واحدة فقط، من باب اللطف', 'تغيير الماء وتغطية الطست جيدا', 'شرح قصة البكالاو المجفف له'], correta: 1 },
        { situacao: 'يعد Fygmo II كراسي الكونسوادا ثلاث مرات ويؤكد أن كرسيا ناقص. كرسيه هو طبعا، ويفضل أن يكون بجانب الرابانادا.', opcoes: ['وضع صحن له في آخر المائدة، بعيدا عن الحلويات', 'إعطاؤه الكرسي بجانب الرابانادا، فهو عيد الميلاد', 'عد الكراسي معه مرة رابعة'], correta: 0 },
        { situacao: 'في مغارة الميلاد ثور وبقرة وحيوان وردي لم يكن هناك بالأمس. يتنفس ببطء ووجهه نحو المطبخ.', opcoes: ['إضافة نجمة له، فذلك جميل', 'نقل المغارة كلها بعيدا عن المطبخ', 'عد الحيوانات وإخراج الزائد'], correta: 2 },
        { situacao: 'يتطوع الخنزيران لقطف الملفوف من أجل الكونسوادا. يعودان بست أوراق، كلها مقضومة الطرف، وعلى وجهيهما رضا كبير.', opcoes: ['الذهاب إلى البستان مع Chizo واختيار الملفوف', 'شكرهما كثيرا وطهو الأوراق كما هي', 'إرسالهما مرة أخرى، ومعهما سلة هذه المرة'], correta: 0 },
        { situacao: 'تخرج العائلة إلى قداس منتصف الليل. يبقى Fygmo وFygmo II عند الباب ويقولان بوقار شديد إنهما سيحرسان البيت.', opcoes: ['القبول وترك الرابانادا أمام أعينهما', 'الطلب منهما حراسة المائدة حتى العودة', 'إغلاق المطبخ وأخذ المفتاح في الجيب'], correta: 2 },
        { situacao: 'يتطوع Fygmo II لتقشير البطاطس. بعد ربع ساعة هناك بطاطسة واحدة مقشرة وثلاث مختفية.', opcoes: ['إعطاؤه المناديل ليطويها بدلا من ذلك', 'تركه يواصل، فهو يكتسب خبرة', 'عد البطاطس وانتظار عودتها'], correta: 0 },
        { situacao: 'الرابانادا تبرد على حافة النافذة. في الخارج يسند Fygmo صندوقا إلى الجدار ويصعد بكل هدوء الدنيا.', opcoes: ['فتح النافذة على مصراعيها لتمني ليلة سعيدة له', 'وضع الرابانادا على المائدة وChizo عند النافذة', 'نقل الصندوق من مكانه وهو يصعد'], correta: 1 }
      ],
      consoadaVitoria: 'تبقى مائدة الكونسوادا جاهزة ولا أحد يتذكر عد الكراسي. يجلس YoshiCat، ويستقر Chizo تحت المائدة منتظرا ما يسقط، وتصير المزرعة أدفأ.',
      consoadaDerrota: 'هذه المرة كان Fygmos أسرع، وصار في المطبخ شيء أقل. المائدة تعد رغم ذلك. لم يضع شيء.',
      docesTitulo: 'حلويات المزرعة',
      docesJaFeitaHoje: 'صنعت الحلويات اليوم. حلويات الغد تبقى للغد.',
      docesFalta: 'ما زالت تنقص القطرات للحلويات. يلزم جمع المزيد ثم العودة.',
      docesSucesso: 'مطبخ المزرعة تفوح منه رائحة عيد الميلاد: رابانادا تتحمر وفيليوش تنتفخ. Fygmo وFygmo II يقسمان أنهما مرا من هناك فقط "لتذوق الجودة".',
      boloReiTitulo: 'البولو ري',
      boloReiSubtitulo: 'Fygmo وFygmo II يحومان حول الكعكة',
      boloReiJaFeitaHoje: 'تمت حماية البولو ري اليوم. غدا جولة أخرى.',
      boloReiCenas: [
        { situacao: 'البولو ري يبرد على مائدة الكونسوادا. يتأمله Fygmo وFygmo II باحترام من اختار شريحته مسبقا.', opcoes: ['الطلب منهما انتظار منتصف الليل، كما تقضي التقاليد', 'تغطية الكعكة بقماشة وترك Chizo للحراسة', 'تقديم شريحة كبيرة لكل منهما الآن، لإنهاء الموضوع'], correta: 1 },
        { situacao: 'يصعد Fygmo II على كرسي ويمد خطمه نحو البولو ري، كمن جاء فقط ليرى إن كانت مخبوزة جيدا.', opcoes: ['وضع الكعكة فوق الخزانة، حيث لا يصل الكرسي', 'شرح أن البولو ري لا يؤكل إلا بعد قداس منتصف الليل', 'إبعاد الكرسي ببطء وهو ما زال فوقه'], correta: 0 },
        { situacao: 'يفتح Fygmo حديثا عن سعر البكالاو بينما يدور Fygmo II حول المائدة على رؤوس أصابعه، متجها إلى الكعكة.', opcoes: ['الرد بصبر، فالبكالاو موضوع جدي', 'إخفاء الكعكة تحت المعطف والتسلل خارجا', 'مناداة Chizo لحراسة الكعكة والمائدة كلها'], correta: 2 },
        { situacao: 'يظهر Fygmo II وحبة الفول في حافره، ويعلن أن البولو ري القادم كله له بسبب ذلك.', opcoes: ['تهنئته وإعطاؤه البولو ري كاملا، طبعا', 'تذكيره بأن من تقع له حبة الفول يدفع ثمن الكعكة', 'إخفاء حبة الفول داخل شريحة جديدة'], correta: 1 },
        { situacao: 'البولو ري خرج للتو من الفرن ويبرد على حافة النافذة. وفي الأسفل أسند Fygmo سلما إلى الجدار.', opcoes: ['إدخال الكعكة وإغلاق النافذة', 'سحب السلم منه وترك الكعكة في مكانها', 'الطلب من Fygmo أن يمسك السلم جيدا'], correta: 0 },
        { situacao: 'يقترح Fygmo تقطيع البولو ري إلى ثلاث شرائح: واحدة له، وواحدة من أجل Fygmo II، وواحدة للعائلة كلها.', opcoes: ['الموافقة، فحسابه مبتكر', 'تقطيع شريحتين فقط وإعطاء كل واحد منهما شريحة', 'تقطيع شرائح متساوية للجميع'], correta: 2 },
        { situacao: 'يصل البولو ري إلى المائدة دون فاكهة مسكرة واحدة. خطما Fygmo وFygmo II ملونان بالأخضر والأحمر.', opcoes: ['سؤال Chizo إن كان قد رأى شيئا', 'مدح ألوانهما وتقديم الكعكة كما هي', 'الطلب منهما إعادة الفاكهة، قطعة قطعة'], correta: 2 }
      ],
      boloReiVitoria: 'البولو ري في أمان. ينظر Fygmo وFygmo II إلى فتات غير موجود، ويتنهدان ويعدان بحسن السلوك حتى عيد الملوك.',
      boloReiDerrota: 'فات الأوان: Fygmo وFygmo II في طريقهما إلى الغابة، مع كل منهما شريحة. من يجد حبة الفول يدفع ثمن البولو ري القادم. لم يضع شيء.'
    }
  },
  carnaval: {
    pt: {
      faixa: 'É Carnaval na Quinta!',
      titulo: 'Carnaval na Quinta',
      subtitulo: 'Uns dias de Carnaval, com o dia grande na terça-feira.',
      diaGrandeAviso: 'Hoje é terça-feira de Carnaval! Os prémios contam a dobrar.',
      tarefaFeitaHoje: 'já feita hoje',
      btnCorso: 'O Corso',
      btnFantasias: 'As Fantasias',
      btnQuemEstaMascarado: 'Quem Está Mascarado?',
      btnVoltar: 'Voltar',

      corsoTitulo: 'O Corso na Quinta',
      corsoJaFeitaHoje: 'Já houve corso hoje. O de amanhã só amanhã.',
      corsoSucesso: 'O corso passa pela Quinta em grande festa: carros enfeitados, música e confetes até nas orelhas do Chizo. O YoshiCat desfila de cabeça erguida e a Quinta fica com fama de foliona.',

      fantasiasTitulo: 'As Fantasias',
      fantasiasJaFeitaHoje: 'Já tens fantasias para hoje. As de amanhã ficam para amanhã.',
      fantasiasFalta: 'Ainda faltam Gotas para as fantasias. Junta mais e volta cá.',
      fantasiasSucesso: 'Máscaras, penas, lantejoulas e muita cola: as fantasias ficam prontas! O Chizo recusa-se a usar chapéu, mas aceita um laço.',

      quemEstaMascaradoTitulo: 'Quem Está Mascarado?',
      quemEstaMascaradoSubtitulo: 'O Fygmo e o Fygmo II vieram de máscara',
      quemEstaMascaradoJaFeitaHoje: 'Hoje já descobriste os mascarados. Amanhã há mais disfarces.',
      quemEstaMascaradoCenas: [
        { situacao: 'Um mascarado de capa comprida rodeia a mesa dos doces, com umas orelhas cor-de-rosa a espreitar do capuz e um passo muito pouco convincente.', opcoes: ['Cumprimentá-lo com cerimónia e oferecer-lhe um lugar à mesa', 'Reconhecer o Fygmo pelas orelhas e mandar largar os doces', 'Elogiar o disfarce e deixá-lo servir-se, que é Carnaval'], correta: 1 },
        { situacao: 'Dois mascarados tentam entrar no corso fingindo ser um só: o Fygmo às cavalitas do Fygmo II, com um sobretudo comprido por cima.', opcoes: ['Aplaudir o cavalheiro de duas cabeças, tão misterioso', 'Fechar o portão do corso para ninguém mais entrar', 'Contar as orelhas e convidá-los a desfilar à vista'], correta: 2 },
        { situacao: 'O Fygmo II pôs uma máscara de gato e mia baixinho atrás do YoshiCat, a ver se lhe leva o chapéu.', opcoes: ['Virar-te de repente: «Boa noite, Fygmo II»', 'Miar de volta e deixar-lhe o chapéu, por cortesia', 'Fugir, que um gato desconhecido é mau sinal'], correta: 0 }
      ],
      quemEstaMascaradoVitoria: 'Descobertos. O Fygmo e o Fygmo II tiram a máscara, riem-se e prometem comportar-se até à Quarta-feira de Cinzas. O corso segue, agora com todos à vista.',
      quemEstaMascaradoDerrota: 'Desta vez o mascarado safou-se a assobiar, de capa ao vento. Ninguém leva a mal: é Carnaval, e nada se perdeu.'
    },
    en: {
      faixa: "It's Carnival on the Quinta!",
      titulo: 'Carnival on the Quinta',
      subtitulo: 'A few days of Carnival, with the big day on Tuesday.',
      diaGrandeAviso: "Today is Carnival Tuesday! Prizes count double.",
      tarefaFeitaHoje: 'already done today',
      btnCorso: 'The Corso',
      btnFantasias: 'The Costumes',
      btnQuemEstaMascarado: 'Who Is Masked?',
      btnVoltar: 'Back',

      corsoTitulo: 'The Corso on the Quinta',
      corsoJaFeitaHoje: "There has already been a corso today. Tomorrow's is for tomorrow.",
      corsoSucesso: "The corso parades through the Quinta in great style: decorated floats, music, and confetti even in Chizo's ears. YoshiCat marches with his head held high and the Quinta earns a reputation as a party place.",

      fantasiasTitulo: 'The Costumes',
      fantasiasJaFeitaHoje: "You already have costumes for today. Tomorrow's will wait until tomorrow.",
      fantasiasFalta: 'You still need more Drops for the costumes. Gather some more and come back.',
      fantasiasSucesso: 'Masks, feathers, sequins and plenty of glue: the costumes are ready! Chizo refuses to wear a hat, but accepts a bow.',

      quemEstaMascaradoTitulo: 'Who Is Masked?',
      quemEstaMascaradoSubtitulo: 'Fygmo and Fygmo II have come in masks',
      quemEstaMascaradoJaFeitaHoje: "Today you have already unmasked them. Tomorrow brings more disguises.",
      quemEstaMascaradoCenas: [
        { situacao: 'A masked figure in a long cape circles the sweets table, pink ears poking out of the hood and a very unconvincing stride.', opcoes: ['Greet them with ceremony and offer them a seat at the table', 'Recognise Fygmo by the ears and tell him to drop the sweets', 'Praise the costume and let them help themselves, it is Carnival'], correta: 1 },
        { situacao: 'Two masked figures try to join the corso pretending to be one: Fygmo riding on the back of Fygmo II, with a long overcoat over both.', opcoes: ['Applaud the two-headed gentleman, so very mysterious', 'Shut the corso gate so that nobody else gets in', 'Count the ears and invite them to parade openly'], correta: 2 },
        { situacao: 'Fygmo II has put on a cat mask and meows softly behind YoshiCat, hoping to lift his hat.', opcoes: ['Turn around and say "Good evening, Fygmo II"', 'Meow back and let him keep the hat, out of courtesy', 'Run away: an unknown cat is a very bad omen'], correta: 0 }
      ],
      quemEstaMascaradoVitoria: 'Found out. Fygmo and Fygmo II take off their masks, laugh and promise to behave until Ash Wednesday. The corso carries on, now with everyone in plain sight.',
      quemEstaMascaradoDerrota: 'This time the masked one got away whistling, cape in the wind. Nobody minds: it is Carnival, and nothing was lost.'
    },
    es: {
      faixa: '¡Es Carnaval en la Quinta!',
      titulo: 'Carnaval en la Quinta',
      subtitulo: 'Unos días de Carnaval, con el día grande el martes.',
      diaGrandeAviso: '¡Hoy es martes de Carnaval! Los premios cuentan el doble.',
      tarefaFeitaHoje: 'ya hecha hoy',
      btnCorso: 'El Corso',
      btnFantasias: 'Los Disfraces',
      btnQuemEstaMascarado: '¿Quién Va Enmascarado?',
      btnVoltar: 'Volver',

      corsoTitulo: 'El Corso en la Quinta',
      corsoJaFeitaHoje: 'Ya hubo corso hoy. El de mañana, mañana.',
      corsoSucesso: 'El corso desfila por la Quinta a lo grande: carrozas adornadas, música y confeti hasta en las orejas del Chizo. El YoshiCat desfila con la cabeza bien alta y la Quinta se gana fama de juerguista.',

      fantasiasTitulo: 'Los Disfraces',
      fantasiasJaFeitaHoje: 'Ya tienes disfraces para hoy. Los de mañana, para mañana.',
      fantasiasFalta: 'Todavía faltan Gotas para los disfraces. Junta más y vuelve.',
      fantasiasSucesso: 'Máscaras, plumas, lentejuelas y mucho pegamento: ¡los disfraces están listos! El Chizo se niega a ponerse sombrero, pero acepta un lazo.',

      quemEstaMascaradoTitulo: '¿Quién Va Enmascarado?',
      quemEstaMascaradoSubtitulo: 'El Fygmo y el Fygmo II han venido con máscara',
      quemEstaMascaradoJaFeitaHoje: 'Hoy ya has descubierto a los enmascarados. Mañana habrá más disfraces.',
      quemEstaMascaradoCenas: [
        { situacao: 'Un enmascarado de capa larga ronda la mesa de los dulces, con unas orejas rosadas asomando por la capucha y un paso muy poco convincente.', opcoes: ['Saludarlo con mucha ceremonia y ofrecerle un sitio en la mesa', 'Reconocer al Fygmo por las orejas y mandarle soltar los dulces', 'Elogiar el disfraz y dejar que se sirva, que estamos en Carnaval'], correta: 1 },
        { situacao: 'Dos enmascarados intentan entrar en el corso haciéndose pasar por uno solo: el Fygmo a caballito del Fygmo II, con un abrigo largo por encima.', opcoes: ['Aplaudir al distinguido caballero de dos cabezas, tan misterioso', 'Cerrar el portón del corso para que nadie más pueda entrar', 'Contar las orejas e invitarlos a desfilar a la vista'], correta: 2 },
        { situacao: 'El Fygmo II se ha puesto una máscara de gato y maúlla bajito detrás del YoshiCat, a ver si le quita el sombrero.', opcoes: ['Girarte de golpe y decir «Buenas noches, Fygmo II»', 'Maullar de vuelta y dejarle el sombrero, por cortesía', 'Huir, que un gato desconocido es mala señal'], correta: 0 }
      ],
      quemEstaMascaradoVitoria: 'Descubiertos. El Fygmo y el Fygmo II se quitan la máscara, se ríen y prometen portarse bien hasta el Miércoles de Ceniza. El corso sigue, ahora con todos a la vista.',
      quemEstaMascaradoDerrota: 'Esta vez el enmascarado se escapó silbando, con la capa al viento. Nadie se lo toma a mal: es Carnaval, y no se perdió nada.'
    },
    fr: {
      faixa: 'C’est Carnaval à la Quinta !',
      titulo: 'Carnaval à la Quinta',
      subtitulo: 'Quelques jours de Carnaval, avec le grand jour le mardi.',
      diaGrandeAviso: 'Aujourd’hui, c’est Mardi Gras ! Les récompenses comptent double.',
      tarefaFeitaHoje: 'déjà faite aujourd’hui',
      btnCorso: 'Le Corso',
      btnFantasias: 'Les Costumes',
      btnQuemEstaMascarado: 'Qui Est Masqué ?',
      btnVoltar: 'Retour',

      corsoTitulo: 'Le Corso à la Quinta',
      corsoJaFeitaHoje: 'Il y a déjà eu corso aujourd’hui. Celui de demain, ce sera demain.',
      corsoSucesso: 'Le corso traverse la Quinta en grande fête : chars décorés, musique et confettis jusque dans les oreilles de Chizo. YoshiCat défile la tête haute et la Quinta se fait une réputation de fêtarde.',

      fantasiasTitulo: 'Les Costumes',
      fantasiasJaFeitaHoje: 'Tu as déjà des costumes pour aujourd’hui. Ceux de demain, ce sera demain.',
      fantasiasFalta: 'Il manque encore des Gouttes pour les costumes. Rassemble-en plus et reviens.',
      fantasiasSucesso: 'Masques, plumes, paillettes et beaucoup de colle : les costumes sont prêts ! Chizo refuse de porter un chapeau, mais accepte un nœud.',

      quemEstaMascaradoTitulo: 'Qui Est Masqué ?',
      quemEstaMascaradoSubtitulo: 'Fygmo et Fygmo II sont venus masqués',
      quemEstaMascaradoJaFeitaHoje: 'Aujourd’hui, tu as déjà démasqué les masqués. Demain, il y a d’autres déguisements.',
      quemEstaMascaradoCenas: [
        { situacao: 'Un masqué à longue cape tourne autour de la table des douceurs, des oreilles roses dépassant du capuchon et une démarche très peu convaincante.', opcoes: ['Le saluer cérémonieusement et lui offrir une place à table', 'Reconnaître Fygmo à ses oreilles et lui ordonner de lâcher les douceurs', 'Féliciter le déguisement et le laisser se servir, c’est Carnaval'], correta: 1 },
        { situacao: 'Deux masqués tentent d’entrer dans le corso en faisant semblant de n’être qu’un : Fygmo sur les épaules de Fygmo II, avec un long manteau par-dessus.', opcoes: ['Applaudir le monsieur à deux têtes, si mystérieux', 'Fermer le portail du corso pour que plus personne n’entre', 'Compter les oreilles et les inviter à défiler à découvert'], correta: 2 },
        { situacao: 'Fygmo II a mis un masque de chat et miaule tout bas derrière YoshiCat, pour tenter de lui prendre son chapeau.', opcoes: ['Te retourner d’un coup : « Bonsoir, Fygmo II »', 'Miauler en retour et lui laisser le chapeau, par politesse', 'Fuir, un chat inconnu est un mauvais présage'], correta: 0 }
      ],
      quemEstaMascaradoVitoria: 'Démasqués. Fygmo et Fygmo II retirent leur masque, rient et promettent d’être sages jusqu’au Mercredi des Cendres. Le corso continue, maintenant avec tout le monde à découvert.',
      quemEstaMascaradoDerrota: 'Cette fois, le masqué s’en est sorti en sifflotant, cape au vent. Personne ne lui en veut : c’est Carnaval, et rien n’est perdu.'
    },
    de: {
      faixa: 'Es ist Karneval auf der Quinta!',
      titulo: 'Karneval auf der Quinta',
      subtitulo: 'Ein paar Karnevalstage, mit dem großen Tag am Dienstag.',
      diaGrandeAviso: 'Heute ist Faschingsdienstag! Die Belohnungen zählen doppelt.',
      tarefaFeitaHoje: 'heute schon erledigt',
      btnCorso: 'Der Corso',
      btnFantasias: 'Die Kostüme',
      btnQuemEstaMascarado: 'Wer ist maskiert?',
      btnVoltar: 'Zurück',

      corsoTitulo: 'Der Corso auf der Quinta',
      corsoJaFeitaHoje: 'Heute gab es schon einen Corso. Der von morgen kommt morgen.',
      corsoSucesso: 'Der Corso zieht in großem Fest durch die Quinta: geschmückte Wagen, Musik und Konfetti bis in Chizos Ohren. YoshiCat marschiert erhobenen Hauptes, und die Quinta bekommt den Ruf einer Feierfreundin.',

      fantasiasTitulo: 'Die Kostüme',
      fantasiasJaFeitaHoje: 'Du hast für heute schon Kostüme. Die von morgen gibt es morgen.',
      fantasiasFalta: 'Für die Kostüme fehlen noch Tropfen. Sammle mehr und komm wieder.',
      fantasiasSucesso: 'Masken, Federn, Glitzer und viel Kleber: Die Kostüme sind fertig! Chizo weigert sich, einen Hut zu tragen, nimmt aber eine Schleife an.',

      quemEstaMascaradoTitulo: 'Wer ist maskiert?',
      quemEstaMascaradoSubtitulo: 'Fygmo und Fygmo II sind maskiert gekommen',
      quemEstaMascaradoJaFeitaHoje: 'Du hast heute schon die Maskierten entlarvt. Morgen gibt es andere Verkleidungen.',
      quemEstaMascaradoCenas: [
        { situacao: 'Ein Maskierter mit langem Umhang schleicht um den Tisch mit den Süßigkeiten, rosa Ohren ragen aus der Kapuze, und sein Gang ist alles andere als überzeugend.', opcoes: ['Ihn feierlich begrüßen und ihm einen Platz am Tisch anbieten', 'Fygmo an seinen Ohren erkennen und ihm befehlen, die Süßigkeiten loszulassen', 'Die Verkleidung loben und ihn zugreifen lassen, es ist Karneval'], correta: 1 },
        { situacao: 'Zwei Maskierte versuchen, in den Corso zu gelangen, und tun so, als wären sie einer: Fygmo auf den Schultern von Fygmo II, mit einem langen Mantel darüber.', opcoes: ['Dem zweiköpfigen Herrn applaudieren, so geheimnisvoll', 'Das Tor des Corso schließen, damit niemand mehr hereinkommt', 'Die Ohren zählen und sie einladen, offen mitzuziehen'], correta: 2 },
        { situacao: 'Fygmo II hat eine Katzenmaske aufgesetzt und miaut leise hinter YoshiCat, um zu versuchen, ihm den Hut zu stibitzen.', opcoes: ['Dich plötzlich umdrehen: «Guten Abend, Fygmo II»', 'Zurückmiauen und ihm den Hut aus Höflichkeit lassen', 'Fliehen, eine fremde Katze ist ein schlechtes Omen'], correta: 0 }
      ],
      quemEstaMascaradoVitoria: 'Entlarvt. Fygmo und Fygmo II nehmen die Masken ab, lachen und versprechen, bis Aschermittwoch brav zu sein. Der Corso geht weiter, jetzt mit allen unverhüllt.',
      quemEstaMascaradoDerrota: 'Diesmal ist der Maskierte pfeifend davongekommen, den Umhang im Wind. Niemand nimmt es ihm übel: Es ist Karneval, und nichts ist verloren.'
    },
    it: {
      faixa: 'È Carnevale alla Quinta!',
      titulo: 'Carnevale alla Quinta',
      subtitulo: 'Qualche giorno di Carnevale, con il giorno grande il martedì.',
      diaGrandeAviso: 'Oggi è Martedì Grasso! I premi valgono il doppio.',
      tarefaFeitaHoje: 'già fatta oggi',
      btnCorso: 'Il Corso',
      btnFantasias: 'I Costumi',
      btnQuemEstaMascarado: 'Chi È Mascherato?',
      btnVoltar: 'Indietro',

      corsoTitulo: 'Il Corso alla Quinta',
      corsoJaFeitaHoje: 'Oggi il corso c’è già stato. Quello di domani sarà domani.',
      corsoSucesso: 'Il corso attraversa la Quinta in gran festa: carri decorati, musica e coriandoli fin dentro le orecchie di Chizo. YoshiCat sfila a testa alta e la Quinta si fa la fama di festaiola.',

      fantasiasTitulo: 'I Costumi',
      fantasiasJaFeitaHoje: 'Hai già i costumi per oggi. Quelli di domani saranno domani.',
      fantasiasFalta: 'Per i costumi mancano ancora Gocce. Mettine insieme di più e torna.',
      fantasiasSucesso: 'Maschere, piume, paillettes e tanta colla: i costumi sono pronti! Chizo rifiuta di mettere un cappello, ma accetta un fiocco.',

      quemEstaMascaradoTitulo: 'Chi È Mascherato?',
      quemEstaMascaradoSubtitulo: 'Fygmo e Fygmo II sono venuti mascherati',
      quemEstaMascaradoJaFeitaHoje: 'Oggi hai già smascherato i mascherati. Domani ci sono altri travestimenti.',
      quemEstaMascaradoCenas: [
        { situacao: 'Un mascherato con un lungo mantello gira intorno al tavolo dei dolci, con due orecchie rosa che spuntano dal cappuccio e un’andatura per nulla convincente.', opcoes: ['Salutarlo con cerimonia e offrirgli un posto a tavola', 'Riconoscere Fygmo dalle orecchie e ordinargli di lasciare i dolci', 'Fare i complimenti per il travestimento e lasciarlo servirsi, è Carnevale'], correta: 1 },
        { situacao: 'Due mascherati cercano di entrare nel corso fingendo di essere uno solo: Fygmo sulle spalle di Fygmo II, con un lungo cappotto sopra.', opcoes: ['Applaudire il signore con due teste, così misterioso', 'Chiudere il cancello del corso perché non entri più nessuno', 'Contare le orecchie e invitarli a sfilare a viso scoperto'], correta: 2 },
        { situacao: 'Fygmo II ha messo una maschera da gatto e miagola piano dietro YoshiCat, per provare a prendergli il cappello.', opcoes: ['Voltarsi di scatto: «Buonasera, Fygmo II»', 'Rispondere con un miagolio e lasciargli il cappello, per cortesia', 'Scappare, un gatto sconosciuto porta male'], correta: 0 }
      ],
      quemEstaMascaradoVitoria: 'Smascherati. Fygmo e Fygmo II si tolgono la maschera, ridono e promettono di fare i bravi fino al Mercoledì delle Ceneri. Il corso continua, ora con tutti a viso scoperto.',
      quemEstaMascaradoDerrota: 'Stavolta il mascherato se l’è cavata fischiettando, con il mantello al vento. Nessuno ce l’ha con lui: è Carnevale, e non si è perso nulla.'
    },
    uk: {
      faixa: 'У Quinta Карнавал!',
      titulo: 'Карнавал у Quinta',
      subtitulo: 'Кілька днів Карнавалу, а головний день — вівторок.',
      diaGrandeAviso: 'Сьогодні карнавальний вівторок! Нагороди подвоюються.',
      tarefaFeitaHoje: 'сьогодні вже зроблено',
      btnCorso: 'Карнавальна Хода',
      btnFantasias: 'Костюми',
      btnQuemEstaMascarado: 'Хто під Маскою?',
      btnVoltar: 'Назад',

      corsoTitulo: 'Карнавальна хода в Quinta',
      corsoJaFeitaHoje: 'Сьогодні хода вже була. Завтрашня — лише завтра.',
      corsoSucesso: 'Хода проходить через Quinta з великим святом: прикрашені візки, музика й конфеті навіть у вухах Chizo. YoshiCat крокує з високо піднятою головою, і Quinta здобуває славу веселунки.',

      fantasiasTitulo: 'Костюми',
      fantasiasJaFeitaHoje: 'Костюми на сьогодні вже є. Завтрашні — завтра.',
      fantasiasFalta: 'Для костюмів ще бракує Крапель. Збери більше й повертайся.',
      fantasiasSucesso: 'Маски, пір’я, блискітки й багато клею: костюми готові! Chizo відмовляється носити капелюх, але погоджується на бантик.',

      quemEstaMascaradoTitulo: 'Хто під Маскою?',
      quemEstaMascaradoSubtitulo: 'Fygmo і Fygmo II прийшли в масках',
      quemEstaMascaradoJaFeitaHoje: 'Сьогодні ряджених уже викрито. Завтра будуть нові маскування.',
      quemEstaMascaradoCenas: [
        { situacao: 'Ряджений у довгому плащі кружляє біля столу із солодощами: з-під каптура визирають рожеві вуха, а хода в нього зовсім непереконлива.', opcoes: ['Церемонно привітати його й запросити до столу', 'Упізнати Fygmo за вухами й звеліти покласти солодощі', 'Похвалити маскування й дозволити йому пригоститися, бо ж Карнавал'], correta: 1 },
        { situacao: 'Двоє ряджених намагаються пристати до ходи, вдаючи одного: Fygmo сидить на плечах у Fygmo II, а зверху довге пальто.', opcoes: ['Поаплодувати такому таємничому двоголовому панові', 'Зачинити ворота ходи, щоб ніхто більше не ввійшов', 'Порахувати вуха й запросити їх іти в ході відкрито'], correta: 2 },
        { situacao: 'Fygmo II надягає котячу маску й тихенько нявкає позаду YoshiCat, сподіваючись поцупити його капелюх.', opcoes: ['Раптом обернутися: «Добрий вечір, Fygmo II»', 'Нявкнути у відповідь і віддати капелюх із ввічливості', 'Тікати, бо незнайомий кіт — поганий знак'], correta: 0 }
      ],
      quemEstaMascaradoVitoria: 'Викрито. Fygmo і Fygmo II знімають маски, сміються й обіцяють поводитися чемно до Попільної середи. Хода йде далі, тепер усі на видноті.',
      quemEstaMascaradoDerrota: 'Цього разу ряджений вислизає, насвистуючи, з плащем на вітрі. Ніхто не ображається: це ж Карнавал, і нічого не втрачено.'
    },
    ru: {
      faixa: 'В Усадьбе Карнавал!',
      titulo: 'Карнавал в Усадьбе',
      subtitulo: 'Несколько дней Карнавала, а главный день приходится на вторник.',
      diaGrandeAviso: 'Сегодня карнавальный вторник! Награды удваиваются.',
      tarefaFeitaHoje: 'сегодня уже сделано',
      btnCorso: 'Шествие',
      btnFantasias: 'Костюмы',
      btnQuemEstaMascarado: 'Кто под маской?',
      btnVoltar: 'Назад',

      corsoTitulo: 'Шествие в Усадьбе',
      corsoJaFeitaHoje: 'Сегодня шествие уже было. Завтрашнее будет только завтра.',
      corsoSucesso: 'Шествие проходит через Усадьбу с большим размахом: украшенные повозки, музыка и конфетти даже в ушах у Chizo. YoshiCat шагает с гордо поднятой головой, и Усадьба прослывает самой весёлой в округе.',

      fantasiasTitulo: 'Костюмы',
      fantasiasJaFeitaHoje: 'Костюмы на сегодня уже есть. Новые будут завтра.',
      fantasiasFalta: 'Для костюмов ещё не хватает капель. Собери ещё и возвращайся.',
      fantasiasSucesso: 'Маски, перья, блёстки и много клея: костюмы готовы! Chizo отказывается надевать шляпу, но соглашается на бантик.',

      quemEstaMascaradoTitulo: 'Кто под маской?',
      quemEstaMascaradoSubtitulo: 'Fygmo и Fygmo II пришли в масках',
      quemEstaMascaradoJaFeitaHoje: 'Сегодня ряженые уже разоблачены. Завтра будут новые маскировки.',
      quemEstaMascaradoCenas: [
        { situacao: 'Ряженый в длинном плаще кружит вокруг стола со сладостями: из-под капюшона выглядывают розовые уши, а походка совсем не убедительная.', opcoes: ['Церемонно поприветствовать его и предложить место за столом', 'Узнать Fygmo по ушам и велеть оставить сладости', 'Похвалить костюм и позволить ему угощаться: Карнавал же'], correta: 1 },
        { situacao: 'Двое ряженых пытаются попасть в шествие, притворяясь одним: Fygmo сидит на плечах у Fygmo II, а сверху длинное пальто.', opcoes: ['Аплодировать такому загадочному двухголовому господину', 'Закрыть ворота шествия, чтобы больше никто не вошёл', 'Пересчитать уши и пригласить их идти в шествии без маскировки'], correta: 2 },
        { situacao: 'Fygmo II надел кошачью маску и тихонько мяукает за спиной у YoshiCat: вдруг удастся утащить шляпу.', opcoes: ['Резко обернуться: «Добрый вечер, Fygmo II»', 'Мяукнуть в ответ и из вежливости отдать ему шляпу', 'Убежать: незнакомый кот не к добру'], correta: 0 }
      ],
      quemEstaMascaradoVitoria: 'Разоблачены. Fygmo и Fygmo II снимают маски, смеются и обещают вести себя хорошо до Пепельной среды. Шествие идёт дальше, теперь все без масок.',
      quemEstaMascaradoDerrota: 'На этот раз ряженый ускользнул, насвистывая, в развевающемся плаще. Никто не в обиде: Карнавал же, и ничего не потеряно.'
    },
    hi: {
      faixa: 'फ़ार्म पर कार्निवल है!',
      titulo: 'फ़ार्म पर कार्निवल',
      subtitulo: 'कार्निवल के कुछ दिन, और मुख्य दिन मंगलवार को।',
      diaGrandeAviso: 'आज कार्निवल का मंगलवार है! इनाम दोगुने गिने जाते हैं।',
      tarefaFeitaHoje: 'आज हो चुका',
      btnCorso: 'झाँकियों की परेड',
      btnFantasias: 'पोशाकें',
      btnQuemEstaMascarado: 'नक़ाब में कौन है?',
      btnVoltar: 'वापस',
      corsoTitulo: 'फ़ार्म पर झाँकियों की परेड',
      corsoJaFeitaHoje: 'आज परेड हो चुकी है। कल की परेड कल ही।',
      corsoSucesso: 'परेड बड़ी धूम से फ़ार्म से गुज़रती है: सजी हुई गाड़ियाँ, संगीत और Chizo के कानों तक में रंगीन काग़ज़ के टुकड़े। YoshiCat सिर ऊँचा करके चलता है और फ़ार्म मौज-मस्ती के लिए मशहूर हो जाता है।',
      fantasiasTitulo: 'पोशाकें',
      fantasiasJaFeitaHoje: 'आज के लिए पोशाकें तैयार हैं। कल की पोशाकें कल।',
      fantasiasFalta: 'पोशाकों के लिए अभी बूँदें कम हैं। और जमा कीजिए और फिर आइए।',
      fantasiasSucesso: 'मुखौटे, पंख, सितारे और ढेर सारा गोंद: पोशाकें तैयार हैं! Chizo टोपी पहनने से मना कर देता है, पर एक फ़ीता मान लेता है।',
      quemEstaMascaradoTitulo: 'नक़ाब में कौन है?',
      quemEstaMascaradoSubtitulo: 'Fygmo और Fygmo II नक़ाब पहनकर आए हैं',
      quemEstaMascaradoJaFeitaHoje: 'आज नक़ाबपोश पहचाने जा चुके हैं। कल और भेस होंगे।',
      quemEstaMascaradoCenas: [
        { situacao: 'लंबे लबादे वाला एक नक़ाबपोश मिठाइयों की मेज़ के चक्कर लगा रहा है, हुड से दो गुलाबी कान झाँक रहे हैं और उसकी चाल ज़रा भी भरोसेमंद नहीं।', opcoes: ['उसका बड़े अदब से स्वागत करना और मेज़ पर जगह देना', 'कानों से Fygmo को पहचानना और मिठाइयाँ छोड़ने को कहना', 'भेस की तारीफ़ करना और उसे ख़ुद लेने देना, आख़िर कार्निवल है'], correta: 1 },
        { situacao: 'दो नक़ाबपोश एक बनकर परेड में घुसने की कोशिश करते हैं: Fygmo, Fygmo II के कंधों पर, ऊपर से एक लंबा ओवरकोट।', opcoes: ['दो सिरों वाले इतने रहस्यमय सज्जन के लिए ताली बजाना', 'परेड का फाटक बंद करना ताकि कोई और न घुसे', 'कान गिनना और उन्हें खुलेआम परेड में चलने का न्योता देना'], correta: 2 },
        { situacao: 'Fygmo II ने बिल्ली का मुखौटा पहना है और YoshiCat के पीछे धीरे से म्याऊँ कर रहा है, इस फ़िराक़ में कि उसकी टोपी ले उड़े।', opcoes: ['अचानक पलटना: «शुभ रात्रि, Fygmo II»', 'जवाब में म्याऊँ करना और शिष्टाचार में टोपी उसे दे देना', 'भाग जाना, अनजान बिल्ली बुरा संकेत है'], correta: 0 }
      ],
      quemEstaMascaradoVitoria: 'पकड़े गए। Fygmo और Fygmo II मुखौटे उतारते हैं, हँसते हैं और राख बुधवार तक ठीक से रहने का वादा करते हैं। परेड चलती रहती है, अब सब खुले चेहरे के साथ।',
      quemEstaMascaradoDerrota: 'इस बार नक़ाबपोश सीटी बजाता हुआ, हवा में लबादा लहराते हुए बच निकला। कोई बुरा नहीं मानता: कार्निवल है, और कुछ नहीं खोया।'
    },
    ind: {
      faixa: 'Karnaval di Quinta!',
      titulo: 'Karnaval di Quinta',
      subtitulo: 'Beberapa hari Karnaval, dengan hari besarnya pada hari Selasa.',
      diaGrandeAviso: 'Hari ini Selasa Karnaval! Hadiahnya dihitung dua kali lipat.',
      tarefaFeitaHoje: 'sudah dilakukan hari ini',
      btnCorso: 'Pawai',
      btnFantasias: 'Kostum',
      btnQuemEstaMascarado: 'Siapa yang Bertopeng?',
      btnVoltar: 'Kembali',

      corsoTitulo: 'Pawai di Quinta',
      corsoJaFeitaHoje: 'Hari ini sudah ada pawai. Pawai berikutnya baru besok.',
      corsoSucesso: 'Pawai melewati Quinta dengan meriah: mobil hias, musik, dan konfeti sampai ke telinga Chizo. YoshiCat berarak dengan kepala tegak dan Quinta jadi terkenal sebagai tempat yang paling suka berpesta.',

      fantasiasTitulo: 'Kostum',
      fantasiasJaFeitaHoje: 'Kostum untuk hari ini sudah ada. Yang untuk besok, besok saja.',
      fantasiasFalta: 'Tetes untuk kostumnya masih kurang. Kumpulkan lagi lalu kembali ke sini.',
      fantasiasSucesso: 'Topeng, bulu, payet, dan banyak lem: kostumnya sudah jadi! Chizo menolak memakai topi, tapi mau memakai pita.',

      quemEstaMascaradoTitulo: 'Siapa yang Bertopeng?',
      quemEstaMascaradoSubtitulo: 'Fygmo dan Fygmo II datang bertopeng',
      quemEstaMascaradoJaFeitaHoje: 'Hari ini kamu sudah menebak yang bertopeng. Besok ada penyamaran lagi.',
      quemEstaMascaradoCenas: [
        { situacao: 'Seseorang bertopeng dengan jubah panjang mengitari meja kue, dengan sepasang telinga merah muda menyembul dari tudungnya dan langkah yang sama sekali tidak meyakinkan.', opcoes: ['Menyapanya dengan hormat dan menawarinya kursi di meja', 'Mengenali Fygmo dari telinganya dan menyuruhnya melepaskan kue', 'Memuji penyamarannya dan membiarkannya mengambil kue, kan Karnaval'], correta: 1 },
        { situacao: 'Dua orang bertopeng mencoba ikut pawai dengan berpura-pura menjadi satu: Fygmo di atas bahu Fygmo II, ditutupi mantel panjang.', opcoes: ['Bertepuk tangan untuk tamu berkepala dua yang misterius itu', 'Menutup gerbang pawai supaya tidak ada lagi yang masuk', 'Menghitung telinganya dan mengajak mereka berarak tanpa topeng'], correta: 2 },
        { situacao: 'Fygmo II memakai topeng kucing dan mengeong pelan di belakang YoshiCat, berharap bisa mengambil topinya.', opcoes: ['Berbalik tiba-tiba: «Selamat malam, Fygmo II»', 'Mengeong balik dan merelakan topinya, demi sopan santun', 'Lari, karena kucing yang tidak dikenal itu pertanda buruk'], correta: 0 }
      ],
      quemEstaMascaradoVitoria: 'Ketahuan. Fygmo dan Fygmo II melepas topeng, tertawa, dan berjanji berkelakuan baik sampai Rabu Abu. Pawai berlanjut, sekarang semua kelihatan wajahnya.',
      quemEstaMascaradoDerrota: 'Kali ini yang bertopeng lolos sambil bersiul, jubahnya berkibar. Tidak ada yang marah: ini Karnaval, dan tidak ada yang hilang.'
    },
    ar: {
      faixa: 'إنه الكرنفال في المزرعة!',
      titulo: 'الكرنفال في المزرعة',
      subtitulo: 'بضعة أيام من الكرنفال، واليوم الكبير يوم الثلاثاء.',
      diaGrandeAviso: 'اليوم ثلاثاء الكرنفال! الجوائز مضاعفة.',
      tarefaFeitaHoje: 'تمت اليوم',
      btnCorso: 'الموكب',
      btnFantasias: 'الأزياء التنكرية',
      btnQuemEstaMascarado: 'من المتنكر؟',
      btnVoltar: 'رجوع',
      corsoTitulo: 'الموكب في المزرعة',
      corsoJaFeitaHoje: 'مر الموكب اليوم. موكب الغد يبقى للغد.',
      corsoSucesso: 'يمر الموكب بالمزرعة في احتفال كبير: عربات مزينة وموسيقى وقصاصات ملونة حتى في أذني Chizo. يسير YoshiCat مرفوع الرأس، وتشتهر المزرعة بحب المرح.',
      fantasiasTitulo: 'الأزياء التنكرية',
      fantasiasJaFeitaHoje: 'لديك أزياء لليوم. أزياء الغد تبقى للغد.',
      fantasiasFalta: 'ما زالت تنقص القطرات للأزياء. يلزم جمع المزيد ثم العودة.',
      fantasiasSucesso: 'أقنعة وريش وترتر وكثير من الغراء: الأزياء جاهزة! يرفض Chizo لبس القبعة، لكنه يقبل بشريطة.',
      quemEstaMascaradoTitulo: 'من المتنكر؟',
      quemEstaMascaradoSubtitulo: 'جاء Fygmo وFygmo II بالأقنعة',
      quemEstaMascaradoJaFeitaHoje: 'كشفت المتنكرين اليوم. غدا تنكرات أخرى.',
      quemEstaMascaradoCenas: [
        { situacao: 'متنكر بعباءة طويلة يدور حول مائدة الحلويات، وأذنان ورديتان تطلان من القلنسوة، ومشيته غير مقنعة أبدا.', opcoes: ['تحيته بكل رسمية وتقديم مكان له على المائدة', 'معرفة Fygmo من أذنيه والطلب منه ترك الحلويات', 'مدح التنكر وتركه يأخذ ما يريد، فهو الكرنفال'], correta: 1 },
        { situacao: 'متنكران يحاولان دخول الموكب متظاهرين بأنهما واحد: Fygmo على كتفي Fygmo II، وفوقهما معطف طويل.', opcoes: ['التصفيق للسيد ذي الرأسين، ما أغمضه', 'إغلاق بوابة الموكب كي لا يدخل أحد آخر', 'عد الآذان ودعوتهما إلى السير مكشوفين'], correta: 2 },
        { situacao: 'وضع Fygmo II قناع قط ويموء بصوت خافت خلف YoshiCat، لعله يأخذ قبعته.', opcoes: ['الالتفات فجأة: «مساء الخير، Fygmo II»', 'المواء ردا عليه وترك القبعة له، من باب اللطف', 'الهرب، فالقط الغريب فأل سيئ'], correta: 0 }
      ],
      quemEstaMascaradoVitoria: 'انكشفا. ينزع Fygmo وFygmo II القناعين ويضحكان ويعدان بحسن السلوك حتى أربعاء الرماد. ويتابع الموكب سيره، والجميع مكشوفو الوجوه الآن.',
      quemEstaMascaradoDerrota: 'هذه المرة نجا المتنكر وهو يصفر، وعباءته في الريح. لا أحد يغضب: إنه الكرنفال، ولم يضع شيء.'
    }
  },
  pascoa: {
    pt: {
      faixa: 'É Páscoa na Quinta!',
      titulo: 'Páscoa na Quinta',
      subtitulo: 'Uns dias de Páscoa, com o dia grande no domingo.',
      diaGrandeAviso: 'Hoje é domingo de Páscoa! Os prémios contam a dobrar.',
      tarefaFeitaHoje: 'já feita hoje',
      btnFolar: 'Folar',
      btnAmendoas: 'Amêndoas',
      btnOvos: 'Os Ovos',
      btnVoltar: 'Voltar',

      folarTitulo: 'O Folar',
      folarJaFeitaHoje: 'Hoje já houve folar. O de amanhã só amanhã.',
      folarSucesso: 'O folar sai do forno quentinho e cheiroso. O YoshiCat corta fatias para todos, e até o Chizo espera pela sua.',

      amendoasTitulo: 'As Amêndoas',
      amendoasJaFeitaHoje: 'Já tens amêndoas para hoje. As de amanhã ficam para amanhã.',
      amendoasFalta: 'Ainda faltam Gotas para as amêndoas. Junta mais e volta cá.',
      amendoasSucesso: 'As amêndoas ficam prontas, doces e estaladiças, em saquinhos atados com fita. O YoshiCat prova uma e o Fygmo II jura que não viu nada.',

      ovosTitulo: 'Os Ovos',
      ovosSubtitulo: 'Onde está o ovo?',
      ovosJaFeitaHoje: 'Hoje já encontraste o ovo. Amanhã há outro esconderijo.',
      ovosCenas: [
        { situacao: 'O YoshiCat escondeu o ovo onde o focinho do Fygmo não chega: bem no alto, fora do alcance de qualquer porco com ambições.', opcoes: ['No cesto do pátio, escondido debaixo de um pano', 'No alto da prateleira, atrás dos tachos de cobre', 'Debaixo da mesa, que ninguém procura onde se come'], correta: 1 },
        { situacao: 'O Fygmo II finge que dorme e não sabe de nada. Mas o YoshiCat viu o ovo num sítio macio e quente, onde as galinhas têm autoridade.', opcoes: ['No balde da água, onde ninguém olharia', 'No muro de pedra do pátio, ao sol da manhã', 'Na palha do galinheiro, ainda morna'], correta: 2 },
        { situacao: 'O Chizo não levanta o focinho do chão e abana a cauda: o ovo está onde o ar cheira a folar acabado de sair do forno.', opcoes: ['Junto ao forno, onde o folar ainda fumega', 'Junto ao poço, onde só cheira a musgo', 'Junto à horta, onde cheira a terra e couves'], correta: 0 }
      ],
      ovosVitoria: 'Ovo encontrado. O Fygmo e o Fygmo II suspiram, juram que só passavam por ali e o ovo volta para a mesa, ao lado do folar.',
      ovosDerrota: 'Desta vez enganaste-te e o ovo mudou de dono. Nada se perdeu: amanhã há outro esconderijo.'
    },
    en: {
      faixa: 'It\'s Easter on the Quinta!',
      titulo: 'Easter on the Quinta',
      subtitulo: 'A few days of Easter, with the big day on Sunday.',
      diaGrandeAviso: 'Today is Easter Sunday! Prizes count double.',
      tarefaFeitaHoje: 'already done today',
      btnFolar: 'Folar',
      btnAmendoas: 'Almonds',
      btnOvos: 'The Eggs',
      btnVoltar: 'Back',

      folarTitulo: 'The Folar',
      folarJaFeitaHoje: 'There has already been folar today. Tomorrow\'s is for tomorrow.',
      folarSucesso: 'The folar comes out of the oven warm and fragrant. YoshiCat cuts slices for everyone, and even Chizo waits patiently for his.',

      amendoasTitulo: 'The Almonds',
      amendoasJaFeitaHoje: 'You already have almonds for today. Tomorrow\'s will wait until tomorrow.',
      amendoasFalta: 'You still need more Drops for the almonds. Gather some more and come back.',
      amendoasSucesso: 'The almonds are ready, sweet and crunchy, in little bags tied with ribbon. YoshiCat tries one and Fygmo II swears he saw nothing.',

      ovosTitulo: 'The Eggs',
      ovosSubtitulo: 'Where is the egg?',
      ovosJaFeitaHoje: 'Today you have already found the egg. Tomorrow there is another hiding place.',
      ovosCenas: [
        { situacao: 'YoshiCat hid the egg where Fygmo\'s snout cannot reach: way up high, out of range of any pig with ambitions.', opcoes: ['In the patio basket, hidden under a cloth', 'On the high shelf, behind the copper pots', 'Under the table, where nobody looks while eating'], correta: 1 },
        { situacao: 'Fygmo II pretends to sleep and knows nothing. But YoshiCat saw the egg somewhere soft and warm, where the hens are in charge.', opcoes: ['In the water bucket, where nobody would look', 'On the stone wall, in the morning sun', 'In the straw of the henhouse, still warm'], correta: 2 },
        { situacao: 'Chizo will not lift his nose from the ground and wags his tail: the egg is where the air smells of folar fresh from the oven.', opcoes: ['Next to the oven, where the folar still steams', 'Next to the well, where it only smells of moss', 'Next to the garden, where it smells of soil and cabbages'], correta: 0 }
      ],
      ovosVitoria: 'Egg found. Fygmo and Fygmo II sigh, swear they were only passing by, and the egg goes back on the table, next to the folar.',
      ovosDerrota: 'This time you got it wrong and the egg changed owners. Nothing was lost: tomorrow there is another hiding place.'
    },
    es: {
      faixa: '¡Es Pascua en la Quinta!',
      titulo: 'Pascua en la Quinta',
      subtitulo: 'Unos días de Pascua, con el día grande el domingo.',
      diaGrandeAviso: '¡Hoy es Domingo de Pascua! Los premios cuentan el doble.',
      tarefaFeitaHoje: 'ya hecha hoy',
      btnFolar: 'Folar',
      btnAmendoas: 'Almendras',
      btnOvos: 'Los Huevos',
      btnVoltar: 'Volver',

      folarTitulo: 'El Folar',
      folarJaFeitaHoje: 'Ya hubo folar hoy. El de mañana, mañana.',
      folarSucesso: 'El folar sale del horno calentito y oloroso. El YoshiCat corta porciones para todos, y hasta el Chizo espera la suya.',

      amendoasTitulo: 'Las Almendras',
      amendoasJaFeitaHoje: 'Ya tienes almendras para hoy. Las de mañana, para mañana.',
      amendoasFalta: 'Todavía faltan Gotas para las almendras. Junta más y vuelve.',
      amendoasSucesso: 'Las almendras están listas, dulces y crujientes, en bolsitas atadas con lazo. El YoshiCat prueba una y el Fygmo II jura que no vio nada.',

      ovosTitulo: 'Los Huevos',
      ovosSubtitulo: '¿Dónde está el huevo?',
      ovosJaFeitaHoje: 'Hoy ya has encontrado el huevo. Mañana hay otro escondite.',
      ovosCenas: [
        { situacao: 'El YoshiCat escondió el huevo donde el hocico del Fygmo no llega: bien en lo alto, fuera del alcance de cualquier cerdo con ambiciones.', opcoes: ['En el cesto del patio, escondido bajo un paño', 'En lo alto del estante, tras las ollas de cobre', 'Debajo de la mesa, donde nadie busca mientras come'], correta: 1 },
        { situacao: 'El Fygmo II finge dormir y no sabe nada. Pero el YoshiCat vio el huevo en un sitio blando y caliente, donde las gallinas mandan.', opcoes: ['En el cubo del agua, donde nadie miraría', 'En el muro del patio, al sol de la mañana', 'En la paja del gallinero, todavía tibia'], correta: 2 },
        { situacao: 'El Chizo no levanta el hocico del suelo y mueve la cola: el huevo está donde el aire huele a folar recién salido del horno.', opcoes: ['Junto al horno, donde el folar aún humea', 'Junto al pozo, donde solo huele a musgo', 'Junto al huerto, donde huele a tierra y a coles'], correta: 0 }
      ],
      ovosVitoria: 'Huevo encontrado. El Fygmo y el Fygmo II suspiran, juran que solo pasaban por allí y el huevo vuelve a la mesa, junto al folar.',
      ovosDerrota: 'Esta vez te has equivocado y el huevo cambió de dueño. No se perdió nada: mañana hay otro escondite.'
    },
    fr: {
      faixa: 'C’est Pâques à la Quinta !',
      titulo: 'Pâques à la Quinta',
      subtitulo: 'Quelques jours de Pâques, avec le grand jour le dimanche.',
      diaGrandeAviso: 'Aujourd’hui, c’est dimanche de Pâques ! Les récompenses comptent double.',
      tarefaFeitaHoje: 'déjà faite aujourd’hui',
      btnFolar: 'Folar',
      btnAmendoas: 'Amandes',
      btnOvos: 'Les Œufs',
      btnVoltar: 'Retour',

      folarTitulo: 'Le Folar',
      folarJaFeitaHoje: 'Il y a déjà eu du folar aujourd’hui. Celui de demain, ce sera demain.',
      folarSucesso: 'Le folar sort du four bien chaud et parfumé. YoshiCat coupe des parts pour tous, et même Chizo attend la sienne.',

      amendoasTitulo: 'Les Amandes',
      amendoasJaFeitaHoje: 'Tu as déjà des amandes pour aujourd’hui. Celles de demain, ce sera demain.',
      amendoasFalta: 'Il manque encore des Gouttes pour les amandes. Rassemble-en plus et reviens.',
      amendoasSucesso: 'Les amandes sont prêtes, douces et croquantes, dans de petits sachets noués d’un ruban. YoshiCat en goûte une et Fygmo II jure qu’il n’a rien vu.',

      ovosTitulo: 'Les Œufs',
      ovosSubtitulo: 'Où est l’œuf ?',
      ovosJaFeitaHoje: 'Aujourd’hui, tu as déjà trouvé l’œuf. Demain, il y a une autre cachette.',
      ovosCenas: [
        { situacao: 'YoshiCat a caché l’œuf là où le groin de Fygmo n’arrive pas : tout en haut, hors de portée de tout cochon ambitieux.', opcoes: ['Dans le panier de la cour, caché sous un linge', 'En haut de l’étagère, derrière les casseroles en cuivre', 'Sous la table, personne ne cherche là où l’on mange'], correta: 1 },
        { situacao: 'Fygmo II fait semblant de dormir et de ne rien savoir. Mais YoshiCat a vu l’œuf dans un endroit doux et chaud, où les poules font autorité.', opcoes: ['Dans le seau d’eau, où personne ne regarderait', 'Sur le mur de pierre de la cour, au soleil du matin', 'Dans la paille du poulailler, encore tiède'], correta: 2 },
        { situacao: 'Chizo ne lève pas le museau du sol et remue la queue : l’œuf est là où l’air sent le folar tout juste sorti du four.', opcoes: ['Près du four, où le folar fume encore', 'Près du puits, où ça ne sent que la mousse', 'Près du potager, où ça sent la terre et les choux'], correta: 0 }
      ],
      ovosVitoria: 'Œuf trouvé. Fygmo et Fygmo II soupirent, jurent qu’ils ne faisaient que passer, et l’œuf retourne sur la table, à côté du folar.',
      ovosDerrota: 'Raté cette fois : l’œuf a changé de propriétaire. Rien n’est perdu : demain, il y a une autre cachette.'
    },
    de: {
      faixa: 'Es ist Ostern auf der Quinta!',
      titulo: 'Ostern auf der Quinta',
      subtitulo: 'Ein paar Ostertage, mit dem großen Tag am Sonntag.',
      diaGrandeAviso: 'Heute ist Ostersonntag! Die Belohnungen zählen doppelt.',
      tarefaFeitaHoje: 'heute schon erledigt',
      btnFolar: 'Folar',
      btnAmendoas: 'Mandeln',
      btnOvos: 'Die Eier',
      btnVoltar: 'Zurück',

      folarTitulo: 'Der Folar',
      folarJaFeitaHoje: 'Heute gab es schon Folar. Der von morgen kommt morgen.',
      folarSucesso: 'Der Folar kommt heiß und duftend aus dem Ofen. YoshiCat schneidet Stücke für alle, und sogar Chizo wartet auf seins.',

      amendoasTitulo: 'Die Mandeln',
      amendoasJaFeitaHoje: 'Du hast für heute schon Mandeln. Die von morgen gibt es morgen.',
      amendoasFalta: 'Für die Mandeln fehlen noch Tropfen. Sammle mehr und komm wieder.',
      amendoasSucesso: 'Die Mandeln sind fertig, süß und knusprig, in kleinen Tütchen mit Band. YoshiCat probiert eine, und Fygmo II schwört, er habe nichts gesehen.',

      ovosTitulo: 'Die Eier',
      ovosSubtitulo: 'Wo ist das Ei?',
      ovosJaFeitaHoje: 'Du hast heute schon das Ei gefunden. Morgen gibt es ein neues Versteck.',
      ovosCenas: [
        { situacao: 'YoshiCat hat das Ei dort versteckt, wo Fygmos Schnauze nicht hinkommt: ganz oben, außer Reichweite jedes ehrgeizigen Schweins.', opcoes: ['Im Korb im Hof, unter einem Tuch versteckt', 'Oben auf dem Regal, hinter den Kupfertöpfen', 'Unter dem Tisch, niemand sucht dort, wo gegessen wird'], correta: 1 },
        { situacao: 'Fygmo II tut so, als schliefe er und wüsste von nichts. Aber YoshiCat hat das Ei an einem weichen, warmen Ort gesehen, wo die Hühner das Sagen haben.', opcoes: ['Im Wassereimer, wo niemand nachsehen würde', 'Auf der Steinmauer im Hof, in der Morgensonne', 'Im Stroh des Hühnerstalls, noch warm'], correta: 2 },
        { situacao: 'Chizo hebt die Nase nicht vom Boden und wedelt mit dem Schwanz: Das Ei liegt dort, wo die Luft nach frisch gebackenem Folar riecht.', opcoes: ['Beim Ofen, wo der Folar noch dampft', 'Beim Brunnen, wo es nur nach Moos riecht', 'Beim Gemüsegarten, wo es nach Erde und Kohl riecht'], correta: 0 }
      ],
      ovosVitoria: 'Ei gefunden. Fygmo und Fygmo II seufzen, schwören, sie seien nur auf der Durchreise gewesen, und das Ei kommt zurück auf den Tisch, neben den Folar.',
      ovosDerrota: 'Diesmal verfehlt: Das Ei hat den Besitzer gewechselt. Nichts ist verloren: Morgen gibt es ein neues Versteck.'
    },
    it: {
      faixa: 'È Pasqua alla Quinta!',
      titulo: 'Pasqua alla Quinta',
      subtitulo: 'Qualche giorno di Pasqua, con il giorno grande la domenica.',
      diaGrandeAviso: 'Oggi è domenica di Pasqua! I premi valgono il doppio.',
      tarefaFeitaHoje: 'già fatta oggi',
      btnFolar: 'Folar',
      btnAmendoas: 'Mandorle',
      btnOvos: 'Le Uova',
      btnVoltar: 'Indietro',

      folarTitulo: 'Il Folar',
      folarJaFeitaHoje: 'Oggi il folar c’è già stato. Quello di domani sarà domani.',
      folarSucesso: 'Il folar esce dal forno caldo e profumato. YoshiCat taglia le fette per tutti, e perfino Chizo aspetta la sua.',

      amendoasTitulo: 'Le Mandorle',
      amendoasJaFeitaHoje: 'Hai già le mandorle per oggi. Quelle di domani saranno domani.',
      amendoasFalta: 'Per le mandorle mancano ancora Gocce. Mettine insieme di più e torna.',
      amendoasSucesso: 'Le mandorle sono pronte, dolci e croccanti, in sacchettini legati con un nastro. YoshiCat ne assaggia una, e Fygmo II giura di non aver visto niente.',

      ovosTitulo: 'Le Uova',
      ovosSubtitulo: 'Dov’è l’uovo?',
      ovosJaFeitaHoje: 'Oggi hai già trovato l’uovo. Domani c’è un altro nascondiglio.',
      ovosCenas: [
        { situacao: 'YoshiCat ha nascosto l’uovo dove il muso di Fygmo non arriva: in alto, fuori portata per qualunque maiale ambizioso.', opcoes: ['Nel cesto del cortile, nascosto sotto un panno', 'In cima alla mensola, dietro le pentole di rame', 'Sotto il tavolo, nessuno cerca dove si mangia'], correta: 1 },
        { situacao: 'Fygmo II finge di dormire e di non sapere nulla. Ma YoshiCat ha visto l’uovo in un posto morbido e caldo, dove le galline comandano.', opcoes: ['Nel secchio dell’acqua, dove nessuno guarderebbe', 'Sul muro di pietra del cortile, al sole del mattino', 'Nella paglia del pollaio, ancora tiepida'], correta: 2 },
        { situacao: 'Chizo non stacca il naso da terra e scodinzola: l’uovo è dove l’aria sa di folar appena sfornato.', opcoes: ['Vicino al forno, dove il folar fuma ancora', 'Vicino al pozzo, dove c’è solo odore di muschio', 'Vicino all’orto, dove c’è odore di terra e di cavoli'], correta: 0 }
      ],
      ovosVitoria: 'Uovo trovato. Fygmo e Fygmo II sospirano, giurano di essere solo di passaggio, e l’uovo torna sul tavolo, accanto al folar.',
      ovosDerrota: 'Mancato stavolta: l’uovo ha cambiato padrone. Non si è perso nulla: domani c’è un altro nascondiglio.'
    },
    uk: {
      faixa: 'У Quinta Великдень!',
      titulo: 'Великдень у Quinta',
      subtitulo: 'Кілька днів Великодня, а головний день — неділя.',
      diaGrandeAviso: 'Сьогодні Великодня неділя! Нагороди подвоюються.',
      tarefaFeitaHoje: 'сьогодні вже зроблено',
      btnFolar: 'Folar',
      btnAmendoas: 'Мигдаль',
      btnOvos: 'Яйця',
      btnVoltar: 'Назад',

      folarTitulo: 'Folar',
      folarJaFeitaHoje: 'Сьогодні Folar уже був. Завтрашній — лише завтра.',
      folarSucesso: 'Folar виходить із печі теплий і запашний. YoshiCat ріже шматки для всіх, і навіть Chizo чекає на свій.',

      amendoasTitulo: 'Мигдаль у цукрі',
      amendoasJaFeitaHoje: 'Мигдаль на сьогодні вже є. Завтрашній — завтра.',
      amendoasFalta: 'Для мигдалю ще бракує Крапель. Збери більше й повертайся.',
      amendoasSucesso: 'Мигдаль готовий, солодкий і хрусткий, у торбинках, перев’язаних стрічкою. YoshiCat куштує один, а Fygmo II клянеться, що нічого не бачив.',

      ovosTitulo: 'Яйця',
      ovosSubtitulo: 'Де яйце?',
      ovosJaFeitaHoje: 'Сьогодні яйце вже знайдено. Завтра буде нова схованка.',
      ovosCenas: [
        { situacao: 'YoshiCat сховав яйце туди, куди рильце Fygmo не дістане: дуже високо, поза досяжністю будь-якої свині з амбіціями.', opcoes: ['У кошику на подвір’ї, під рушником', 'Нагорі на полиці, за мідними каструлями', 'Під столом, бо там, де їдять, ніхто не шукає'], correta: 1 },
        { situacao: 'Fygmo II вдає, що спить і нічого не знає. Але YoshiCat бачив яйце в м’якому й теплому місці, де порядкують кури.', opcoes: ['У відрі з водою, куди ніхто не зазирне', 'На кам’яному мурі подвір’я, на ранковому сонці', 'У соломі курника, ще теплій'], correta: 2 },
        { situacao: 'Chizo не відриває носа від землі й махає хвостом: яйце там, де пахне щойно спеченим Folar.', opcoes: ['Біля печі, де Folar іще парує', 'Біля криниці, де пахне лише мохом', 'Біля городу, де пахне землею й капустою'], correta: 0 }
      ],
      ovosVitoria: 'Яйце знайдено. Fygmo і Fygmo II зітхають, клянуться, що лише проходили повз, і яйце повертається на стіл, поруч із Folar.',
      ovosDerrota: 'Цього разу не вгадано, і яйце змінює власника. Нічого не втрачено: завтра буде нова схованка.'
    },
    ru: {
      faixa: 'В Усадьбе Пасха!',
      titulo: 'Пасха в Усадьбе',
      subtitulo: 'Несколько пасхальных дней, а главный день приходится на воскресенье.',
      diaGrandeAviso: 'Сегодня пасхальное воскресенье! Награды удваиваются.',
      tarefaFeitaHoje: 'сегодня уже сделано',
      btnFolar: 'Фолар',
      btnAmendoas: 'Миндаль',
      btnOvos: 'Яйца',
      btnVoltar: 'Назад',

      folarTitulo: 'Фолар',
      folarJaFeitaHoje: 'Сегодня фолар уже был. Завтрашний будет только завтра.',
      folarSucesso: 'Фолар выходит из печи горячим и душистым. YoshiCat режет куски для всех, и даже Chizo ждёт свой.',

      amendoasTitulo: 'Миндаль',
      amendoasJaFeitaHoje: 'Миндаль на сегодня уже есть. Новый будет завтра.',
      amendoasFalta: 'Для миндаля ещё не хватает капель. Собери ещё и возвращайся.',
      amendoasSucesso: 'Засахаренный миндаль готов, сладкий и хрустящий, в мешочках, перевязанных ленточкой. YoshiCat пробует один, а Fygmo II клянётся, что ничего не видел.',

      ovosTitulo: 'Яйца',
      ovosSubtitulo: 'Где яйцо?',
      ovosJaFeitaHoje: 'Сегодня яйцо уже найдено. Завтра будет новый тайник.',
      ovosCenas: [
        { situacao: 'YoshiCat спрятал яйцо туда, куда пятачок Fygmo не дотянется: высоко-высоко, вне досягаемости любой честолюбивой свиньи.', opcoes: ['В корзине во дворе, под тряпкой', 'Высоко на полке, за медными кастрюлями', 'Под столом: там, где едят, никто не ищет'], correta: 1 },
        { situacao: 'Fygmo II притворяется, что спит и ничего не знает. Но YoshiCat видел яйцо в мягком и тёплом месте, где командуют куры.', opcoes: ['В ведре с водой, куда никто не заглянет', 'На каменной ограде во дворе, под утренним солнцем', 'В соломе курятника, ещё тёплой'], correta: 2 },
        { situacao: 'Chizo не отрывает носа от земли и виляет хвостом: яйцо там, где пахнет только что испечённым фоларом.', opcoes: ['У печи, где фолар ещё дымится', 'У колодца, где пахнет только мхом', 'У огорода, где пахнет землёй и капустой'], correta: 0 }
      ],
      ovosVitoria: 'Яйцо найдено. Fygmo и Fygmo II вздыхают, клянутся, что просто проходили мимо, и яйцо возвращается на стол, рядом с фоларом.',
      ovosDerrota: 'На этот раз ошибка, и у яйца сменился хозяин. Ничего не потеряно: завтра будет новый тайник.'
    },
    hi: {
      faixa: 'फ़ार्म पर ईस्टर है!',
      titulo: 'फ़ार्म पर ईस्टर',
      subtitulo: 'ईस्टर के कुछ दिन, और मुख्य दिन रविवार को।',
      diaGrandeAviso: 'आज ईस्टर का रविवार है! इनाम दोगुने गिने जाते हैं।',
      tarefaFeitaHoje: 'आज हो चुका',
      btnFolar: 'फ़ुलार',
      btnAmendoas: 'मीठे बादाम',
      btnOvos: 'अंडे',
      btnVoltar: 'वापस',
      folarTitulo: 'फ़ुलार',
      folarJaFeitaHoje: 'आज फ़ुलार बन चुका है। कल का फ़ुलार कल ही।',
      folarSucesso: 'फ़ुलार ओवन से गरमागरम और ख़ुशबूदार निकलता है। YoshiCat सबके लिए टुकड़े काटता है, और Chizo भी अपने टुकड़े का इंतज़ार करता है।',
      amendoasTitulo: 'मीठे बादाम',
      amendoasJaFeitaHoje: 'आज के लिए मीठे बादाम तैयार हैं। कल के बादाम कल।',
      amendoasFalta: 'मीठे बादामों के लिए अभी बूँदें कम हैं। और जमा कीजिए और फिर आइए।',
      amendoasSucesso: 'मीठे बादाम तैयार हैं, मीठे और कुरकुरे, फ़ीते से बँधी छोटी थैलियों में। YoshiCat एक चखता है और Fygmo II क़सम खाता है कि उसने कुछ नहीं देखा।',
      ovosTitulo: 'अंडे',
      ovosSubtitulo: 'अंडा कहाँ है?',
      ovosJaFeitaHoje: 'आज अंडा मिल चुका है। कल छिपाने की नई जगह होगी।',
      ovosCenas: [
        { situacao: 'YoshiCat ने अंडा वहाँ छिपाया है जहाँ Fygmo का थूथन नहीं पहुँचता: बहुत ऊँचाई पर, किसी भी महत्वाकांक्षी सूअर की पहुँच से बाहर।', opcoes: ['आँगन की टोकरी में, एक कपड़े के नीचे छिपा', 'ऊँची ताक पर, ताँबे के पतीलों के पीछे', 'मेज़ के नीचे, जहाँ खाना खाते हैं वहाँ कोई नहीं ढूँढता'], correta: 1 },
        { situacao: 'Fygmo II सोने का नाटक करता है और कुछ नहीं जानता। पर YoshiCat ने अंडा एक नरम और गरम जगह पर देखा, जहाँ मुर्ग़ियों का हुक्म चलता है।', opcoes: ['पानी की बाल्टी में, जहाँ कोई न झाँके', 'आँगन की पत्थर की दीवार पर, सुबह की धूप में', 'मुर्ग़ीख़ाने की पुआल में, अभी भी गुनगुना'], correta: 2 },
        { situacao: 'Chizo ज़मीन से थूथन नहीं उठाता और पूँछ हिलाता है: अंडा वहाँ है जहाँ हवा में ओवन से अभी निकले फ़ुलार की ख़ुशबू है।', opcoes: ['ओवन के पास, जहाँ फ़ुलार से अभी भाप उठ रही है', 'कुएँ के पास, जहाँ सिर्फ़ काई की गंध है', 'सब्ज़ियों की क्यारी के पास, जहाँ मिट्टी और पत्तागोभी की गंध है'], correta: 0 }
      ],
      ovosVitoria: 'अंडा मिल गया। Fygmo और Fygmo II आह भरते हैं, क़सम खाते हैं कि वे बस वहाँ से गुज़र रहे थे, और अंडा फ़ुलार के बग़ल में मेज़ पर लौट आता है।',
      ovosDerrota: 'इस बार अंदाज़ा ग़लत निकला और अंडे का मालिक बदल गया। कुछ नहीं खोया: कल छिपाने की नई जगह होगी।'
    },
    ind: {
      faixa: 'Paskah di Quinta!',
      titulo: 'Paskah di Quinta',
      subtitulo: 'Beberapa hari Paskah, dengan hari besarnya pada hari Minggu.',
      diaGrandeAviso: 'Hari ini Minggu Paskah! Hadiahnya dihitung dua kali lipat.',
      tarefaFeitaHoje: 'sudah dilakukan hari ini',
      btnFolar: 'Folar',
      btnAmendoas: 'Almond',
      btnOvos: 'Telur',
      btnVoltar: 'Kembali',

      folarTitulo: 'Folar',
      folarJaFeitaHoje: 'Hari ini sudah ada Folar. Yang berikutnya baru besok.',
      folarSucesso: 'Folar keluar dari oven, hangat dan harum. YoshiCat memotongnya untuk semua, bahkan Chizo menunggu bagiannya.',

      amendoasTitulo: 'Almond',
      amendoasJaFeitaHoje: 'Almond untuk hari ini sudah ada. Yang untuk besok, besok saja.',
      amendoasFalta: 'Tetes untuk almondnya masih kurang. Kumpulkan lagi lalu kembali ke sini.',
      amendoasSucesso: 'Almond bergula sudah siap, manis dan renyah, di kantong-kantong kecil berikat pita. YoshiCat mencicipi satu dan Fygmo II bersumpah tidak melihat apa-apa.',

      ovosTitulo: 'Telur',
      ovosSubtitulo: 'Di mana telurnya?',
      ovosJaFeitaHoje: 'Hari ini kamu sudah menemukan telurnya. Besok ada tempat persembunyian lain.',
      ovosCenas: [
        { situacao: 'YoshiCat menyembunyikan telur di tempat yang tidak terjangkau moncong Fygmo: tinggi sekali, jauh dari babi mana pun yang punya ambisi.', opcoes: ['Di keranjang di halaman, tersembunyi di bawah kain', 'Di atas rak paling tinggi, di belakang panci tembaga', 'Di bawah meja, karena tidak ada yang mencari di tempat makan'], correta: 1 },
        { situacao: 'Fygmo II pura-pura tidur dan tidak tahu apa-apa. Tapi YoshiCat melihat telurnya di tempat yang empuk dan hangat, tempat para ayam berkuasa.', opcoes: ['Di ember air, tempat yang tidak akan dilihat siapa pun', 'Di tembok batu halaman, kena matahari pagi', 'Di jerami kandang ayam, yang masih hangat'], correta: 2 },
        { situacao: 'Chizo tidak mengangkat moncongnya dari tanah dan mengibaskan ekor: telurnya ada di tempat yang beraroma Folar yang baru keluar dari oven.', opcoes: ['Di dekat oven, tempat Folar masih mengepul', 'Di dekat sumur, yang cuma beraroma lumut', 'Di dekat kebun sayur, yang beraroma tanah dan kubis'], correta: 0 }
      ],
      ovosVitoria: 'Telurnya ketemu. Fygmo dan Fygmo II mendesah, bersumpah cuma lewat, dan telurnya kembali ke meja, di samping Folar.',
      ovosDerrota: 'Kali ini tebakanmu meleset dan telurnya berpindah tangan. Tidak ada yang hilang: besok ada tempat persembunyian lain.'
    },
    ar: {
      faixa: 'إنه عيد الفصح في المزرعة!',
      titulo: 'عيد الفصح في المزرعة',
      subtitulo: 'بضعة أيام من عيد الفصح، واليوم الكبير يوم الأحد.',
      diaGrandeAviso: 'اليوم أحد الفصح! الجوائز مضاعفة.',
      tarefaFeitaHoje: 'تمت اليوم',
      btnFolar: 'الفولار',
      btnAmendoas: 'حلوى اللوز',
      btnOvos: 'البيض',
      btnVoltar: 'رجوع',
      folarTitulo: 'الفولار',
      folarJaFeitaHoje: 'كان هناك فولار اليوم. فولار الغد يبقى للغد.',
      folarSucesso: 'يخرج الفولار من الفرن ساخنا وعطرا. يقطع YoshiCat شرائح للجميع، وحتى Chizo ينتظر شريحته.',
      amendoasTitulo: 'حلوى اللوز',
      amendoasJaFeitaHoje: 'لديك حلوى اللوز لليوم. حلوى الغد تبقى للغد.',
      amendoasFalta: 'ما زالت تنقص القطرات لحلوى اللوز. يلزم جمع المزيد ثم العودة.',
      amendoasSucesso: 'حلوى اللوز جاهزة، حلوة ومقرمشة، في أكياس صغيرة مربوطة بشريط. يتذوق YoshiCat واحدة، ويقسم Fygmo II أنه لم ير شيئا.',
      ovosTitulo: 'البيض',
      ovosSubtitulo: 'أين البيضة؟',
      ovosJaFeitaHoje: 'وجدت البيضة اليوم. غدا مخبأ آخر.',
      ovosCenas: [
        { situacao: 'أخفى YoshiCat البيضة حيث لا يصل خطم Fygmo: في الأعلى تماما، بعيدا عن متناول أي خنزير طموح.', opcoes: ['في سلة الفناء، مخبأة تحت قماشة', 'في أعلى الرف، خلف قدور النحاس', 'تحت المائدة، فلا أحد يبحث حيث يؤكل'], correta: 1 },
        { situacao: 'يتظاهر Fygmo II بالنوم وبأنه لا يعرف شيئا. لكن YoshiCat رأى البيضة في مكان ناعم ودافئ، حيث السلطة للدجاج.', opcoes: ['في دلو الماء، حيث لا ينظر أحد', 'على السور الحجري للفناء، تحت شمس الصباح', 'في قش قن الدجاج، وما زال دافئا'], correta: 2 },
        { situacao: 'لا يرفع Chizo خطمه عن الأرض ويهز ذيله: البيضة حيث تفوح رائحة فولار خرج للتو من الفرن.', opcoes: ['بجانب الفرن، حيث ما زال الفولار يتصاعد منه البخار', 'بجانب البئر، حيث لا رائحة إلا الطحلب', 'بجانب البستان، حيث رائحة التراب والملفوف'], correta: 0 }
      ],
      ovosVitoria: 'وجدت البيضة. يتنهد Fygmo وFygmo II ويقسمان أنهما كانا مارين فقط، وتعود البيضة إلى المائدة بجانب الفولار.',
      ovosDerrota: 'أخطأت هذه المرة وتغير صاحب البيضة. لم يضع شيء: غدا مخبأ آخر.'
    }
  },
  reis: {
    pt: {
      faixa: 'Há Janeiras na Quinta!',
      titulo: 'Reis e Janeiras na Quinta',
      subtitulo: 'Do Ano Novo ao Dia de Reis, com o dia grande no Dia de Reis.',
      diaGrandeAviso: 'Hoje é Dia de Reis! Os prémios contam a dobrar.',
      tarefaFeitaHoje: 'já feita hoje',
      modoTesteAviso: '(Modo de teste: nada ficou gravado.)',
      btnJaneiras: 'Cantar as Janeiras',
      btnFava: 'A Fava',
      btnBoloReis: 'Bolo-Rei de Reis',
      btnVoltar: 'Voltar',

      janeirasTitulo: 'As Janeiras',
      janeirasSubtitulo: 'O Fygmo e o Fygmo II juntam-se ao grupo',
      janeirasJaFeitaHoje: 'Já cantaste as Janeiras hoje. Amanhã há mais portas.',
      janeirasCenas: [
        { situacao: 'À primeira porta, o Fygmo junta-se ao grupo e canta tão alto e tão desafinado que os vizinhos fecham as janelas.', opcoes: ['Cantar ainda mais alto, só para o abafar', 'Pedir-lhe que faça só o coro, baixinho', 'Mudar de rua e deixá-lo lá sozinho a cantar'], correta: 1 },
        { situacao: 'O Fygmo II corre à frente e bate a todas as portas antes de o grupo chegar, para ficar com o que os vizinhos oferecem.', opcoes: ['Pô-lo no fim do grupo, ao lado do Chizo', 'Deixá-lo ir, que poupa trabalho ao grupo', 'Bater também às portas, mas mais depressa'], correta: 0 },
        { situacao: 'A meio da cantiga, o YoshiCat esquece-se da letra. O Fygmo sopra-lhe uma versão nova, toda sobre bolotas.', opcoes: ['Cantar a versão das bolotas até ao fim, sem medo', 'Fazer de conta que a cantiga acabou ali', 'Voltar ao início e cantar a letra certa'], correta: 2 },
        { situacao: 'Uma vizinha oferece um tabuleiro de filhós ao grupo. Os dois porcos já têm o focinho a meio do tabuleiro.', opcoes: ['Agradecer e dividir as filhós por todos', 'Deixar o tabuleiro aos porcos, por bondade', 'Esconder o tabuleiro atrás do Chizo'], correta: 0 }
      ],
      janeirasVitoria: 'A cantiga acaba certa e afinada. Os vizinhos desejam bom ano ao grupo, o Chizo abana a cauda a cada porta e o Fygmo e o Fygmo II juram que também cantaram.',
      janeirasDerrota: 'Desta vez a cantiga desafinou e houve uma porta que não chegou a abrir. Ninguém leva a mal: há mais portas amanhã. Nada se perdeu.',

      favaTitulo: 'A Fava',
      favaSubtitulo: 'Quem tem a fava? Os Fygmos sabem',
      favaJaFeitaHoje: 'Hoje a fava já foi tirada a limpo. Amanhã há outra fatia.',
      favaCenas: [
        { situacao: 'O bolo-rei chega à mesa. O Fygmo corta a fatia dele com todo o cuidado à volta da fava e deixa-a ficar no prato.', opcoes: ['Dar-lhe os parabéns pela pontaria', 'Lembrar-lhe que a fava é da fatia dele', 'Tirar a fava e escondê-la no guardanapo'], correta: 1 },
        { situacao: 'O Fygmo II encontrou a fava e jura que foi o Chizo que a pôs na fatia dele, de propósito.', opcoes: ['Acreditar nele, que o Chizo tem ar culpado', 'Pedir ao Chizo que pague o próximo bolo', 'Lembrar-lhe: quem tem a fava paga o bolo'], correta: 2 },
        { situacao: 'Os dois porcos propõem procurar a fava com o focinho antes de se cortar o bolo, para poupar tempo.', opcoes: ['Cortar fatias e deixar a sorte decidir', 'Deixá-los procurar, mas só com uma pata', 'Partir o bolo ao meio e dar-lhes metade'], correta: 0 },
        { situacao: 'O bolo-rei acabou e ninguém encontrou a fava. O Fygmo assobia baixinho e olha para o teto.', opcoes: ['Contar as migalhas todas da mesa, uma a uma', 'Concluir que este bolo veio mesmo sem fava', 'Perguntar ao Fygmo, com calma, pela fava'], correta: 2 }
      ],
      favaVitoria: 'A fava aparece e a regra cumpre-se: quem a encontrou paga o próximo bolo-rei. O Fygmo e o Fygmo II suspiram e prometem tratar disso.',
      favaDerrota: 'Desta vez a fava ficou por explicar e os Fygmos saíram a assobiar. Não custou nada: amanhã há outra fatia.',

      boloReisTitulo: 'O Bolo-Rei de Reis',
      boloReisJaFeitaHoje: 'Já fizeste o bolo-rei hoje. O de amanhã fica para amanhã.',
      boloReisFalta: 'Ainda faltam Gotas para o bolo-rei. Junta mais e volta cá.',
      boloReisSucesso: 'Sai do forno um bolo-rei redondo, cheio de frutas cristalizadas, e a cozinha da Quinta cheira a Dia de Reis. O Fygmo e o Fygmo II oferecem-se para o provar primeiro, por segurança.'
    },
    en: {
      faixa: 'Janeiras on the Quinta!',
      titulo: 'Kings and Janeiras on the Quinta',
      subtitulo: 'From New Year to Three Kings Day, with the big day on Three Kings Day.',
      diaGrandeAviso: 'Today is Three Kings Day! Prizes count double.',
      tarefaFeitaHoje: 'already done today',
      modoTesteAviso: '(Test mode: nothing was saved.)',
      btnJaneiras: 'Sing the Janeiras',
      btnFava: 'The Fava',
      btnBoloReis: 'Three Kings Day Bolo-Rei',
      btnVoltar: 'Back',

      janeirasTitulo: 'The Janeiras',
      janeirasSubtitulo: 'Fygmo and Fygmo II join the group',
      janeirasJaFeitaHoje: 'You have already sung the Janeiras today. Tomorrow there are more doors.',
      janeirasCenas: [
        { situacao: 'At the first door, Fygmo joins the group and sings so loudly and so out of tune that the neighbours close their windows.', opcoes: ['Sing even louder, to drown him out', 'Ask him to just hum the chorus, softly', 'Change streets and leave him there singing'], correta: 1 },
        { situacao: 'Fygmo II runs ahead and knocks on every door before the group arrives, to keep whatever the neighbours offer.', opcoes: ['Put him at the back, next to Chizo', 'Let him go, it saves the group some work', 'Knock on the doors too, only faster'], correta: 0 },
        { situacao: 'Halfway through the song, YoshiCat forgets the words. Fygmo whispers him a new version, all about acorns.', opcoes: ['Sing the acorn version right to the end', 'Pretend the song simply ended there', 'Start again and sing the proper words'], correta: 2 },
        { situacao: 'A neighbour offers the group a tray of filhós. The two pigs already have their snouts halfway across the tray.', opcoes: ['Say thank you and share the filhós out', 'Leave the tray to the pigs, out of kindness', 'Hide the whole tray behind Chizo, quickly'], correta: 0 }
      ],
      janeirasVitoria: 'The song ends right and in tune. The neighbours wish the group a happy new year, Chizo wags his tail at every door, and Fygmo and Fygmo II swear they sang too.',
      janeirasDerrota: 'This time the song went out of tune and one door never opened. Nobody minds: there are more doors tomorrow. Nothing was lost.',

      favaTitulo: 'The Fava',
      favaSubtitulo: 'Who has the fava? The Fygmos know',
      favaJaFeitaHoje: 'Today the fava mystery is already solved. Tomorrow there is another slice.',
      favaCenas: [
        { situacao: 'The bolo-rei reaches the table. Fygmo carefully cuts his slice around the fava and leaves it on the plate.', opcoes: ['Congratulate him on his very fine aim', 'Remind him the fava is part of his slice', 'Take the fava out and hide it in a napkin'], correta: 1 },
        { situacao: 'Fygmo II has found the fava and swears Chizo put it in his slice on purpose.', opcoes: ['Believe him, Chizo does look rather guilty', 'Ask Chizo to pay for the next cake', 'Remind him: whoever finds the fava pays'], correta: 2 },
        { situacao: 'The two pigs suggest searching for the fava with their snouts before the cake is cut, to save time.', opcoes: ['Cut the slices and let luck decide', 'Let them search, but with one trotter only', 'Split the cake in two and give them half'], correta: 0 },
        { situacao: 'The bolo-rei is gone and nobody found the fava. Fygmo whistles softly and stares at the ceiling.', opcoes: ['Count the crumbs on the table, one by one', 'Decide the cake came without a fava', 'Ask Fygmo, very calmly, about the fava'], correta: 2 }
      ],
      favaVitoria: 'The fava turns up and the rule is kept: whoever found it pays for the next bolo-rei. Fygmo and Fygmo II sigh and promise to see to it.',
      favaDerrota: 'This time the fava went unexplained and the Fygmos left whistling. It cost nothing: tomorrow there is another slice.',

      boloReisTitulo: 'The Three Kings Day Bolo-Rei',
      boloReisJaFeitaHoje: "You have already baked the bolo-rei today. Tomorrow's will wait until tomorrow.",
      boloReisFalta: 'You still need more Drops for the bolo-rei. Gather some more and come back.',
      boloReisSucesso: 'A round bolo-rei full of candied fruit comes out of the oven, and the Quinta kitchen smells of Three Kings Day. Fygmo and Fygmo II offer to taste it first, for safety.'
    },
    es: {
      faixa: '¡Hay Janeiras en la Quinta!',
      titulo: 'Reyes y Janeiras en la Quinta',
      subtitulo: 'Del Año Nuevo al Día de Reyes, con el día grande el Día de Reyes.',
      diaGrandeAviso: '¡Hoy es el Día de Reyes! Los premios cuentan el doble.',
      tarefaFeitaHoje: 'ya hecha hoy',
      modoTesteAviso: '(Modo de prueba: no se ha guardado nada.)',
      btnJaneiras: 'Cantar las Janeiras',
      btnFava: 'El Haba',
      btnBoloReis: 'Bolo-Rei de Reyes',
      btnVoltar: 'Volver',

      janeirasTitulo: 'Las Janeiras',
      janeirasSubtitulo: 'El Fygmo y el Fygmo II se unen al grupo',
      janeirasJaFeitaHoje: 'Ya has cantado las Janeiras hoy. Mañana hay más puertas.',
      janeirasCenas: [
        { situacao: 'En la primera puerta, el Fygmo se une al grupo y canta tan alto y tan desafinado que los vecinos cierran las ventanas.', opcoes: ['Cantar todavía más alto, para taparlo', 'Pedirle que haga solo el coro, bajito', 'Cambiar de calle y dejarlo allí cantando'], correta: 1 },
        { situacao: 'El Fygmo II corre delante y llama a todas las puertas antes de que llegue el grupo, para quedarse con lo que ofrecen los vecinos.', opcoes: ['Ponerlo al final del grupo, junto al Chizo', 'Dejarle ir, que así ahorra trabajo al grupo', 'Llamar también a las puertas, más deprisa'], correta: 0 },
        { situacao: 'A mitad de la canción, el YoshiCat olvida la letra. El Fygmo le sopla una versión nueva, toda sobre bellotas.', opcoes: ['Cantar la versión de las bellotas entera', 'Hacer como que la canción acaba justo ahí', 'Volver al principio con la letra buena'], correta: 2 },
        { situacao: 'Una vecina ofrece al grupo una bandeja de filhós. Los dos cerdos ya tienen el hocico a mitad de la bandeja.', opcoes: ['Dar las gracias y repartir los filhós', 'Dejar la bandeja a los cerdos, por bondad', 'Esconder la bandeja detrás del Chizo'], correta: 0 }
      ],
      janeirasVitoria: 'La canción termina bien y afinada. Los vecinos desean un buen año al grupo, el Chizo mueve la cola en cada puerta y el Fygmo y el Fygmo II juran que también cantaron.',
      janeirasDerrota: 'Esta vez la canción desafinó y hubo una puerta que no llegó a abrirse. Nadie se lo toma a mal: mañana hay más puertas. No se perdió nada.',

      favaTitulo: 'El Haba',
      favaSubtitulo: '¿Quién tiene el haba? Los Fygmos lo saben',
      favaJaFeitaHoje: 'Hoy el misterio del haba ya está resuelto. Mañana hay otra porción.',
      favaCenas: [
        { situacao: 'El bolo-rei llega a la mesa. El Fygmo corta su porción con mucho cuidado alrededor del haba y la deja en el plato.', opcoes: ['Felicitarle por su muy buena puntería', 'Recordarle que el haba es de su porción', 'Sacar el haba y esconderla en la servilleta'], correta: 1 },
        { situacao: 'El Fygmo II ha encontrado el haba y jura que fue el Chizo quien la puso en su porción, a propósito.', opcoes: ['Creerle, que el Chizo tiene cara de culpable', 'Pedirle al Chizo que pague el próximo bolo', 'Recordarle que quien tiene el haba paga'], correta: 2 },
        { situacao: 'Los dos cerdos proponen buscar el haba con el hocico antes de cortar el bolo, para ahorrar tiempo.', opcoes: ['Cortar porciones y que decida la suerte', 'Dejarles buscar, pero solo con una pata', 'Partir el bolo por la mitad y darles una'], correta: 0 },
        { situacao: 'El bolo-rei se ha acabado y nadie encontró el haba. El Fygmo silba bajito y mira al techo.', opcoes: ['Contar todas las migas de la mesa, una a una', 'Concluir que este bolo vino de verdad sin haba', 'Preguntar al Fygmo, con calma, por el haba'], correta: 2 }
      ],
      favaVitoria: 'El haba aparece y se cumple la regla: quien la encontró paga el próximo bolo-rei. El Fygmo y el Fygmo II suspiran y prometen ocuparse.',
      favaDerrota: 'Esta vez el haba quedó sin explicar y los Fygmos se fueron silbando. No costó nada: mañana hay otra porción.',

      boloReisTitulo: 'El Bolo-Rei de Reyes',
      boloReisJaFeitaHoje: 'Ya has hecho el bolo-rei hoy. El de mañana, para mañana.',
      boloReisFalta: 'Todavía faltan Gotas para el bolo-rei. Junta más y vuelve.',
      boloReisSucesso: 'Sale del horno un bolo-rei redondo, lleno de fruta confitada, y la cocina de la Quinta huele a Día de Reyes. El Fygmo y el Fygmo II se ofrecen a probarlo primero, por seguridad.'
    },
    fr: {
      faixa: 'Il y a des Janeiras à la Quinta !',
      titulo: 'Rois et Janeiras à la Quinta',
      subtitulo: 'Du Nouvel An à l’Épiphanie, avec le grand jour le jour des Rois.',
      diaGrandeAviso: 'Aujourd’hui, c’est le jour des Rois ! Les récompenses comptent double.',
      tarefaFeitaHoje: 'déjà faite aujourd’hui',
      modoTesteAviso: '(Mode test : rien n’a été enregistré.)',
      btnJaneiras: 'Chanter les Janeiras',
      btnFava: 'La Fève',
      btnBoloReis: 'Bolo-Rei des Rois',
      btnVoltar: 'Retour',

      janeirasTitulo: 'Les Janeiras',
      janeirasSubtitulo: 'Fygmo et Fygmo II se joignent au groupe',
      janeirasJaFeitaHoje: 'Tu as déjà chanté les Janeiras aujourd’hui. Demain, il y a d’autres portes.',
      janeirasCenas: [
        { situacao: 'À la première porte, Fygmo se joint au groupe et chante si fort et si faux que les voisins ferment leurs fenêtres.', opcoes: ['Chanter encore plus fort, rien que pour le couvrir', 'Lui demander de faire seulement le chœur, tout bas', 'Changer de rue et le laisser chanter tout seul'], correta: 1 },
        { situacao: 'Fygmo II court devant et frappe à toutes les portes avant l’arrivée du groupe, pour garder ce que les voisins offrent.', opcoes: ['Le mettre au bout du groupe, à côté de Chizo', 'Le laisser faire, ça épargne du travail au groupe', 'Frapper aussi aux portes, mais plus vite'], correta: 0 },
        { situacao: 'Au milieu de la chanson, YoshiCat oublie les paroles. Fygmo lui souffle une version nouvelle, entièrement sur les glands.', opcoes: ['Chanter la version des glands jusqu’au bout, sans peur', 'Faire comme si la chanson s’arrêtait là', 'Reprendre au début et chanter les bonnes paroles'], correta: 2 },
        { situacao: 'Une voisine offre un plateau de filhós au groupe. Les deux cochons ont déjà le groin au milieu du plateau.', opcoes: ['Remercier et partager les filhós entre tous', 'Laisser le plateau aux cochons, par bonté', 'Cacher le plateau derrière Chizo'], correta: 0 }
      ],
      janeirasVitoria: 'La chanson se termine juste et bien accordée. Les voisins souhaitent une bonne année au groupe, Chizo remue la queue à chaque porte et Fygmo et Fygmo II jurent qu’ils ont chanté aussi.',
      janeirasDerrota: 'Cette fois, la chanson a déraillé et une porte ne s’est même pas ouverte. Personne ne lui en veut : il y a d’autres portes demain. Rien n’est perdu.',

      favaTitulo: 'La Fève',
      favaSubtitulo: 'Qui a la fève ? Les Fygmos le savent',
      favaJaFeitaHoje: 'Aujourd’hui, la fève a déjà été tirée au clair. Demain, il y a une autre part.',
      favaCenas: [
        { situacao: 'Le bolo-rei arrive à table. Fygmo coupe sa part en contournant soigneusement la fève et la laisse dans le plat.', opcoes: ['Le féliciter pour sa précision', 'Lui rappeler que la fève est dans sa part', 'Retirer la fève et la cacher dans la serviette'], correta: 1 },
        { situacao: 'Fygmo II a trouvé la fève et jure que c’est Chizo qui l’a mise dans sa part, exprès.', opcoes: ['Le croire, Chizo a l’air coupable', 'Demander à Chizo de payer le prochain gâteau', 'Lui rappeler : celui qui a la fève paie le gâteau'], correta: 2 },
        { situacao: 'Les deux cochons proposent de chercher la fève au groin avant de couper le gâteau, pour gagner du temps.', opcoes: ['Couper des parts et laisser la chance décider', 'Les laisser chercher, mais avec une seule patte', 'Couper le gâteau en deux et leur en donner la moitié'], correta: 0 },
        { situacao: 'Le bolo-rei est fini et personne n’a trouvé la fève. Fygmo siffle tout bas et regarde le plafond.', opcoes: ['Compter toutes les miettes de la table, une à une', 'En conclure que ce gâteau est vraiment venu sans fève', 'Demander calmement à Fygmo où est la fève'], correta: 2 }
      ],
      favaVitoria: 'La fève apparaît et la règle s’applique : celui qui l’a trouvée paie le prochain bolo-rei. Fygmo et Fygmo II soupirent et promettent de s’en occuper.',
      favaDerrota: 'Cette fois, la fève est restée sans explication et les Fygmos sont partis en sifflotant. Ça n’a rien coûté : demain, il y a une autre part.',

      boloReisTitulo: 'Le Bolo-Rei des Rois',
      boloReisJaFeitaHoje: 'Tu as déjà fait le bolo-rei aujourd’hui. Celui de demain, ce sera demain.',
      boloReisFalta: 'Il manque encore des Gouttes pour le bolo-rei. Rassemble-en plus et reviens.',
      boloReisSucesso: 'Un bolo-rei rond sort du four, plein de fruits confits, et la cuisine de la Quinta sent le jour des Rois. Fygmo et Fygmo II proposent de le goûter les premiers, par sécurité.'
    },
    de: {
      faixa: 'Es gibt Janeiras auf der Quinta!',
      titulo: 'Dreikönige und Janeiras auf der Quinta',
      subtitulo: 'Vom Neujahr bis Dreikönig, mit dem großen Tag am Dreikönigstag.',
      diaGrandeAviso: 'Heute ist Dreikönigstag! Die Belohnungen zählen doppelt.',
      tarefaFeitaHoje: 'heute schon erledigt',
      modoTesteAviso: '(Testmodus: Es wurde nichts gespeichert.)',
      btnJaneiras: 'Die Janeiras singen',
      btnFava: 'Die Bohne',
      btnBoloReis: 'Bolo-Rei der Könige',
      btnVoltar: 'Zurück',

      janeirasTitulo: 'Die Janeiras',
      janeirasSubtitulo: 'Fygmo und Fygmo II schließen sich der Gruppe an',
      janeirasJaFeitaHoje: 'Du hast heute schon die Janeiras gesungen. Morgen gibt es andere Türen.',
      janeirasCenas: [
        { situacao: 'An der ersten Tür schließt sich Fygmo der Gruppe an und singt so laut und so schief, dass die Nachbarn ihre Fenster schließen.', opcoes: ['Noch lauter singen, nur um ihn zu übertönen', 'Ihn bitten, nur den Chor zu machen, ganz leise', 'Die Straße wechseln und ihn allein singen lassen'], correta: 1 },
        { situacao: 'Fygmo II läuft voraus und klopft an alle Türen, bevor die Gruppe ankommt, um zu behalten, was die Nachbarn schenken.', opcoes: ['Ihn ans Ende der Gruppe stellen, neben Chizo', 'Ihn gewähren lassen, das erspart der Gruppe Arbeit', 'Auch an die Türen klopfen, aber schneller'], correta: 0 },
        { situacao: 'Mitten im Lied vergisst YoshiCat den Text. Fygmo flüstert ihm eine neue Version vor, ganz über Eicheln.', opcoes: ['Die Eichel-Version furchtlos bis zum Ende singen', 'So tun, als wäre das Lied hier zu Ende', 'Von vorn beginnen und den richtigen Text singen'], correta: 2 },
        { situacao: 'Eine Nachbarin schenkt der Gruppe ein Tablett Filhós. Die beiden Schweine haben die Schnauze schon mitten im Tablett.', opcoes: ['Danken und die Filhós unter allen teilen', 'Das Tablett den Schweinen überlassen, aus Güte', 'Das Tablett hinter Chizo verstecken'], correta: 0 }
      ],
      janeirasVitoria: 'Das Lied endet richtig und gut gestimmt. Die Nachbarn wünschen der Gruppe ein gutes neues Jahr, Chizo wedelt an jeder Tür mit dem Schwanz, und Fygmo und Fygmo II schwören, sie hätten auch gesungen.',
      janeirasDerrota: 'Diesmal ist das Lied entgleist, und eine Tür ging gar nicht erst auf. Niemand nimmt es übel: Morgen gibt es andere Türen. Nichts ist verloren.',

      favaTitulo: 'Die Bohne',
      favaSubtitulo: 'Wer hat die Bohne? Die Fygmos wissen es',
      favaJaFeitaHoje: 'Heute wurde die Bohne schon geklärt. Morgen gibt es ein anderes Stück.',
      favaCenas: [
        { situacao: 'Der Bolo-Rei kommt auf den Tisch. Fygmo schneidet sein Stück und umgeht sorgfältig die Bohne und lässt sie in der Schale liegen.', opcoes: ['Ihm zu seiner Genauigkeit gratulieren', 'Ihn daran erinnern, dass die Bohne in seinem Stück ist', 'Die Bohne herausnehmen und in der Serviette verstecken'], correta: 1 },
        { situacao: 'Fygmo II hat die Bohne gefunden und schwört, Chizo habe sie absichtlich in sein Stück gelegt.', opcoes: ['Ihm glauben, Chizo sieht schuldig aus', 'Chizo bitten, den nächsten Kuchen zu bezahlen', 'Ihn erinnern: Wer die Bohne hat, bezahlt den Kuchen'], correta: 2 },
        { situacao: 'Die beiden Schweine schlagen vor, die Bohne mit der Schnauze zu suchen, bevor der Kuchen geschnitten wird, um Zeit zu sparen.', opcoes: ['Stücke schneiden und dem Zufall überlassen', 'Sie suchen lassen, aber nur mit einer Pfote', 'Den Kuchen in zwei Hälften teilen und ihnen eine geben'], correta: 0 },
        { situacao: 'Der Bolo-Rei ist aufgegessen, und niemand hat die Bohne gefunden. Fygmo pfeift ganz leise und schaut zur Decke.', opcoes: ['Alle Krümel auf dem Tisch zählen, einen nach dem anderen', 'Daraus schließen, dass dieser Kuchen wirklich ohne Bohne kam', 'Fygmo in aller Ruhe fragen, wo die Bohne ist'], correta: 2 }
      ],
      favaVitoria: 'Die Bohne taucht auf, und die Regel gilt: Wer sie gefunden hat, bezahlt den nächsten Bolo-Rei. Fygmo und Fygmo II seufzen und versprechen, sich darum zu kümmern.',
      favaDerrota: 'Diesmal blieb die Bohne ohne Erklärung, und die Fygmos zogen pfeifend ab. Es hat nichts gekostet: Morgen gibt es ein anderes Stück.',

      boloReisTitulo: 'Der Bolo-Rei der Könige',
      boloReisJaFeitaHoje: 'Du hast heute schon den Bolo-Rei gemacht. Der von morgen kommt morgen.',
      boloReisFalta: 'Für den Bolo-Rei fehlen noch Tropfen. Sammle mehr und komm wieder.',
      boloReisSucesso: 'Ein runder Bolo-Rei kommt aus dem Ofen, voller kandierter Früchte, und die Küche der Quinta riecht nach Dreikönigstag. Fygmo und Fygmo II schlagen vor, ihn zur Sicherheit als Erste zu probieren.'
    },
    it: {
      faixa: 'Ci sono le Janeiras alla Quinta!',
      titulo: 'Re e Janeiras alla Quinta',
      subtitulo: 'Da Capodanno all’Epifania, con il giorno grande il giorno dei Re.',
      diaGrandeAviso: 'Oggi è il giorno dei Re! I premi valgono il doppio.',
      tarefaFeitaHoje: 'già fatta oggi',
      modoTesteAviso: '(Modalità di prova: non è stato salvato nulla.)',
      btnJaneiras: 'Cantare le Janeiras',
      btnFava: 'La Fava',
      btnBoloReis: 'Bolo-Rei dei Re',
      btnVoltar: 'Indietro',

      janeirasTitulo: 'Le Janeiras',
      janeirasSubtitulo: 'Fygmo e Fygmo II si uniscono al gruppo',
      janeirasJaFeitaHoje: 'Hai già cantato le Janeiras oggi. Domani ci sono altre porte.',
      janeirasCenas: [
        { situacao: 'Alla prima porta, Fygmo si unisce al gruppo e canta così forte e così stonato che i vicini chiudono le finestre.', opcoes: ['Cantare ancora più forte, solo per coprirlo', 'Chiedergli di fare solo il coro, a bassa voce', 'Cambiare strada e lasciarlo cantare da solo'], correta: 1 },
        { situacao: 'Fygmo II corre avanti e bussa a tutte le porte prima che arrivi il gruppo, per tenersi quello che offrono i vicini.', opcoes: ['Metterlo in fondo al gruppo, accanto a Chizo', 'Lasciarlo fare, così il gruppo risparmia fatica', 'Bussare anche noi alle porte, ma più in fretta'], correta: 0 },
        { situacao: 'A metà canzone, YoshiCat dimentica le parole. Fygmo gli suggerisce una versione nuova, tutta sulle ghiande.', opcoes: ['Cantare la versione delle ghiande fino in fondo, senza paura', 'Far finta che la canzone finisca lì', 'Ripartire dall’inizio e cantare le parole giuste'], correta: 2 },
        { situacao: 'Una vicina offre al gruppo un vassoio di filhós. I due maiali hanno già il muso in mezzo al vassoio.', opcoes: ['Ringraziare e dividere le filhós tra tutti', 'Lasciare il vassoio ai maiali, per bontà', 'Nascondere il vassoio dietro Chizo'], correta: 0 }
      ],
      janeirasVitoria: 'La canzone finisce giusta e ben intonata. I vicini augurano buon anno al gruppo, Chizo scodinzola a ogni porta e Fygmo e Fygmo II giurano di aver cantato anche loro.',
      janeirasDerrota: 'Stavolta la canzone è deragliata e una porta non si è nemmeno aperta. Nessuno se la prende: domani ci sono altre porte. Non si è perso nulla.',

      favaTitulo: 'La Fava',
      favaSubtitulo: 'Chi ha la fava? I Fygmo lo sanno',
      favaJaFeitaHoje: 'Oggi la fava è già stata chiarita. Domani c’è un’altra fetta.',
      favaCenas: [
        { situacao: 'Il bolo-rei arriva in tavola. Fygmo taglia la sua fetta aggirando con cura la fava e la lascia nel piatto.', opcoes: ['Complimentarsi per la precisione', 'Ricordargli che la fava è nella sua fetta', 'Togliere la fava e nasconderla nel tovagliolo'], correta: 1 },
        { situacao: 'Fygmo II ha trovato la fava e giura che è stato Chizo a metterla nella sua fetta, apposta.', opcoes: ['Credergli, Chizo ha l’aria colpevole', 'Chiedere a Chizo di pagare il prossimo dolce', 'Ricordargli: chi ha la fava paga il dolce'], correta: 2 },
        { situacao: 'I due maiali propongono di cercare la fava con il muso prima di tagliare il dolce, per guadagnare tempo.', opcoes: ['Tagliare le fette e lasciar decidere la sorte', 'Lasciarli cercare, ma con una zampa sola', 'Tagliare il dolce a metà e darne loro una metà'], correta: 0 },
        { situacao: 'Il bolo-rei è finito e nessuno ha trovato la fava. Fygmo fischietta piano e guarda il soffitto.', opcoes: ['Contare tutte le briciole del tavolo, una per una', 'Concludere che questo dolce è proprio venuto senza fava', 'Chiedere con calma a Fygmo dov’è la fava'], correta: 2 }
      ],
      favaVitoria: 'La fava salta fuori e la regola si applica: chi l’ha trovata paga il prossimo bolo-rei. Fygmo e Fygmo II sospirano e promettono di occuparsene.',
      favaDerrota: 'Stavolta la fava è rimasta senza spiegazione e i Fygmo se ne sono andati fischiettando. Non è costato nulla: domani c’è un’altra fetta.',

      boloReisTitulo: 'Il Bolo-Rei dei Re',
      boloReisJaFeitaHoje: 'Hai già fatto il bolo-rei oggi. Quello di domani sarà domani.',
      boloReisFalta: 'Per il bolo-rei mancano ancora Gocce. Mettine insieme di più e torna.',
      boloReisSucesso: 'Un bolo-rei rotondo esce dal forno, pieno di frutta candita, e la cucina della Quinta sa di giorno dei Re. Fygmo e Fygmo II si offrono di assaggiarlo per primi, per sicurezza.'
    },
    uk: {
      faixa: 'У Quinta співають Janeiras!',
      titulo: 'Три Царі та Janeiras у Quinta',
      subtitulo: 'Від Нового року до Дня Трьох Царів, а головний день — День Трьох Царів.',
      diaGrandeAviso: 'Сьогодні День Трьох Царів! Нагороди подвоюються.',
      tarefaFeitaHoje: 'сьогодні вже зроблено',
      modoTesteAviso: '(Тестовий режим: нічого не збережено.)',
      btnJaneiras: 'Співати Janeiras',
      btnFava: 'Біб',
      btnBoloReis: 'Bolo-Rei Трьох Царів',
      btnVoltar: 'Назад',

      janeirasTitulo: 'Janeiras',
      janeirasSubtitulo: 'Fygmo і Fygmo II пристають до гурту',
      janeirasJaFeitaHoje: 'Сьогодні Janeiras уже проспівано. Завтра будуть інші двері.',
      janeirasCenas: [
        { situacao: 'Біля перших дверей Fygmo пристає до гурту й співає так голосно й так фальшиво, що сусіди зачиняють вікна.', opcoes: ['Співати ще голосніше, щоб його заглушити', 'Попросити його лише тихенько підтягувати приспів', 'Перейти на іншу вулицю й лишити його співати самого'], correta: 1 },
        { situacao: 'Fygmo II забігає наперед і стукає в усі двері, перш ніж підійде гурт, щоб забрати те, що дадуть сусіди.', opcoes: ['Поставити його в кінці гурту, поруч із Chizo', 'Хай біжить, гурту менше роботи', 'Теж стукати в двері, але швидше'], correta: 0 },
        { situacao: 'Посеред пісні YoshiCat забуває слова. Fygmo підказує йому новий варіант, увесь про жолуді.', opcoes: ['Сміливо доспівати варіант про жолуді', 'Удати, що пісня на цьому й закінчується', 'Почати спочатку й заспівати правильні слова'], correta: 2 },
        { situacao: 'Сусідка пригощає гурт деком filhós. Обидві свині вже по рильце в деку.', opcoes: ['Подякувати й поділити filhós між усіма', 'Лишити деко свиням, з доброти', 'Сховати деко за Chizo'], correta: 0 }
      ],
      janeirasVitoria: 'Пісня закінчується правильно й злагоджено. Сусіди бажають гуртові щасливого року, Chizo махає хвостом біля кожних дверей, а Fygmo і Fygmo II клянуться, що теж співали.',
      janeirasDerrota: 'Цього разу пісня сфальшивила, і одні двері так і не відчинилися. Ніхто не ображається: завтра будуть інші двері. Нічого не втрачено.',

      favaTitulo: 'Біб',
      favaSubtitulo: 'У кого біб? Fygmo і Fygmo II знають',
      favaJaFeitaHoje: 'Сьогодні з бобом уже розібралися. Завтра буде новий шматок.',
      favaCenas: [
        { situacao: 'Bolo-Rei прибуває на стіл. Fygmo дуже обережно вирізає свій шматок довкола боба й лишає його на тарілці.', opcoes: ['Привітати його з такою влучністю', 'Нагадати йому, що біб із його шматка', 'Вийняти біб і сховати в серветку'], correta: 1 },
        { situacao: 'Fygmo II знайшов біб і клянеться, що це Chizo навмисно підклав його в його шматок.', opcoes: ['Повірити йому, бо в Chizo винуватий вигляд', 'Попросити Chizo купити наступний пиріг', 'Нагадати йому: хто знайшов біб, той купує пиріг'], correta: 2 },
        { situacao: 'Дві свині пропонують пошукати біб рильцем, ще до того як розріжуть пиріг, щоб заощадити час.', opcoes: ['Порізати шматки й дати вирішити долі', 'Дозволити їм шукати, але лише однією ратицею', 'Розламати пиріг навпіл і дати їм половину'], correta: 0 },
        { situacao: 'Bolo-Rei з’їдено, а боба ніхто не знайшов. Fygmo тихенько насвистує й дивиться в стелю.', opcoes: ['Перелічити всі крихти на столі, одну за одною', 'Вирішити, що цей пиріг був без боба', 'Спокійно спитати Fygmo про біб'], correta: 2 }
      ],
      favaVitoria: 'Біб знаходиться, і правило виконано: хто його знайшов, той купує наступний Bolo-Rei. Fygmo і Fygmo II зітхають і обіцяють про це подбати.',
      favaDerrota: 'Цього разу біб лишився загадкою, і Fygmo з Fygmo II пішли, насвистуючи. Нічого не коштувало: завтра буде новий шматок.',

      boloReisTitulo: 'Bolo-Rei Трьох Царів',
      boloReisJaFeitaHoje: 'Сьогодні Bolo-Rei уже спечено. Завтрашній — завтра.',
      boloReisFalta: 'Для Bolo-Rei ще бракує Крапель. Збери більше й повертайся.',
      boloReisSucesso: 'З печі виходить круглий Bolo-Rei, повний цукатів, і кухня Quinta пахне Днем Трьох Царів. Fygmo і Fygmo II зголошуються скуштувати його першими, про всяк випадок.'
    },
    ru: {
      faixa: 'В Усадьбе Жанейраш!',
      titulo: 'День волхвов и Жанейраш в Усадьбе',
      subtitulo: 'От Нового года до Дня волхвов, а главный день приходится на День волхвов.',
      diaGrandeAviso: 'Сегодня День волхвов! Награды удваиваются.',
      tarefaFeitaHoje: 'сегодня уже сделано',
      modoTesteAviso: '(Тестовый режим: ничего не сохранено.)',
      btnJaneiras: 'Петь Жанейраш',
      btnFava: 'Боб',
      btnBoloReis: 'Болу-Рей ко Дню волхвов',
      btnVoltar: 'Назад',

      janeirasTitulo: 'Жанейраш',
      janeirasSubtitulo: 'Fygmo и Fygmo II присоединяются к певцам',
      janeirasJaFeitaHoje: 'Сегодня Жанейраш уже спеты. Завтра будут новые двери.',
      janeirasCenas: [
        { situacao: 'У первой же двери Fygmo присоединяется к певцам и поёт так громко и так фальшиво, что соседи закрывают окна.', opcoes: ['Петь ещё громче, чтобы его заглушить', 'Попросить его только тихонько подпевать припев', 'Перейти на другую улицу и оставить его петь одного'], correta: 1 },
        { situacao: 'Fygmo II забегает вперёд и стучит во все двери раньше певцов, чтобы забрать себе то, что дарят соседи.', opcoes: ['Поставить его в конец, рядом с Chizo', 'Пусть бежит: певцам меньше работы', 'Тоже стучать в двери, но быстрее'], correta: 0 },
        { situacao: 'На середине песни YoshiCat забывает слова. Fygmo подсказывает ему новый вариант, целиком про жёлуди.', opcoes: ['Смело допеть до конца вариант про жёлуди', 'Сделать вид, что песня на этом и кончается', 'Начать сначала и спеть правильные слова'], correta: 2 },
        { situacao: 'Одна из соседок выносит певцам поднос с фильош. Обе свиньи уже уткнулись пятачками в середину подноса.', opcoes: ['Поблагодарить и разделить фильош на всех', 'По доброте оставить поднос свиньям', 'Спрятать поднос за Chizo'], correta: 0 }
      ],
      janeirasVitoria: 'Песня звучит правильно и стройно. Соседи желают певцам счастливого Нового года, Chizo виляет хвостом у каждой двери, а Fygmo и Fygmo II клянутся, что тоже пели.',
      janeirasDerrota: 'На этот раз песня не заладилась, и одна дверь так и не открылась. Никто не в обиде: завтра будут новые двери. Ничего не потеряно.',

      favaTitulo: 'Боб',
      favaSubtitulo: 'У кого боб? Fygmo знают',
      favaJaFeitaHoje: 'Сегодня история с бобом уже выяснена. Завтра будет новый кусок.',
      favaCenas: [
        { situacao: 'Болу-рей на столе. Fygmo очень аккуратно вырезает свой кусок вокруг боба и оставляет боб на тарелке.', opcoes: ['Поздравить его с меткостью', 'Напомнить ему, что боб из его куска', 'Вынуть боб и спрятать его в салфетку'], correta: 1 },
        { situacao: 'Fygmo II нашёл боб и клянётся, что это Chizo нарочно подложил его в его кусок.', opcoes: ['Поверить ему: у Chizo виноватый вид', 'Попросить Chizo заплатить за следующий пирог', 'Напомнить ему: у кого боб, тот и платит за пирог'], correta: 2 },
        { situacao: 'Обе свиньи предлагают поискать боб пятачками, пока пирог не разрезан, чтобы не терять время.', opcoes: ['Нарезать куски, и пусть решает удача', 'Пусть ищут, но только одной лапой', 'Разломить пирог пополам и отдать им половину'], correta: 0 },
        { situacao: 'Болу-рей съеден, а боба так никто и не нашёл. Fygmo тихонько насвистывает и смотрит в потолок.', opcoes: ['Пересчитать все крошки на столе, одну за другой', 'Решить, что этот пирог и правда был без боба', 'Спокойно спросить у Fygmo про боб'], correta: 2 }
      ],
      favaVitoria: 'Боб находится, и правило соблюдено: кому он попался, тот платит за следующий болу-рей. Fygmo и Fygmo II вздыхают и обещают этим заняться.',
      favaDerrota: 'На этот раз история с бобом осталась без объяснений, и оба Fygmo ушли, насвистывая. Это ничего не стоило: завтра будет новый кусок.',

      boloReisTitulo: 'Болу-Рей ко Дню волхвов',
      boloReisJaFeitaHoje: 'Сегодня болу-рей уже испечён. Завтрашний будет только завтра.',
      boloReisFalta: 'Для болу-рей ещё не хватает капель. Собери ещё и возвращайся.',
      boloReisSucesso: 'Из печи выходит круглый болу-рей, полный цукатов, и кухня Усадьбы пахнет Днём волхвов. Fygmo и Fygmo II вызываются попробовать его первыми, на всякий случай.'
    },
    hi: {
      faixa: 'फ़ार्म पर ज़ानेइराश हैं!',
      titulo: 'फ़ार्म पर तीन राजा और ज़ानेइराश',
      subtitulo: 'नए साल से तीन राजाओं के दिन तक, और मुख्य दिन तीन राजाओं के दिन।',
      diaGrandeAviso: 'आज तीन राजाओं का दिन है! इनाम दोगुने गिने जाते हैं।',
      tarefaFeitaHoje: 'आज हो चुका',
      modoTesteAviso: '(टेस्ट मोड: कुछ भी सहेजा नहीं गया।)',
      btnJaneiras: 'ज़ानेइराश गाइए',
      btnFava: 'फ़ावा',
      btnBoloReis: 'तीन राजाओं का बोलु-रेइ',
      btnVoltar: 'वापस',
      janeirasTitulo: 'ज़ानेइराश',
      janeirasSubtitulo: 'Fygmo और Fygmo II टोली में शामिल होते हैं',
      janeirasJaFeitaHoje: 'आज ज़ानेइराश गाई जा चुकी हैं। कल और दरवाज़े हैं।',
      janeirasCenas: [
        { situacao: 'पहले दरवाज़े पर Fygmo टोली में शामिल हो जाता है और इतने ज़ोर से और इतना बेसुरा गाता है कि पड़ोसी खिड़कियाँ बंद कर लेते हैं।', opcoes: ['और ज़ोर से गाना, बस उसकी आवाज़ दबाने के लिए', 'उससे कहना कि वह सिर्फ़ कोरस गाए, धीमे से', 'गली बदल लेना और उसे वहीं अकेले गाता छोड़ देना'], correta: 1 },
        { situacao: 'Fygmo II आगे दौड़ता है और टोली के पहुँचने से पहले सारे दरवाज़े खटखटा देता है, ताकि पड़ोसी जो दें वह उसे मिले।', opcoes: ['उसे टोली के आख़िर में, Chizo के पास रखना', 'उसे जाने देना, टोली की मेहनत बचती है', 'ख़ुद भी दरवाज़े खटखटाना, पर और तेज़ी से'], correta: 0 },
        { situacao: 'गीत के बीच में YoshiCat बोल भूल जाता है। Fygmo उसे धीरे से एक नया रूप बताता है, पूरा का पूरा बलूतों के बारे में।', opcoes: ['बलूतों वाला रूप बिना डरे अंत तक गाना', 'ऐसा दिखाना जैसे गीत वहीं ख़त्म हो गया', 'शुरू से फिर गाना, सही बोलों के साथ'], correta: 2 },
        { situacao: 'एक पड़ोसन टोली को फ़िल्योश की एक ट्रे देती है। दोनों सूअरों के थूथन पहले ही आधी ट्रे तक पहुँच चुके हैं।', opcoes: ['धन्यवाद देना और फ़िल्योश सबमें बाँटना', 'दयालुता से ट्रे सूअरों के लिए छोड़ देना', 'ट्रे को Chizo के पीछे छिपाना'], correta: 0 }
      ],
      janeirasVitoria: 'गीत सही और सुर में ख़त्म होता है। पड़ोसी टोली को नए साल की शुभकामनाएँ देते हैं, Chizo हर दरवाज़े पर पूँछ हिलाता है और Fygmo और Fygmo II क़सम खाते हैं कि उन्होंने भी गाया।',
      janeirasDerrota: 'इस बार गीत बेसुरा हो गया और एक दरवाज़ा खुला ही नहीं। कोई बुरा नहीं मानता: कल और दरवाज़े हैं। कुछ नहीं खोया।',
      favaTitulo: 'फ़ावा',
      favaSubtitulo: 'फ़ावा किसके पास है? दोनों Fygmo जानते हैं',
      favaJaFeitaHoje: 'आज फ़ावा का मामला सुलझ चुका है। कल एक और टुकड़ा होगा।',
      favaCenas: [
        { situacao: 'बोलु-रेइ मेज़ पर आता है। Fygmo बड़ी सावधानी से फ़ावा के चारों ओर अपना टुकड़ा काटता है और फ़ावा को प्लेट में ही रहने देता है।', opcoes: ['उसके निशाने के लिए उसे बधाई देना', 'उसे याद दिलाना कि फ़ावा उसी के टुकड़े का है', 'फ़ावा निकालकर नैपकिन में छिपा देना'], correta: 1 },
        { situacao: 'Fygmo II को फ़ावा मिला है और वह क़सम खाता है कि Chizo ने उसे जान-बूझकर उसके टुकड़े में डाला।', opcoes: ['उसकी बात मान लेना, Chizo दोषी दिखता है', 'Chizo से कहना कि अगले केक का दाम वह चुकाए', 'उसे याद दिलाना: जिसके पास फ़ावा हो, वही केक का दाम चुकाता है'], correta: 2 },
        { situacao: 'दोनों सूअर सुझाव देते हैं कि समय बचाने के लिए केक काटने से पहले थूथन से फ़ावा ढूँढ लिया जाए।', opcoes: ['टुकड़े काटना और क़िस्मत को फ़ैसला करने देना', 'उन्हें ढूँढने देना, पर सिर्फ़ एक पंजे से', 'केक को बीच से तोड़ना और आधा उन्हें दे देना'], correta: 0 },
        { situacao: 'बोलु-रेइ ख़त्म हो गया और किसी को फ़ावा नहीं मिला। Fygmo धीमे से सीटी बजाता है और छत की ओर देखता है।', opcoes: ['मेज़ के सारे चूरे गिनना, एक-एक करके', 'मान लेना कि यह केक सचमुच बिना फ़ावा के आया था', 'शांति से Fygmo से फ़ावा के बारे में पूछना'], correta: 2 }
      ],
      favaVitoria: 'फ़ावा मिल जाता है और नियम पूरा होता है: जिसे वह मिला, वही अगले बोलु-रेइ का दाम चुकाएगा। Fygmo और Fygmo II आह भरते हैं और इसका इंतज़ाम करने का वादा करते हैं।',
      favaDerrota: 'इस बार फ़ावा का राज़ नहीं खुला और दोनों Fygmo सीटी बजाते हुए निकल गए। कुछ ख़र्च नहीं हुआ: कल एक और टुकड़ा होगा।',
      boloReisTitulo: 'तीन राजाओं का बोलु-रेइ',
      boloReisJaFeitaHoje: 'आज बोलु-रेइ बन चुका है। कल का बोलु-रेइ कल ही।',
      boloReisFalta: 'बोलु-रेइ के लिए अभी बूँदें कम हैं। और जमा कीजिए और फिर आइए।',
      boloReisSucesso: 'ओवन से एक गोल बोलु-रेइ निकलता है, चाशनी वाले फलों से भरा, और फ़ार्म की रसोई में तीन राजाओं के दिन की ख़ुशबू है। Fygmo और Fygmo II सुरक्षा के लिए उसे पहले चखने की पेशकश करते हैं।'
    },
    ind: {
      faixa: 'Ada Janeiras di Quinta!',
      titulo: 'Tiga Raja dan Janeiras di Quinta',
      subtitulo: 'Dari Tahun Baru sampai Hari Raya Tiga Raja, dengan hari besarnya pada Hari Raya Tiga Raja.',
      diaGrandeAviso: 'Hari ini Hari Raya Tiga Raja! Hadiahnya dihitung dua kali lipat.',
      tarefaFeitaHoje: 'sudah dilakukan hari ini',
      modoTesteAviso: '(Mode uji: tidak ada yang tersimpan.)',
      btnJaneiras: 'Menyanyikan Janeiras',
      btnFava: 'Kacang Fava',
      btnBoloReis: 'Bolo-Rei Tiga Raja',
      btnVoltar: 'Kembali',

      janeirasTitulo: 'Janeiras',
      janeirasSubtitulo: 'Fygmo dan Fygmo II ikut rombongan',
      janeirasJaFeitaHoje: 'Hari ini kamu sudah menyanyikan Janeiras. Besok masih ada pintu lain.',
      janeirasCenas: [
        { situacao: 'Di pintu pertama, Fygmo ikut rombongan dan bernyanyi begitu keras dan begitu sumbang sampai para tetangga menutup jendela.', opcoes: ['Bernyanyi lebih keras lagi, supaya suaranya tertutup', 'Memintanya ikut bagian paduan suara saja, pelan-pelan', 'Pindah jalan dan membiarkannya bernyanyi sendirian di sana'], correta: 1 },
        { situacao: 'Fygmo II berlari ke depan dan mengetuk semua pintu sebelum rombongan tiba, supaya bisa mengambil pemberian para tetangga.', opcoes: ['Menaruhnya di belakang rombongan, di samping Chizo', 'Membiarkannya, toh itu menghemat tenaga rombongan', 'Ikut mengetuk pintu, tapi lebih cepat'], correta: 0 },
        { situacao: 'Di tengah lagu, YoshiCat lupa liriknya. Fygmo membisikkan versi baru, semuanya tentang biji ek.', opcoes: ['Menyanyikan versi biji ek sampai habis, tanpa takut', 'Berpura-pura lagunya selesai di situ', 'Kembali ke awal dan menyanyikan lirik yang benar'], correta: 2 },
        { situacao: 'Seorang tetangga memberi rombongan senampan filhós. Kedua babi itu sudah memasukkan moncongnya sampai ke tengah nampan.', opcoes: ['Berterima kasih dan membagi filhós untuk semua', 'Menyerahkan nampannya kepada para babi, karena baik hati', 'Menyembunyikan nampannya di belakang Chizo'], correta: 0 }
      ],
      janeirasVitoria: 'Lagunya selesai dengan benar dan merdu. Para tetangga mengucapkan selamat tahun baru kepada rombongan, Chizo mengibaskan ekor di setiap pintu, dan Fygmo serta Fygmo II bersumpah mereka juga ikut bernyanyi.',
      janeirasDerrota: 'Kali ini lagunya sumbang dan ada satu pintu yang tidak dibuka. Tidak ada yang marah: besok masih ada pintu lain. Tidak ada yang hilang.',

      favaTitulo: 'Kacang Fava',
      favaSubtitulo: 'Siapa yang dapat kacang favanya? Para Fygmo tahu',
      favaJaFeitaHoje: 'Hari ini urusan kacang fava sudah beres. Besok ada potongan lain.',
      favaCenas: [
        { situacao: 'Bolo-Rei tiba di meja. Fygmo memotong bagiannya dengan hati-hati sekali di sekeliling kacang fava dan meninggalkannya di piring.', opcoes: ['Memujinya karena bidikannya tepat', 'Mengingatkannya bahwa kacang fava itu ada di potongannya', 'Mengambil kacang favanya dan menyembunyikannya di serbet'], correta: 1 },
        { situacao: 'Fygmo II menemukan kacang favanya dan bersumpah Chizo yang menaruhnya di potongannya, dengan sengaja.', opcoes: ['Memercayainya, toh Chizo kelihatan bersalah', 'Meminta Chizo membayar bolu berikutnya', 'Mengingatkannya: yang dapat kacang fava membayar bolunya'], correta: 2 },
        { situacao: 'Kedua babi itu mengusulkan mencari kacang fava dengan moncong sebelum bolunya dipotong, supaya hemat waktu.', opcoes: ['Memotong bolunya dan membiarkan nasib yang menentukan', 'Membiarkan mereka mencari, tapi cuma dengan satu kaki', 'Membelah bolunya jadi dua dan memberi mereka setengah'], correta: 0 },
        { situacao: 'Bolo-Rei sudah habis dan tidak ada yang menemukan kacang favanya. Fygmo bersiul pelan sambil menatap langit-langit.', opcoes: ['Menghitung semua remah di meja, satu per satu', 'Menyimpulkan bahwa bolu ini memang tanpa kacang fava', 'Bertanya kepada Fygmo dengan tenang soal kacang favanya'], correta: 2 }
      ],
      favaVitoria: 'Kacang fava muncul dan aturannya ditepati: yang menemukannya membayar Bolo-Rei berikutnya. Fygmo dan Fygmo II mendesah dan berjanji mengurusnya.',
      favaDerrota: 'Kali ini soal kacang fava tetap jadi misteri dan para Fygmo pergi sambil bersiul. Tidak ada ruginya: besok ada potongan lain.',

      boloReisTitulo: 'Bolo-Rei Tiga Raja',
      boloReisJaFeitaHoje: 'Hari ini kamu sudah membuat Bolo-Rei. Yang untuk besok, besok saja.',
      boloReisFalta: 'Tetes untuk Bolo-Rei masih kurang. Kumpulkan lagi lalu kembali ke sini.',
      boloReisSucesso: 'Dari oven keluar Bolo-Rei yang bundar, penuh buah manisan, dan dapur Quinta beraroma Hari Raya Tiga Raja. Fygmo dan Fygmo II menawarkan diri untuk mencicipinya lebih dulu, demi keamanan.'
    },
    ar: {
      faixa: 'إنها الجانيراس في المزرعة!',
      titulo: 'عيد الملوك والجانيراس في المزرعة',
      subtitulo: 'من رأس السنة إلى عيد الملوك، واليوم الكبير يوم عيد الملوك.',
      diaGrandeAviso: 'اليوم عيد الملوك! الجوائز مضاعفة.',
      tarefaFeitaHoje: 'تمت اليوم',
      modoTesteAviso: '(وضع التجربة: لم يحفظ شيء.)',
      btnJaneiras: 'غناء الجانيراس',
      btnFava: 'حبة الفول',
      btnBoloReis: 'بولو ري عيد الملوك',
      btnVoltar: 'رجوع',
      janeirasTitulo: 'الجانيراس',
      janeirasSubtitulo: 'Fygmo وFygmo II ينضمان إلى الفرقة',
      janeirasJaFeitaHoje: 'غنيت الجانيراس اليوم. غدا أبواب أخرى.',
      janeirasCenas: [
        { situacao: 'عند الباب الأول ينضم Fygmo إلى الفرقة ويغني بصوت عال ونشاز لدرجة أن الجيران يغلقون النوافذ.', opcoes: ['الغناء بصوت أعلى، فقط لتغطية صوته', 'الطلب منه أن يردد اللازمة فقط، بصوت خافت', 'تغيير الشارع وتركه يغني هناك وحده'], correta: 1 },
        { situacao: 'يركض Fygmo II في المقدمة ويطرق كل الأبواب قبل وصول الفرقة، ليأخذ ما يقدمه الجيران.', opcoes: ['وضعه في آخر الفرقة، بجانب Chizo', 'تركه يذهب، فهو يوفر التعب على الفرقة', 'طرق الأبواب أيضا، لكن بسرعة أكبر'], correta: 0 },
        { situacao: 'في منتصف الأغنية ينسى YoshiCat الكلمات. يهمس له Fygmo بنسخة جديدة، كلها عن البلوط.', opcoes: ['غناء نسخة البلوط حتى النهاية، بلا خوف', 'التظاهر بأن الأغنية انتهت هنا', 'العودة إلى البداية وغناء الكلمات الصحيحة'], correta: 2 },
        { situacao: 'جارة تقدم صينية من الفيليوش للفرقة. والخنزيران قد غرسا خطميهما في منتصف الصينية.', opcoes: ['الشكر وتقسيم الفيليوش على الجميع', 'ترك الصينية للخنزيرين، من باب الطيبة', 'إخفاء الصينية خلف Chizo'], correta: 0 }
      ],
      janeirasVitoria: 'تنتهي الأغنية صحيحة ومتناغمة. يتمنى الجيران للفرقة سنة سعيدة، ويهز Chizo ذيله عند كل باب، ويقسم Fygmo وFygmo II أنهما غنيا أيضا.',
      janeirasDerrota: 'هذه المرة خرجت الأغنية عن اللحن، وبقي باب لم يفتح. لا أحد يغضب: غدا أبواب أخرى. لم يضع شيء.',
      favaTitulo: 'حبة الفول',
      favaSubtitulo: 'من معه حبة الفول؟ Fygmos يعرفان',
      favaJaFeitaHoje: 'كشف أمر حبة الفول اليوم. غدا شريحة أخرى.',
      favaCenas: [
        { situacao: 'يصل البولو ري إلى المائدة. يقطع Fygmo شريحته بكل عناية حول حبة الفول ويتركها في الصحن.', opcoes: ['تهنئته على دقة التصويب', 'تذكيره بأن حبة الفول من شريحته', 'أخذ حبة الفول وإخفاؤها في المنديل'], correta: 1 },
        { situacao: 'وجد Fygmo II حبة الفول ويقسم أن Chizo هو من وضعها في شريحته عمدا.', opcoes: ['تصديقه، لأن Chizo يبدو مذنبا', 'الطلب من Chizo دفع ثمن الكعكة القادمة', 'تذكيره: من معه حبة الفول يدفع ثمن الكعكة'], correta: 2 },
        { situacao: 'يقترح الخنزيران البحث عن حبة الفول بخطميهما قبل تقطيع الكعكة، توفيرا للوقت.', opcoes: ['تقطيع الشرائح وترك الحظ يقرر', 'تركهما يبحثان، لكن بحافر واحد فقط', 'قسم الكعكة نصفين وإعطاؤهما نصفا'], correta: 0 },
        { situacao: 'انتهى البولو ري ولم يجد أحد حبة الفول. Fygmo يصفر بخفوت وينظر إلى السقف.', opcoes: ['عد كل فتات المائدة، واحدة واحدة', 'الاستنتاج أن هذه الكعكة جاءت حقا بلا حبة فول', 'سؤال Fygmo بهدوء عن حبة الفول'], correta: 2 }
      ],
      favaVitoria: 'تظهر حبة الفول وتطبق القاعدة: من وجدها يدفع ثمن البولو ري القادم. يتنهد Fygmo وFygmo II ويعدان بالتكفل بذلك.',
      favaDerrota: 'هذه المرة بقي أمر حبة الفول بلا تفسير، وخرج Fygmos وهما يصفران. لم يكلف ذلك شيئا: غدا شريحة أخرى.',
      boloReisTitulo: 'بولو ري عيد الملوك',
      boloReisJaFeitaHoje: 'صنعت البولو ري اليوم. بولو ري الغد يبقى للغد.',
      boloReisFalta: 'ما زالت تنقص القطرات للبولو ري. يلزم جمع المزيد ثم العودة.',
      boloReisSucesso: 'يخرج من الفرن بولو ري مستدير مليء بالفاكهة المسكرة، ومطبخ المزرعة تفوح منه رائحة عيد الملوك. يتطوع Fygmo وFygmo II لتذوقه أولا، من باب الأمان.'
    }
  },
  santos: {
    pt: {
      faixa: 'Há Santos Populares na Quinta!',
      titulo: 'Santos Populares na Quinta',
      subtitulo: 'Santo António, São João e São Pedro: três dias grandes, com os prémios a dobrar.',
      diaGrandeAviso: 'Hoje é dia grande! Os prémios contam a dobrar.',
      // Um aviso «Hoje é...» por dia grande (a chave é o número do dia; ver festaAvisoDiaGrande).
      diaGrandeAvisos: { 13: 'Hoje é dia de Santo António! Os prémios contam a dobrar.', 24: 'Hoje é dia de São João! Os prémios contam a dobrar.', 29: 'Hoje é dia de São Pedro! Os prémios contam a dobrar.' },
      tarefaFeitaHoje: 'já feita hoje',
      modoTesteAviso: '(Modo de teste: nada ficou gravado.)',
      btnManjerico: 'O Manjerico',
      btnSardinhada: 'A Sardinhada',
      btnArraial: 'O Arraial',
      btnVoltar: 'Voltar',

      manjericoTitulo: 'O Manjerico',
      manjericoSubtitulo: 'O Fygmo e o Fygmo II querem ajudar com a quadra',
      manjericoJaFeitaHoje: 'Já cuidaste do manjerico hoje. Amanhã há outro vaso.',
      manjericoCenas: [
        { situacao: 'O Fygmo lê a quadra do manjerico em voz alta e troca a última rima por "bolota". Os vizinhos aplaudem, sem perceber.', opcoes: ['Aplaudir também, que a bolota é rima de ocasião', 'Pedir-lhe que leia a quadra como está escrita', 'Esconder o papelinho e inventar outra quadra'], correta: 1 },
        { situacao: 'O Fygmo II cheira o manjerico com tanto entusiasmo que o vaso fica meio vazio. Jura que só quis confirmar o cheiro.', opcoes: ['Deixá-lo cheirar à vontade, que a planta aguenta', 'Dar-lhe o vaso a guardar, que ele é de confiança', 'Pôr o vaso no parapeito, longe do focinho dele'], correta: 2 },
        { situacao: 'Um vizinho vem pedir um manjerico para oferecer. O Fygmo já chegou com uma dúzia, todos sem quadra e todos meio mordidos.', opcoes: ['Escolher um só manjerico e pôr-lhe uma quadra', 'Dar a dúzia toda e pedir ao vizinho que não volte', 'Dar-lhe os mordidos e guardar os melhores para nós'], correta: 0 },
        { situacao: 'O Fygmo promete escrever a quadra do manjerico. Passada uma hora, tem uma linha: "Ó manjerico, ó bolota".', opcoes: ['Elogiar a rima e pendurar o papel no vaso', 'Ajudá-lo a acabar a quadra, verso a verso', 'Dizer-lhe que as quadras são para os outros'], correta: 1 },
        { situacao: 'O Fygmo II acha que o manjerico precisa de companhia e já lhe trouxe uma cebola e um chapéu.', opcoes: ['Pôr-lhe o chapéu, que o manjerico fica engraçado', 'Plantar a cebola ao lado, para fazer companhia', 'Agradecer e deixar o manjerico sossegado'], correta: 2 }
      ],
      manjericoVitoria: 'O manjerico fica no vaso, com a quadra certa e o cheiro todo. O Fygmo e o Fygmo II suspiram e prometem tratá-lo com muito respeito.',
      manjericoDerrota: 'Desta vez o manjerico ficou com a quadra do Fygmo, toda sobre bolotas. Ninguém levou a mal: amanhã há outro vaso. Nada se perdeu.',

      sardinhadaTitulo: 'A Sardinhada',
      sardinhadaJaFeitaHoje: 'Já assaste sardinhas hoje. As de amanhã ficam para amanhã.',
      sardinhadaFalta: 'Ainda faltam Gotas para a sardinhada. Junta mais e volta cá.',
      sardinhadaSucesso: 'O cheiro das sardinhas assadas sobe pela Quinta e junta toda a gente à mesa. O Fygmo e o Fygmo II juram que só vieram contar as espinhas.',

      arraialTitulo: 'O Arraial e a Fogueira',
      arraialSubtitulo: 'O Fygmo e o Fygmo II querem um lugar junto à fogueira',
      arraialJaFeitaHoje: 'Já cuidaste do arraial hoje. Amanhã há outra noite.',
      arraialCenas: [
        { situacao: 'O Fygmo quer saltar a fogueira a correr, desde a ponta do terreiro. A lenha ainda mal pegou.', opcoes: ['Pedir-lhe que espere por umas brasas mais baixas', 'Dar-lhe balanço e contar até três, em voz alta', 'Dizer-lhe que a fogueira salta primeiro, por cortesia'], correta: 0 },
        { situacao: 'O Fygmo II oferece-se para atiçar a fogueira. Chega com um braçado de ramos e a caixa de fósforos, muito sério.', opcoes: ['Deixá-lo atiçar, que ele nunca fez asneira nenhuma', 'Dar-lhe os fósforos e ficar a ver, bem longe', 'Guardar os fósforos e deixá-lo empilhar os ramos'], correta: 2 },
        { situacao: 'Começa a música e o Fygmo II dança com tanto entusiasmo que pisa tudo o que se mexe.', opcoes: ['Dançar com ele e pedir ao Chizo que fique de reserva', 'Ensinar-lhe o passo, devagar, ao canto do terreiro', 'Pedir-lhe que dance só quando ninguém estiver perto'], correta: 1 },
        { situacao: 'O Fygmo monta uma banca no arraial e cobra uma bolota por pessoa, sem dizer a quê.', opcoes: ['Perguntar-lhe o que vende e só então pagar', 'Dar-lhe duas bolotas, para ele ficar contente', 'Pagar a bolota e esperar para ver o que sai'], correta: 0 },
        { situacao: 'Já é tarde. O Fygmo e o Fygmo II adormecem ao lado da fogueira, encostados um ao outro, com o arraial ainda a meio.', opcoes: ['Deixá-los dormir junto às brasas, sem ninguém por perto', 'Pôr-lhes uma manta e levá-los para longe do lume', 'Acordá-los para ver quem aguenta mais tempo acordado'], correta: 1 }
      ],
      arraialVitoria: 'A fogueira arde sem sustos e o arraial anima-se. O Fygmo e o Fygmo II dançam no seu canto, o Chizo vigia as brasas e ninguém sai chamuscado.',
      arraialDerrota: 'Desta vez a fogueira ficou entregue aos Fygmos e o cesto das bolotas cheira um pouco a chamuscado. O arraial continua. Nada se perdeu.'
    },
    en: {
      faixa: 'Popular Saints on the Quinta!',
      titulo: 'Popular Saints on the Quinta',
      subtitulo: 'Saint Anthony, Saint John and Saint Peter: three big days, with prizes counting double.',
      diaGrandeAviso: 'Today is a big day! Prizes count double.',
      // Um aviso «Hoje é...» por dia grande (a chave é o número do dia; ver festaAvisoDiaGrande).
      diaGrandeAvisos: { 13: "Today is Saint Anthony's Day! Prizes count double.", 24: "Today is Saint John's Day! Prizes count double.", 29: "Today is Saint Peter's Day! Prizes count double." },
      tarefaFeitaHoje: 'already done today',
      modoTesteAviso: '(Test mode: nothing was saved.)',
      btnManjerico: 'The Manjerico',
      btnSardinhada: 'The Sardine Grill',
      btnArraial: 'The Arraial',
      btnVoltar: 'Back',

      manjericoTitulo: 'The Manjerico',
      manjericoSubtitulo: 'Fygmo and Fygmo II want to help with the verse',
      manjericoJaFeitaHoje: 'You have already looked after the manjerico today. Tomorrow there is another pot.',
      manjericoCenas: [
        { situacao: 'Fygmo reads the manjerico verse aloud and swaps the last rhyme for "acorn". The neighbours applaud without noticing.', opcoes: ['Applaud too, since acorn rhymes on special occasions', 'Ask him to read the verse as it is written', 'Hide the paper and make up a different verse'], correta: 1 },
        { situacao: 'Fygmo II sniffs the manjerico so keenly that the pot ends up half empty. He swears he only wanted to check the smell.', opcoes: ['Let him sniff away, the plant can take it', 'Hand him the pot to guard, he is trustworthy', 'Put the pot on the sill, far from his snout'], correta: 2 },
        { situacao: 'A neighbour comes to ask for a manjerico to give as a gift. Fygmo has already arrived with a dozen, all without a verse and all half chewed.', opcoes: ['Pick a single manjerico and give it a verse', 'Hand over the whole dozen and ask him not to return', 'Give him the chewed ones and keep the best for us'], correta: 0 },
        { situacao: 'Fygmo promises to write the manjerico verse. An hour later he has one line: "Oh manjerico, oh acorn".', opcoes: ['Praise the rhyme and pin the paper to the pot', 'Help him finish the verse, line by line', 'Tell him verses are for other people'], correta: 1 },
        { situacao: 'Fygmo II thinks the manjerico needs company and has brought it an onion and a hat.', opcoes: ['Put the hat on, the manjerico looks cute in it', 'Plant the onion beside it, for company', 'Say thanks and leave the manjerico in peace'], correta: 2 }
      ],
      manjericoVitoria: 'The manjerico stays in its pot, with the right verse and all its scent. Fygmo and Fygmo II sigh and promise to treat it with great respect.',
      manjericoDerrota: 'This time the manjerico ended up with the verse by Fygmo, all about acorns. Nobody minded: there is another pot tomorrow. Nothing was lost.',

      sardinhadaTitulo: 'The Sardine Grill',
      sardinhadaJaFeitaHoje: "You have already grilled sardines today. Tomorrow's will wait until tomorrow.",
      sardinhadaFalta: 'You still need more Drops for the sardine grill. Gather some more and come back.',
      sardinhadaSucesso: 'The smell of grilled sardines drifts over the Quinta and brings everyone to the table. Fygmo and Fygmo II swear they only came to count the fish bones.',

      arraialTitulo: 'The Arraial and the Bonfire',
      arraialSubtitulo: 'Fygmo and Fygmo II want a spot by the bonfire',
      arraialJaFeitaHoje: 'You have already looked after the arraial today. Tomorrow there is another night.',
      arraialCenas: [
        { situacao: 'Fygmo wants to jump the bonfire at a run, from the far end of the yard. The wood has barely caught.', opcoes: ['Ask him to wait until the embers are lower', 'Give him a run-up and count to three aloud', 'Tell him the bonfire jumps first, out of courtesy'], correta: 0 },
        { situacao: 'Fygmo II offers to stoke the bonfire. He arrives with an armful of branches and the matchbox, very solemn.', opcoes: ['Let him stoke it, he has never caused any trouble', 'Give him the matches and watch from afar', 'Keep the matches and let him stack the branches'], correta: 2 },
        { situacao: 'The music starts and Fygmo II dances so eagerly that he treads on everything that moves.', opcoes: ['Dance with him and ask Chizo to stand by', 'Teach him the steps in a quiet corner', 'Ask him to dance only when nobody is nearby'], correta: 1 },
        { situacao: 'Fygmo sets up a stall at the arraial and charges one acorn per person, without saying for what.', opcoes: ['Ask him what he is selling before paying', 'Give him two acorns, to keep him happy', 'Pay the acorn and wait to see what happens'], correta: 0 },
        { situacao: 'It is late. Fygmo and Fygmo II fall asleep by the bonfire, leaning on each other, with the arraial only half over.', opcoes: ['Let them sleep by the embers, with nobody around', 'Cover them up and move them away from the fire', 'Wake them to see who stays awake the longest'], correta: 1 }
      ],
      arraialVitoria: 'The bonfire burns without a scare and the arraial cheers up. Fygmo and Fygmo II dance in their own corner, Chizo watches the embers and nobody gets singed.',
      arraialDerrota: 'This time the bonfire was left to the Fygmos and the acorn basket now smells slightly scorched. The arraial goes on. Nothing was lost.'
    },
    es: {
      faixa: '¡Hay Santos Populares en la Quinta!',
      titulo: 'Santos Populares en la Quinta',
      subtitulo: 'San Antonio, San Juan y San Pedro: tres días grandes, con los premios al doble.',
      diaGrandeAviso: '¡Hoy es un día grande! Los premios cuentan el doble.',
      // Um aviso «Hoje é...» por dia grande (a chave é o número do dia; ver festaAvisoDiaGrande).
      diaGrandeAvisos: { 13: '¡Hoy es el día de San Antonio! Los premios cuentan el doble.', 24: '¡Hoy es el día de San Juan! Los premios cuentan el doble.', 29: '¡Hoy es el día de San Pedro! Los premios cuentan el doble.' },
      tarefaFeitaHoje: 'ya hecha hoy',
      modoTesteAviso: '(Modo de prueba: no se ha guardado nada.)',
      btnManjerico: 'El Manjerico',
      btnSardinhada: 'La Sardinada',
      btnArraial: 'El Arraial',
      btnVoltar: 'Volver',

      manjericoTitulo: 'El Manjerico',
      manjericoSubtitulo: 'El Fygmo y el Fygmo II quieren ayudar con la cuarteta',
      manjericoJaFeitaHoje: 'Hoy ya has cuidado del manjerico. Mañana hay otra maceta.',
      manjericoCenas: [
        { situacao: 'El Fygmo lee en voz alta la cuarteta del manjerico y cambia la última rima por "bellota". Los vecinos aplauden sin darse cuenta.', opcoes: ['Aplaudir también, que la bellota rima de ocasión', 'Pedirle que lea la cuarteta como está escrita', 'Esconder el papelito e inventar otra cuarteta'], correta: 1 },
        { situacao: 'El Fygmo II huele el manjerico con tanto entusiasmo que la maceta queda medio vacía. Jura que solo quería comprobar el olor.', opcoes: ['Dejarle oler a gusto, que la planta aguanta bien', 'Darle la maceta a guardar, que es de total confianza', 'Poner la maceta en el alféizar, lejos del hocico'], correta: 2 },
        { situacao: 'Un vecino viene a pedir un manjerico para regalar. El Fygmo ya ha llegado con una docena, todos sin cuarteta y todos medio mordidos.', opcoes: ['Elegir un manjerico y ponerle una cuarteta', 'Dar la docena entera y pedirle que no vuelva', 'Darle los mordidos y quedarnos con los mejores'], correta: 0 },
        { situacao: 'El Fygmo promete escribir la cuarteta del manjerico. Pasada una hora, tiene una línea: "Oh manjerico, oh bellota".', opcoes: ['Elogiar la rima y colgar el papel en la maceta', 'Ayudarle a acabar la cuarteta, verso a verso', 'Decirle que las cuartetas son para los demás'], correta: 1 },
        { situacao: 'El Fygmo II cree que el manjerico necesita compañía y le ha traído una cebolla y un sombrero.', opcoes: ['Ponerle el sombrero, que el manjerico queda gracioso', 'Plantar la cebolla al lado, para hacerle compañía', 'Dar las gracias y dejar el manjerico en paz'], correta: 2 }
      ],
      manjericoVitoria: 'El manjerico se queda en su maceta, con la cuarteta correcta y todo su olor. El Fygmo y el Fygmo II suspiran y prometen tratarlo con mucho respeto.',
      manjericoDerrota: 'Esta vez el manjerico se quedó con la cuarteta del Fygmo, toda sobre bellotas. Nadie se lo tomó a mal: mañana hay otra maceta. No se perdió nada.',

      sardinhadaTitulo: 'La Sardinada',
      sardinhadaJaFeitaHoje: 'Hoy ya has asado sardinas. Las de mañana, para mañana.',
      sardinhadaFalta: 'Todavía faltan Gotas para la sardinada. Junta más y vuelve.',
      sardinhadaSucesso: 'El olor de las sardinas asadas sube por la Quinta y reúne a todos en la mesa. El Fygmo y el Fygmo II juran que solo vinieron a contar las espinas.',

      arraialTitulo: 'El Arraial y la Hoguera',
      arraialSubtitulo: 'El Fygmo y el Fygmo II quieren un sitio junto a la hoguera',
      arraialJaFeitaHoje: 'Hoy ya has cuidado del arraial. Mañana hay otra noche.',
      arraialCenas: [
        { situacao: 'El Fygmo quiere saltar la hoguera corriendo, desde el fondo del patio. La leña apenas ha prendido.', opcoes: ['Pedirle que espere a que las brasas bajen', 'Darle impulso y contar hasta tres en voz alta', 'Decirle que la hoguera salta primero, por cortesía'], correta: 0 },
        { situacao: 'El Fygmo II se ofrece a avivar la hoguera. Llega con un brazado de ramas y la caja de cerillas, muy serio.', opcoes: ['Dejarle avivarla, que nunca ha hecho una travesura', 'Darle las cerillas y mirar desde bien lejos', 'Guardar las cerillas y dejarle apilar las ramas'], correta: 2 },
        { situacao: 'Empieza la música y el Fygmo II baila con tanto entusiasmo que pisa todo lo que se mueve.', opcoes: ['Bailar con él y pedirle al Chizo que esté de reserva', 'Enseñarle el paso, despacio, en un rincón del patio', 'Pedirle que baile solo cuando no haya nadie cerca'], correta: 1 },
        { situacao: 'El Fygmo monta un puesto en el arraial y cobra una bellota por persona, sin decir por qué.', opcoes: ['Preguntarle qué vende antes de pagar', 'Darle dos bellotas para que esté contento', 'Pagar la bellota y esperar a ver qué sale'], correta: 0 },
        { situacao: 'Ya es tarde. El Fygmo y el Fygmo II se duermen junto a la hoguera, apoyados el uno en el otro, con el arraial aún a medias.', opcoes: ['Dejarles dormir junto a las brasas, sin nadie cerca', 'Ponerles una manta y llevarlos lejos del fuego', 'Despertarlos para ver quién aguanta más despierto'], correta: 1 }
      ],
      arraialVitoria: 'La hoguera arde sin sustos y el arraial se anima. El Fygmo y el Fygmo II bailan en su rincón, el Chizo vigila las brasas y nadie se chamusca.',
      arraialDerrota: 'Esta vez la hoguera quedó en manos de los Fygmos y el cesto de las bellotas huele un poco a chamuscado. El arraial continúa. No se perdió nada.'
    },
    fr: {
      faixa: 'Il y a les Saints Populaires à la Quinta !',
      titulo: 'Saints Populaires à la Quinta',
      subtitulo: 'Saint Antoine, Saint Jean et Saint Pierre : trois grands jours, avec des récompenses doublées.',
      diaGrandeAviso: 'Aujourd’hui, c’est un grand jour ! Les récompenses comptent double.',
      diaGrandeAvisos: { 13: 'Aujourd’hui, c’est la Saint-Antoine ! Les récompenses comptent double.', 24: 'Aujourd’hui, c’est la Saint-Jean ! Les récompenses comptent double.', 29: 'Aujourd’hui, c’est la Saint-Pierre ! Les récompenses comptent double.' },
      tarefaFeitaHoje: 'déjà faite aujourd’hui',
      modoTesteAviso: '(Mode test : rien n’a été enregistré.)',
      btnManjerico: 'Le Manjerico',
      btnSardinhada: 'La Sardinhada',
      btnArraial: 'L’Arraial',
      btnVoltar: 'Retour',

      manjericoTitulo: 'Le Manjerico',
      manjericoSubtitulo: 'Fygmo et Fygmo II veulent aider avec le quatrain',
      manjericoJaFeitaHoje: 'Tu as déjà soigné le manjerico aujourd’hui. Demain, il y a un autre pot.',
      manjericoCenas: [
        { situacao: 'Fygmo lit à voix haute le quatrain du manjerico et remplace la dernière rime par « gland ». Les voisins applaudissent, sans comprendre.', opcoes: ['Applaudir aussi, le gland est une rime de circonstance', 'Lui demander de lire le quatrain tel qu’il est écrit', 'Cacher le petit papier et inventer un autre quatrain'], correta: 1 },
        { situacao: 'Fygmo II renifle le manjerico avec tant d’enthousiasme que le pot est à moitié vide. Il jure qu’il voulait seulement confirmer l’odeur.', opcoes: ['Le laisser renifler à sa guise, la plante résiste', 'Lui confier le pot, il est de confiance', 'Poser le pot sur le rebord, loin de son groin'], correta: 2 },
        { situacao: 'Un voisin vient demander un manjerico à offrir. Fygmo est déjà arrivé avec une douzaine, tous sans quatrain et tous à moitié mordus.', opcoes: ['Choisir un seul manjerico et y mettre un quatrain', 'Donner toute la douzaine et demander au voisin de ne pas revenir', 'Lui donner les mordus et garder les meilleurs pour nous'], correta: 0 },
        { situacao: 'Fygmo promet d’écrire le quatrain du manjerico. Une heure plus tard, il a une ligne : « Ô manjerico, ô gland ».', opcoes: ['Louer la rime et accrocher le papier au pot', 'L’aider à finir le quatrain, vers après vers', 'Lui dire que les quatrains sont pour les autres'], correta: 1 },
        { situacao: 'Fygmo II pense que le manjerico a besoin de compagnie et lui a déjà apporté un oignon et un chapeau.', opcoes: ['Lui mettre le chapeau, le manjerico sera drôle', 'Planter l’oignon à côté, pour lui tenir compagnie', 'Remercier et laisser le manjerico tranquille'], correta: 2 }
      ],
      manjericoVitoria: 'Le manjerico reste dans son pot, avec le bon quatrain et tout son parfum. Fygmo et Fygmo II soupirent et promettent de le traiter avec beaucoup de respect.',
      manjericoDerrota: 'Cette fois, le manjerico a hérité du quatrain de Fygmo, tout sur les glands. Personne ne lui en veut : demain, il y a un autre pot. Rien n’est perdu.',

      sardinhadaTitulo: 'La Sardinhada',
      sardinhadaJaFeitaHoje: 'Tu as déjà grillé des sardines aujourd’hui. Celles de demain, ce sera demain.',
      sardinhadaFalta: 'Il manque encore des Gouttes pour la sardinhada. Rassemble-en plus et reviens.',
      sardinhadaSucesso: 'L’odeur des sardines grillées monte à travers la Quinta et réunit tout le monde à table. Fygmo et Fygmo II jurent qu’ils sont seulement venus compter les arêtes.',

      arraialTitulo: 'L’Arraial et le Feu de Joie',
      arraialSubtitulo: 'Fygmo et Fygmo II veulent une place près du feu',
      arraialJaFeitaHoje: 'Tu as déjà veillé sur l’arraial aujourd’hui. Demain, il y a une autre soirée.',
      arraialCenas: [
        { situacao: 'Fygmo veut sauter le feu en courant, depuis le bout de l’esplanade. Le bois a à peine pris.', opcoes: ['Lui demander d’attendre des braises plus basses', 'Lui donner de l’élan et compter jusqu’à trois, à voix haute', 'Lui dire que c’est le feu qui saute en premier, par politesse'], correta: 0 },
        { situacao: 'Fygmo II propose d’attiser le feu. Il arrive avec une brassée de branches et la boîte d’allumettes, très sérieux.', opcoes: ['Le laisser attiser, il n’a jamais fait aucune bêtise', 'Lui donner les allumettes et regarder, bien loin', 'Garder les allumettes et le laisser empiler les branches'], correta: 2 },
        { situacao: 'La musique commence et Fygmo II danse avec tant d’enthousiasme qu’il piétine tout ce qui bouge.', opcoes: ['Danser avec lui et demander à Chizo de rester en réserve', 'Lui apprendre le pas, doucement, dans un coin de l’esplanade', 'Lui demander de danser seulement quand personne n’est près'], correta: 1 },
        { situacao: 'Fygmo monte un stand à l’arraial et fait payer un gland par personne, sans dire pour quoi.', opcoes: ['Lui demander ce qu’il vend et seulement ensuite payer', 'Lui donner deux glands pour qu’il soit content', 'Payer le gland et attendre de voir ce qui sort'], correta: 0 },
        { situacao: 'Il est tard. Fygmo et Fygmo II s’endorment près du feu, serrés l’un contre l’autre, alors que l’arraial est à moitié fini.', opcoes: ['Les laisser dormir près des braises, sans personne autour', 'Leur mettre une couverture et les éloigner du feu', 'Les réveiller pour voir qui reste éveillé le plus longtemps'], correta: 1 }
      ],
      arraialVitoria: 'Le feu brûle sans accroc et l’arraial s’anime. Fygmo et Fygmo II dansent dans leur coin, Chizo surveille les braises et personne n’est roussi.',
      arraialDerrota: 'Cette fois, le feu a été confié aux Fygmos et le panier de glands sent un peu le roussi. L’arraial continue. Rien n’est perdu.'
    },
    de: {
      faixa: 'Es sind die Volksheiligen auf der Quinta!',
      titulo: 'Volksheilige auf der Quinta',
      subtitulo: 'Sankt Antonius, Sankt Johannes und Sankt Petrus: drei große Tage mit doppelten Belohnungen.',
      diaGrandeAviso: 'Heute ist ein großer Tag! Die Belohnungen zählen doppelt.',
      diaGrandeAvisos: { 13: 'Heute ist Sankt Antonius! Die Belohnungen zählen doppelt.', 24: 'Heute ist Sankt Johannes! Die Belohnungen zählen doppelt.', 29: 'Heute ist Sankt Petrus! Die Belohnungen zählen doppelt.' },
      tarefaFeitaHoje: 'heute schon erledigt',
      modoTesteAviso: '(Testmodus: Es wurde nichts gespeichert.)',
      btnManjerico: 'Der Manjerico',
      btnSardinhada: 'Die Sardinhada',
      btnArraial: 'Der Arraial',
      btnVoltar: 'Zurück',

      manjericoTitulo: 'Der Manjerico',
      manjericoSubtitulo: 'Fygmo und Fygmo II wollen beim Vierzeiler helfen',
      manjericoJaFeitaHoje: 'Du hast heute schon den Manjerico gepflegt. Morgen gibt es einen anderen Topf.',
      manjericoCenas: [
        { situacao: 'Fygmo liest den Vierzeiler des Manjerico laut vor und ersetzt den letzten Reim durch «Eichel». Die Nachbarn applaudieren, ohne etwas zu verstehen.', opcoes: ['Auch applaudieren, Eichel ist ein Reim für den Anlass', 'Ihn bitten, den Vierzeiler so zu lesen, wie er geschrieben steht', 'Den Zettel verstecken und einen anderen Vierzeiler erfinden'], correta: 1 },
        { situacao: 'Fygmo II schnuppert so begeistert am Manjerico, dass der Topf halb leer ist. Er schwört, er habe nur den Duft bestätigen wollen.', opcoes: ['Ihn schnuppern lassen, wie er will, die Pflanze hält das aus', 'Ihm den Topf anvertrauen, er ist vertrauenswürdig', 'Den Topf aufs Fensterbrett stellen, weit weg von seiner Schnauze'], correta: 2 },
        { situacao: 'Ein Nachbar kommt und bittet um einen Manjerico zum Verschenken. Fygmo ist schon mit einem Dutzend angekommen, alle ohne Vierzeiler und alle halb angebissen.', opcoes: ['Nur einen Manjerico auswählen und einen Vierzeiler dazulegen', 'Das ganze Dutzend geben und den Nachbarn bitten, nicht wiederzukommen', 'Ihm die angebissenen geben und die besten für uns behalten'], correta: 0 },
        { situacao: 'Fygmo verspricht, den Vierzeiler des Manjerico zu schreiben. Eine Stunde später hat er eine Zeile: «Oh Manjerico, oh Eichel».', opcoes: ['Den Reim loben und den Zettel an den Topf hängen', 'Ihm helfen, den Vierzeiler zu beenden, Vers für Vers', 'Ihm sagen, Vierzeiler seien für andere'], correta: 1 },
        { situacao: 'Fygmo II findet, der Manjerico brauche Gesellschaft, und hat ihm schon eine Zwiebel und einen Hut gebracht.', opcoes: ['Ihm den Hut aufsetzen, der Manjerico wird lustig aussehen', 'Die Zwiebel daneben einpflanzen, damit sie ihm Gesellschaft leistet', 'Danken und den Manjerico in Ruhe lassen'], correta: 2 }
      ],
      manjericoVitoria: 'Der Manjerico bleibt in seinem Topf, mit dem richtigen Vierzeiler und seinem ganzen Duft. Fygmo und Fygmo II seufzen und versprechen, ihn mit viel Respekt zu behandeln.',
      manjericoDerrota: 'Diesmal hat der Manjerico Fygmos Vierzeiler geerbt, ganz über Eicheln. Niemand nimmt es übel: Morgen gibt es einen anderen Topf. Nichts ist verloren.',

      sardinhadaTitulo: 'Die Sardinhada',
      sardinhadaJaFeitaHoje: 'Du hast heute schon Sardinen gegrillt. Die von morgen gibt es morgen.',
      sardinhadaFalta: 'Für die Sardinhada fehlen noch Tropfen. Sammle mehr und komm wieder.',
      sardinhadaSucesso: 'Der Duft gegrillter Sardinen zieht durch die Quinta und versammelt alle am Tisch. Fygmo und Fygmo II schwören, sie seien nur gekommen, um die Gräten zu zählen.',

      arraialTitulo: 'Der Arraial und das Freudenfeuer',
      arraialSubtitulo: 'Fygmo und Fygmo II wollen einen Platz am Feuer',
      arraialJaFeitaHoje: 'Du hast heute schon über den Arraial gewacht. Morgen gibt es einen anderen Abend.',
      arraialCenas: [
        { situacao: 'Fygmo will im Lauf über das Feuer springen, vom Ende des Platzes aus. Das Holz hat kaum Feuer gefangen.', opcoes: ['Ihn bitten, auf niedrigere Glut zu warten', 'Ihm Anlauf geben und laut bis drei zählen', 'Ihm sagen, das Feuer springe aus Höflichkeit zuerst'], correta: 0 },
        { situacao: 'Fygmo II bietet an, das Feuer zu schüren. Er kommt mit einem Arm voll Zweigen und der Streichholzschachtel an, sehr ernst.', opcoes: ['Ihn schüren lassen, er hat noch nie etwas Dummes gemacht', 'Ihm die Streichhölzer geben und aus großer Entfernung zusehen', 'Die Streichhölzer behalten und ihn die Zweige stapeln lassen'], correta: 2 },
        { situacao: 'Die Musik beginnt, und Fygmo II tanzt so begeistert, dass er alles zertrampelt, was sich bewegt.', opcoes: ['Mit ihm tanzen und Chizo bitten, in Reserve zu bleiben', 'Ihm den Schritt beibringen, behutsam, in einer Ecke des Platzes', 'Ihn bitten, nur zu tanzen, wenn niemand in der Nähe ist'], correta: 1 },
        { situacao: 'Fygmo baut auf dem Arraial einen Stand auf und verlangt pro Person eine Eichel, ohne zu sagen, wofür.', opcoes: ['Ihn fragen, was er verkauft, und erst dann bezahlen', 'Ihm zwei Eicheln geben, damit er zufrieden ist', 'Die Eichel bezahlen und abwarten, was herauskommt'], correta: 0 },
        { situacao: 'Es ist spät. Fygmo und Fygmo II schlafen aneinandergekuschelt am Feuer ein, obwohl der Arraial erst halb vorbei ist.', opcoes: ['Sie bei der Glut schlafen lassen, ohne dass jemand dabei ist', 'Sie zudecken und vom Feuer wegbringen', 'Sie wecken, um zu sehen, wer am längsten wach bleibt'], correta: 1 }
      ],
      arraialVitoria: 'Das Feuer brennt ohne Zwischenfall, und der Arraial kommt in Schwung. Fygmo und Fygmo II tanzen in ihrer Ecke, Chizo bewacht die Glut, und niemand ist versengt.',
      arraialDerrota: 'Diesmal wurde das Feuer den Fygmos anvertraut, und der Korb mit den Eicheln riecht ein wenig angesengt. Der Arraial geht weiter. Nichts ist verloren.'
    },
    it: {
      faixa: 'Ci sono i Santi Popolari alla Quinta!',
      titulo: 'Santi Popolari alla Quinta',
      subtitulo: 'Sant’Antonio, San Giovanni e San Pietro: tre giorni grandi, con premi doppi.',
      diaGrandeAviso: 'Oggi è un giorno grande! I premi valgono il doppio.',
      diaGrandeAvisos: { 13: 'Oggi è Sant’Antonio! I premi valgono il doppio.', 24: 'Oggi è San Giovanni! I premi valgono il doppio.', 29: 'Oggi è San Pietro! I premi valgono il doppio.' },
      tarefaFeitaHoje: 'già fatta oggi',
      modoTesteAviso: '(Modalità di prova: non è stato salvato nulla.)',
      btnManjerico: 'Il Manjerico',
      btnSardinhada: 'La Sardinhada',
      btnArraial: 'L’Arraial',
      btnVoltar: 'Indietro',

      manjericoTitulo: 'Il Manjerico',
      manjericoSubtitulo: 'Fygmo e Fygmo II vogliono aiutare con la quartina',
      manjericoJaFeitaHoje: 'Hai già curato il manjerico oggi. Domani c’è un altro vaso.',
      manjericoCenas: [
        { situacao: 'Fygmo legge ad alta voce la quartina del manjerico e sostituisce l’ultima rima con «ghianda». I vicini applaudono, senza capire.', opcoes: ['Applaudire anche noi, la ghianda è una rima di circostanza', 'Chiedergli di leggere la quartina com’è scritta', 'Nascondere il bigliettino e inventare un’altra quartina'], correta: 1 },
        { situacao: 'Fygmo II annusa il manjerico con tanto entusiasmo che il vaso è mezzo vuoto. Giura che voleva solo confermare il profumo.', opcoes: ['Lasciarlo annusare a suo piacere, la pianta resiste', 'Affidargli il vaso, è persona di fiducia', 'Mettere il vaso sul davanzale, lontano dal suo muso'], correta: 2 },
        { situacao: 'Un vicino viene a chiedere un manjerico da regalare. Fygmo è già arrivato con una dozzina, tutti senza quartina e tutti morsicati a metà.', opcoes: ['Scegliere un solo manjerico e metterci una quartina', 'Dare tutta la dozzina e chiedere al vicino di non tornare', 'Dargli quelli morsicati e tenere i migliori per noi'], correta: 0 },
        { situacao: 'Fygmo promette di scrivere la quartina del manjerico. Un’ora dopo ha una riga: «O manjerico, o ghianda».', opcoes: ['Lodare la rima e appendere il biglietto al vaso', 'Aiutarlo a finire la quartina, verso dopo verso', 'Dirgli che le quartine sono per gli altri'], correta: 1 },
        { situacao: 'Fygmo II pensa che il manjerico abbia bisogno di compagnia e gli ha già portato una cipolla e un cappello.', opcoes: ['Mettergli il cappello, il manjerico sarà buffo', 'Piantare la cipolla accanto, per fargli compagnia', 'Ringraziare e lasciare in pace il manjerico'], correta: 2 }
      ],
      manjericoVitoria: 'Il manjerico resta nel suo vaso, con la quartina giusta e tutto il suo profumo. Fygmo e Fygmo II sospirano e promettono di trattarlo con molto rispetto.',
      manjericoDerrota: 'Stavolta il manjerico ha ereditato la quartina di Fygmo, tutta sulle ghiande. Nessuno se la prende: domani c’è un altro vaso. Non si è perso nulla.',

      sardinhadaTitulo: 'La Sardinhada',
      sardinhadaJaFeitaHoje: 'Hai già grigliato sardine oggi. Quelle di domani saranno domani.',
      sardinhadaFalta: 'Per la sardinhada mancano ancora Gocce. Mettine insieme di più e torna.',
      sardinhadaSucesso: 'L’odore delle sardine alla griglia sale per la Quinta e riunisce tutti a tavola. Fygmo e Fygmo II giurano di essere venuti solo a contare le lische.',

      arraialTitulo: 'L’Arraial e il Falò',
      arraialSubtitulo: 'Fygmo e Fygmo II vogliono un posto vicino al fuoco',
      arraialJaFeitaHoje: 'Hai già vegliato sull’arraial oggi. Domani c’è un’altra serata.',
      arraialCenas: [
        { situacao: 'Fygmo vuole saltare il fuoco di corsa, dal fondo dello spiazzo. La legna ha appena preso.', opcoes: ['Chiedergli di aspettare braci più basse', 'Dargli la rincorsa e contare fino a tre, a voce alta', 'Dirgli che è il fuoco a saltare per primo, per cortesia'], correta: 0 },
        { situacao: 'Fygmo II si offre di attizzare il fuoco. Arriva con un fascio di rami e la scatola di fiammiferi, serissimo.', opcoes: ['Lasciarlo attizzare, non ha mai combinato nessuna sciocchezza', 'Dargli i fiammiferi e guardare, molto lontano', 'Tenere i fiammiferi e lasciarlo impilare i rami'], correta: 2 },
        { situacao: 'La musica comincia e Fygmo II balla con tanto entusiasmo che calpesta tutto ciò che si muove.', opcoes: ['Ballare con lui e chiedere a Chizo di restare di riserva', 'Insegnargli il passo, piano, in un angolo dello spiazzo', 'Chiedergli di ballare solo quando non c’è nessuno vicino'], correta: 1 },
        { situacao: 'Fygmo monta una bancarella all’arraial e fa pagare una ghianda a persona, senza dire per cosa.', opcoes: ['Chiedergli cosa vende e solo dopo pagare', 'Dargli due ghiande perché sia contento', 'Pagare la ghianda e aspettare di vedere cosa esce'], correta: 0 },
        { situacao: 'È tardi. Fygmo e Fygmo II si addormentano vicino al fuoco, stretti l’uno all’altro, con l’arraial a metà.', opcoes: ['Lasciarli dormire vicino alle braci, senza nessuno intorno', 'Mettere loro una coperta e allontanarli dal fuoco', 'Svegliarli per vedere chi resta sveglio più a lungo'], correta: 1 }
      ],
      arraialVitoria: 'Il fuoco brucia senza intoppi e l’arraial si anima. Fygmo e Fygmo II ballano nel loro angolo, Chizo sorveglia le braci e nessuno si è bruciacchiato.',
      arraialDerrota: 'Stavolta il fuoco è stato affidato ai Fygmo e il cesto di ghiande sa un po’ di bruciato. L’arraial continua. Non si è perso nulla.'
    },
    uk: {
      faixa: 'У Quinta Santos Populares!',
      titulo: 'Santos Populares у Quinta',
      subtitulo: 'Святий Антоній, святий Іван і святий Петро: три головні дні з подвійними нагородами.',
      diaGrandeAviso: 'Сьогодні головний день! Нагороди подвоюються.',
      // Um aviso «Hoje é...» por dia grande (a chave é o número do dia; ver festaAvisoDiaGrande).
      diaGrandeAvisos: { 13: 'Сьогодні день святого Антонія! Нагороди подвоюються.', 24: 'Сьогодні день святого Івана! Нагороди подвоюються.', 29: 'Сьогодні день святого Петра! Нагороди подвоюються.' },
      tarefaFeitaHoje: 'сьогодні вже зроблено',
      modoTesteAviso: '(Тестовий режим: нічого не збережено.)',
      btnManjerico: 'Manjerico',
      btnSardinhada: 'Sardinhada',
      btnArraial: 'Arraial',
      btnVoltar: 'Назад',

      manjericoTitulo: 'Manjerico',
      manjericoSubtitulo: 'Fygmo і Fygmo II хочуть допомогти з віршиком',
      manjericoJaFeitaHoje: 'Сьогодні про Manjerico вже подбано. Завтра буде інший вазон.',
      manjericoCenas: [
        { situacao: 'Fygmo вголос читає віршик до Manjerico й замінює останню риму на «жолудь». Сусіди аплодують, нічого не зрозумівши.', opcoes: ['Теж поаплодувати, бо жолудь — рима на всі випадки', 'Попросити його прочитати віршик так, як написано', 'Сховати папірець і вигадати інший віршик'], correta: 1 },
        { situacao: 'Fygmo II нюхає Manjerico з таким запалом, що вазон наполовину порожніє. Клянеться, що хотів лише перевірити запах.', opcoes: ['Хай нюхає досхочу, рослина витримає', 'Віддати йому вазон на зберігання, бо він надійний', 'Поставити вазон на підвіконня, подалі від його рильця'], correta: 2 },
        { situacao: 'Сусід приходить попросити Manjerico, щоб подарувати. Fygmo вже приніс дюжину, усі без віршика й усі надкушені.', opcoes: ['Вибрати один Manjerico й додати до нього віршик', 'Віддати всю дюжину й попросити сусіда більше не приходити', 'Віддати йому надкушені, а найкращі лишити собі'], correta: 0 },
        { situacao: 'Fygmo обіцяє написати віршик до Manjerico. За годину в нього є один рядок: «Ой, Manjerico, ой, жолудь».', opcoes: ['Похвалити риму й почепити папірець на вазон', 'Допомогти йому закінчити віршик, рядок за рядком', 'Сказати йому, що віршики — справа інших'], correta: 1 },
        { situacao: 'Fygmo II вважає, що Manjerico потрібна компанія, і вже приніс йому цибулину й капелюх.', opcoes: ['Надягти на нього капелюх, бо Manjerico так кумедніший', 'Посадити поруч цибулину, для компанії', 'Подякувати й дати Manjerico спокій'], correta: 2 }
      ],
      manjericoVitoria: 'Manjerico лишається у вазоні, з правильним віршиком і всім своїм ароматом. Fygmo і Fygmo II зітхають і обіцяють ставитися до нього з великою повагою.',
      manjericoDerrota: 'Цього разу Manjerico дістався віршик від Fygmo, увесь про жолуді. Ніхто не ображається: завтра буде інший вазон. Нічого не втрачено.',

      sardinhadaTitulo: 'Sardinhada',
      sardinhadaJaFeitaHoje: 'Сьогодні сардини вже засмажено. Завтрашні — завтра.',
      sardinhadaFalta: 'Для Sardinhada ще бракує Крапель. Збери більше й повертайся.',
      sardinhadaSucesso: 'Запах смажених сардин здіймається над Quinta й збирає всіх до столу. Fygmo і Fygmo II клянуться, що прийшли лише порахувати кісточки.',

      arraialTitulo: 'Arraial і Багаття',
      arraialSubtitulo: 'Fygmo і Fygmo II хочуть місце біля багаття',
      arraialJaFeitaHoje: 'Сьогодні про Arraial уже подбано. Завтра буде інша ніч.',
      arraialCenas: [
        { situacao: 'Fygmo хоче перестрибнути через багаття з розгону, від самого краю майданчика. Дрова ледве зайнялися.', opcoes: ['Попросити його дочекатися нижчого жару', 'Підштовхнути його й голосно порахувати до трьох', 'Сказати йому, що багаття стрибає перше, з ввічливості'], correta: 0 },
        { situacao: 'Fygmo II зголошується розпалити багаття. Приходить з оберемком гілок і коробкою сірників, дуже серйозний.', opcoes: ['Хай розпалює, він же ніколи не накоїв дурниць', 'Дати йому сірники й дивитися здалеку', 'Сховати сірники й дати йому складати гілки'], correta: 2 },
        { situacao: 'Починається музика, і Fygmo II танцює з таким запалом, що наступає на все, що рухається.', opcoes: ['Танцювати з ним, а Chizo попросити бути напоготові', 'Повільно навчити його кроку в кутку майданчика', 'Попросити його танцювати лише тоді, коли поруч нікого'], correta: 1 },
        { situacao: 'Fygmo ставить на Arraial ятку й бере по жолудю з кожного, не кажучи за що.', opcoes: ['Спитати, що він продає, і лише тоді платити', 'Дати йому два жолуді, щоб він тішився', 'Заплатити жолудь і чекати, що з того вийде'], correta: 0 },
        { situacao: 'Уже пізно. Fygmo і Fygmo II засинають біля багаття, притулившись один до одного, а Arraial іще в розпалі.', opcoes: ['Хай сплять біля жару, коли поруч нікого', 'Укрити їх ковдрою й віднести подалі від вогню', 'Розбудити їх, щоб побачити, хто довше протримається'], correta: 1 }
      ],
      arraialVitoria: 'Багаття горить без пригод, і Arraial оживає. Fygmo і Fygmo II танцюють у своєму кутку, Chizo пильнує жар, і ніхто не обпікається.',
      arraialDerrota: 'Цього разу багаття лишилося на Fygmo і Fygmo II, і кошик із жолудями трохи пахне паленим. Arraial триває. Нічого не втрачено.'
    },
    ru: {
      faixa: 'В Усадьбе Народные праздники святых!',
      titulo: 'Народные праздники святых в Усадьбе',
      subtitulo: 'Святой Антоний, святой Иоанн и святой Пётр: три главных дня, и награды удваиваются.',
      diaGrandeAviso: 'Сегодня главный день! Награды удваиваются.',
      diaGrandeAvisos: {
        13: 'Сегодня день святого Антония! Награды удваиваются.',
        24: 'Сегодня день святого Иоанна! Награды удваиваются.',
        29: 'Сегодня день святого Петра! Награды удваиваются.'
      },
      tarefaFeitaHoje: 'сегодня уже сделано',
      modoTesteAviso: '(Тестовый режим: ничего не сохранено.)',
      btnManjerico: 'Манжерику',
      btnSardinhada: 'Сардиньяда',
      btnArraial: 'Арраял',
      btnVoltar: 'Назад',

      manjericoTitulo: 'Манжерику',
      manjericoSubtitulo: 'Fygmo и Fygmo II хотят помочь с четверостишием',
      manjericoJaFeitaHoje: 'Сегодня манжерику уже ухожен. Завтра будет новый горшок.',
      manjericoCenas: [
        { situacao: 'Fygmo читает вслух четверостишие к манжерику и заменяет последнюю рифму на «жёлудь». Соседи аплодируют, ничего не поняв.', opcoes: ['Тоже аплодировать: жёлудь годится в рифму на всякий случай', 'Попросить его прочитать четверостишие так, как оно написано', 'Спрятать бумажку и сочинить другое четверостишие'], correta: 1 },
        { situacao: 'Fygmo II нюхает манжерику с таким усердием, что горшок наполовину пустеет. Он клянётся, что только хотел проверить запах.', opcoes: ['Пусть нюхает сколько хочет: растение выдержит', 'Отдать горшок ему на хранение: ему можно доверять', 'Поставить горшок на подоконник, подальше от его пятачка'], correta: 2 },
        { situacao: 'Один из соседей приходит попросить манжерику, чтобы кому-то подарить. Fygmo уже принёс дюжину, все без четверостиший и все надкушенные.', opcoes: ['Выбрать один манжерику и приложить к нему четверостишие', 'Отдать всю дюжину и попросить соседа больше не приходить', 'Отдать ему надкушенные, а лучшие оставить себе'], correta: 0 },
        { situacao: 'Fygmo обещает написать четверостишие к манжерику. Через час у него одна строчка: «Ах, манжерику, ах, жёлудь».', opcoes: ['Похвалить рифму и повесить бумажку на горшок', 'Помочь ему закончить четверостишие, строчку за строчкой', 'Сказать ему, что четверостишия пишут другие'], correta: 1 },
        { situacao: 'Fygmo II считает, что манжерику нужна компания, и уже принёс ему луковицу и шляпу.', opcoes: ['Надеть на него шляпу: манжерику так забавнее', 'Посадить рядом луковицу, для компании', 'Поблагодарить и оставить манжерику в покое'], correta: 2 }
      ],
      manjericoVitoria: 'Манжерику остаётся в горшке, с правильным четверостишием и со всем своим ароматом. Fygmo и Fygmo II вздыхают и обещают обращаться с ним очень уважительно.',
      manjericoDerrota: 'На этот раз манжерику достаётся четверостишие Fygmo, целиком про жёлуди. Никто не в обиде: завтра будет новый горшок. Ничего не потеряно.',

      sardinhadaTitulo: 'Сардиньяда',
      sardinhadaJaFeitaHoje: 'Сегодня сардины уже пожарены. Завтрашние будут только завтра.',
      sardinhadaFalta: 'Для сардиньяды ещё не хватает капель. Собери ещё и возвращайся.',
      sardinhadaSucesso: 'Запах жареных сардин поднимается над Усадьбой и собирает всех за столом. Fygmo и Fygmo II клянутся, что пришли только пересчитать косточки.',

      arraialTitulo: 'Арраял и костёр',
      arraialSubtitulo: 'Fygmo и Fygmo II хотят место у костра',
      arraialJaFeitaHoje: 'Сегодня арраял уже под присмотром. Завтра будет новая ночь.',
      arraialCenas: [
        { situacao: 'Fygmo хочет перепрыгнуть костёр с разбега, от самого края площадки. Дрова ещё едва занялись.', opcoes: ['Попросить его подождать, пока останутся угли пониже', 'Подтолкнуть его и громко досчитать до трёх', 'Сказать ему, что костёр из вежливости прыгает первым'], correta: 0 },
        { situacao: 'Fygmo II вызывается разжечь костёр посильнее. Он приходит с охапкой веток и коробком спичек, очень серьёзный.', opcoes: ['Пусть разжигает: он никогда не проказничает', 'Дать ему спички и смотреть издалека', 'Убрать спички и поручить ему складывать ветки'], correta: 2 },
        { situacao: 'Начинается музыка, и Fygmo II танцует с таким усердием, что наступает на всё, что движется.', opcoes: ['Танцевать с ним, а Chizo пусть будет на подхвате', 'Научить его шагу, не спеша, в уголке площадки', 'Попросить его танцевать, только когда рядом никого нет'], correta: 1 },
        { situacao: 'Fygmo ставит на арраяле прилавок и берёт по жёлудю с каждого, не говоря за что.', opcoes: ['Спросить, что он продаёт, и только потом платить', 'Дать ему два жёлудя, чтобы он порадовался', 'Заплатить жёлудь и подождать, что из этого выйдет'], correta: 0 },
        { situacao: 'Уже поздно. Fygmo и Fygmo II засыпают у костра, прижавшись друг к другу, а арраял ещё в самом разгаре.', opcoes: ['Оставить их спать у углей, когда рядом никого нет', 'Укрыть их пледом и унести подальше от огня', 'Разбудить их, чтобы проверить, кто дольше продержится без сна'], correta: 1 }
      ],
      arraialVitoria: 'Костёр горит без происшествий, и арраял оживает. Fygmo и Fygmo II танцуют в своём уголке, Chizo следит за углями, и никто не обжигается.',
      arraialDerrota: 'На этот раз костёр достался обоим Fygmo, и корзина с желудями слегка пахнет палёным. Арраял продолжается. Ничего не потеряно.'
    },
    hi: {
      faixa: 'फ़ार्म पर संतों के लोक-त्योहार हैं!',
      titulo: 'फ़ार्म पर संतों के लोक-त्योहार',
      subtitulo: 'सांतु अंतोनियु, साउँ ज़ुआउँ और साउँ पेद्रु: तीन मुख्य दिन, दोगुने इनामों के साथ।',
      diaGrandeAviso: 'आज मुख्य दिन है! इनाम दोगुने गिने जाते हैं।',
      diaGrandeAvisos: { 13: 'आज सांतु अंतोनियु का दिन है! इनाम दोगुने गिने जाते हैं।', 24: 'आज साउँ ज़ुआउँ का दिन है! इनाम दोगुने गिने जाते हैं।', 29: 'आज साउँ पेद्रु का दिन है! इनाम दोगुने गिने जाते हैं।' },
      tarefaFeitaHoje: 'आज हो चुका',
      modoTesteAviso: '(टेस्ट मोड: कुछ भी सहेजा नहीं गया।)',
      btnManjerico: 'मंज़ेरिकु',
      btnSardinhada: 'सार्दिन्यादा',
      btnArraial: 'अराइयाल',
      btnVoltar: 'वापस',
      manjericoTitulo: 'मंज़ेरिकु',
      manjericoSubtitulo: 'Fygmo और Fygmo II कविता में मदद करना चाहते हैं',
      manjericoJaFeitaHoje: 'आज मंज़ेरिकु की देखभाल हो चुकी है। कल एक और गमला है।',
      manjericoCenas: [
        { situacao: 'Fygmo मंज़ेरिकु की कविता ज़ोर से पढ़ता है और आख़िरी तुक की जगह «बलूत» कह देता है। पड़ोसी बिना समझे ताली बजाते हैं।', opcoes: ['ख़ुद भी ताली बजाना, बलूत भी मौक़े की तुक है', 'उससे कहना कि कविता वैसे ही पढ़े जैसी लिखी है', 'काग़ज़ छिपा देना और दूसरी कविता गढ़ लेना'], correta: 1 },
        { situacao: 'Fygmo II मंज़ेरिकु को इतने जोश से सूँघता है कि गमला आधा ख़ाली हो जाता है। क़सम खाता है कि वह बस ख़ुशबू जाँचना चाहता था।', opcoes: ['उसे जी भरकर सूँघने देना, पौधा झेल लेगा', 'गमला उसी को सँभालने देना, वह भरोसेमंद है', 'गमले को खिड़की की चौखट पर रखना, उसके थूथन से दूर'], correta: 2 },
        { situacao: 'एक पड़ोसी भेंट देने के लिए एक मंज़ेरिकु माँगने आता है। Fygmo पहले ही एक दर्जन लेकर आ गया है, सब बिना कविता के और सब आधे कुतरे हुए।', opcoes: ['एक ही मंज़ेरिकु चुनना और उस पर एक कविता लगाना', 'पूरा दर्जन दे देना और पड़ोसी से कहना कि दोबारा न आए', 'उसे कुतरे हुए देना और अच्छे वाले अपने लिए रख लेना'], correta: 0 },
        { situacao: 'Fygmo मंज़ेरिकु की कविता लिखने का वादा करता है। एक घंटे बाद उसके पास एक पंक्ति है: «ओ मंज़ेरिकु, ओ बलूत»।', opcoes: ['तुक की तारीफ़ करना और काग़ज़ गमले पर टाँगना', 'पंक्ति-दर-पंक्ति कविता पूरी करने में उसकी मदद करना', 'उससे कहना कि कविताएँ दूसरों के लिए हैं'], correta: 1 },
        { situacao: 'Fygmo II को लगता है कि मंज़ेरिकु को साथ चाहिए, और वह उसके लिए एक प्याज़ और एक टोपी ले आया है।', opcoes: ['उसे टोपी पहनाना, मंज़ेरिकु मज़ेदार लगेगा', 'साथ देने के लिए बग़ल में प्याज़ लगा देना', 'धन्यवाद देना और मंज़ेरिकु को चैन से रहने देना'], correta: 2 }
      ],
      manjericoVitoria: 'मंज़ेरिकु गमले में रहता है, सही कविता और पूरी ख़ुशबू के साथ। Fygmo और Fygmo II आह भरते हैं और उसके साथ बड़े आदर से पेश आने का वादा करते हैं।',
      manjericoDerrota: 'इस बार मंज़ेरिकु पर Fygmo की कविता रह गई, पूरी बलूतों के बारे में। किसी ने बुरा नहीं माना: कल एक और गमला है। कुछ नहीं खोया।',
      sardinhadaTitulo: 'सार्दिन्यादा',
      sardinhadaJaFeitaHoje: 'आज सार्डीन भूनी जा चुकी हैं। कल की सार्डीन कल।',
      sardinhadaFalta: 'सार्दिन्यादा के लिए अभी बूँदें कम हैं। और जमा कीजिए और फिर आइए।',
      sardinhadaSucesso: 'भुनी सार्डीन की ख़ुशबू पूरे फ़ार्म में फैलती है और सबको मेज़ पर जुटा लेती है। Fygmo और Fygmo II क़सम खाते हैं कि वे बस काँटे गिनने आए थे।',
      arraialTitulo: 'अराइयाल और अलाव',
      arraialSubtitulo: 'Fygmo और Fygmo II अलाव के पास जगह चाहते हैं',
      arraialJaFeitaHoje: 'आज अराइयाल की देखभाल हो चुकी है। कल एक और रात है।',
      arraialCenas: [
        { situacao: 'Fygmo मैदान के दूसरे सिरे से दौड़कर अलाव के ऊपर से कूदना चाहता है। लकड़ी ने अभी ठीक से आग भी नहीं पकड़ी।', opcoes: ['उससे कहना कि अंगारे थोड़े धीमे होने तक रुके', 'उसे धक्का देना और ज़ोर से तीन तक गिनना', 'उससे कहना कि शिष्टाचार में पहले अलाव कूदेगा'], correta: 0 },
        { situacao: 'Fygmo II आग भड़काने की पेशकश करता है। वह टहनियों का एक गट्ठर और माचिस की डिब्बी लेकर आता है, बड़ी गंभीरता से।', opcoes: ['उसे आग भड़काने देना, उसने कभी कोई गड़बड़ नहीं की', 'उसे माचिस देना और बहुत दूर से देखते रहना', 'माचिस रख लेना और उसे टहनियाँ जमाने देना'], correta: 2 },
        { situacao: 'संगीत शुरू होता है और Fygmo II इतने जोश से नाचता है कि जो भी हिलता है उसे कुचल देता है।', opcoes: ['उसके साथ नाचना और Chizo से कहना कि तैयार रहे', 'मैदान के कोने में धीरे-धीरे उसे क़दम सिखाना', 'उससे कहना कि तभी नाचे जब आसपास कोई न हो'], correta: 1 },
        { situacao: 'Fygmo अराइयाल में एक स्टॉल लगाता है और हर व्यक्ति से एक बलूत लेता है, बिना बताए कि किस बात का।', opcoes: ['उससे पूछना कि वह क्या बेच रहा है और तभी दाम देना', 'उसे दो बलूत देना, ताकि वह ख़ुश रहे', 'बलूत देना और इंतज़ार करना कि क्या निकलता है'], correta: 0 },
        { situacao: 'रात हो चली है। Fygmo और Fygmo II अलाव के पास एक-दूसरे से टिककर सो जाते हैं, जबकि अराइयाल अभी आधा ही हुआ है।', opcoes: ['उन्हें अंगारों के पास सोने देना, बिना किसी के पास रहे', 'उन पर कंबल डालना और उन्हें आग से दूर ले जाना', 'यह देखने के लिए जगाना कि कौन ज़्यादा देर जाग सकता है'], correta: 1 }
      ],
      arraialVitoria: 'अलाव बिना किसी डर के जलता है और अराइयाल में रौनक़ आ जाती है। Fygmo और Fygmo II अपने कोने में नाचते हैं, Chizo अंगारों पर नज़र रखता है और कोई झुलसता नहीं।',
      arraialDerrota: 'इस बार अलाव दोनों Fygmo के भरोसे रह गया और बलूतों की टोकरी से थोड़ी झुलसने की गंध आती है। अराइयाल जारी है। कुछ नहीं खोया।'
    },
    ind: {
      faixa: 'Ada Santos Populares di Quinta!',
      titulo: 'Santos Populares di Quinta',
      subtitulo: 'Santo Antonius, Santo Yohanes, dan Santo Petrus: tiga hari besar, dengan hadiah dua kali lipat.',
      diaGrandeAviso: 'Hari ini hari besar! Hadiahnya dihitung dua kali lipat.',
      // Um aviso «Hoje é...» por dia grande (a chave é o número do dia; ver festaAvisoDiaGrande).
      diaGrandeAvisos: { 13: 'Hari ini hari Santo Antonius! Hadiahnya dihitung dua kali lipat.', 24: 'Hari ini hari Santo Yohanes! Hadiahnya dihitung dua kali lipat.', 29: 'Hari ini hari Santo Petrus! Hadiahnya dihitung dua kali lipat.' },
      tarefaFeitaHoje: 'sudah dilakukan hari ini',
      modoTesteAviso: '(Mode uji: tidak ada yang tersimpan.)',
      btnManjerico: 'Manjerico',
      btnSardinhada: 'Sardinhada',
      btnArraial: 'Arraial',
      btnVoltar: 'Kembali',

      manjericoTitulo: 'Manjerico',
      manjericoSubtitulo: 'Fygmo dan Fygmo II mau membantu membuat pantunnya',
      manjericoJaFeitaHoje: 'Hari ini kamu sudah merawat manjerico. Besok ada pot lain.',
      manjericoCenas: [
        { situacao: 'Fygmo membacakan pantun manjerico keras-keras dan mengganti rima terakhirnya dengan "biji ek". Para tetangga bertepuk tangan tanpa sadar.', opcoes: ['Ikut bertepuk tangan, toh biji ek rima dadakan', 'Memintanya membaca pantun itu seperti yang tertulis', 'Menyembunyikan kertasnya dan mengarang pantun lain'], correta: 1 },
        { situacao: 'Fygmo II mengendus manjerico begitu bersemangat sampai potnya setengah kosong. Dia bersumpah cuma mau memastikan baunya.', opcoes: ['Membiarkannya mengendus sepuasnya, tanamannya kuat', 'Menitipkan pot itu kepadanya, dia bisa dipercaya', 'Menaruh potnya di ambang jendela, jauh dari moncongnya'], correta: 2 },
        { situacao: 'Seorang tetangga datang meminta manjerico untuk dihadiahkan. Fygmo sudah datang membawa selusin, semuanya tanpa pantun dan semuanya setengah tergigit.', opcoes: ['Memilih satu manjerico saja dan memberinya pantun', 'Memberikan selusin semuanya dan meminta tetangga itu tidak kembali', 'Memberinya yang tergigit dan menyimpan yang terbaik untuk kita'], correta: 0 },
        { situacao: 'Fygmo berjanji menulis pantun manjerico. Sejam kemudian, dia baru punya satu baris: "Oh manjerico, oh biji ek".', opcoes: ['Memuji rimanya dan menggantungkan kertasnya di pot', 'Membantunya menyelesaikan pantun, baris demi baris', 'Bilang kepadanya bahwa pantun itu urusan orang lain'], correta: 1 },
        { situacao: 'Fygmo II merasa manjerico itu butuh teman dan sudah membawakannya sebutir bawang dan sebuah topi.', opcoes: ['Memakaikan topinya, manjerico jadi lucu', 'Menanam bawangnya di sebelahnya, untuk menemani', 'Berterima kasih dan membiarkan manjerico itu tenang'], correta: 2 }
      ],
      manjericoVitoria: 'Manjerico tetap di potnya, dengan pantun yang benar dan harumnya utuh. Fygmo dan Fygmo II mendesah dan berjanji memperlakukannya dengan penuh hormat.',
      manjericoDerrota: 'Kali ini manjerico mendapat pantun Fygmo, semuanya tentang biji ek. Tidak ada yang marah: besok ada pot lain. Tidak ada yang hilang.',

      sardinhadaTitulo: 'Sardinhada',
      sardinhadaJaFeitaHoje: 'Hari ini kamu sudah memanggang sarden. Yang untuk besok, besok saja.',
      sardinhadaFalta: 'Tetes untuk Sardinhada masih kurang. Kumpulkan lagi lalu kembali ke sini.',
      sardinhadaSucesso: 'Aroma sarden panggang naik ke seluruh Quinta dan mengumpulkan semua orang di meja. Fygmo dan Fygmo II bersumpah mereka cuma datang untuk menghitung durinya.',

      arraialTitulo: 'Arraial dan Api Unggun',
      arraialSubtitulo: 'Fygmo dan Fygmo II mau tempat di dekat api unggun',
      arraialJaFeitaHoje: 'Hari ini kamu sudah mengurus Arraial. Besok ada malam lain.',
      arraialCenas: [
        { situacao: 'Fygmo mau melompati api unggun sambil berlari, dari ujung lapangan. Kayunya baru saja menyala.', opcoes: ['Memintanya menunggu sampai baranya lebih rendah', 'Memberinya ancang-ancang dan menghitung sampai tiga, keras-keras', 'Bilang kepadanya bahwa api unggun melompat duluan, demi sopan santun'], correta: 0 },
        { situacao: 'Fygmo II menawarkan diri untuk mengobarkan api unggun. Dia datang membawa seikat ranting dan kotak korek api, serius sekali.', opcoes: ['Membiarkannya mengobarkan api, dia tidak pernah berbuat ulah', 'Memberinya korek api dan menonton, dari jauh sekali', 'Menyimpan korek apinya dan membiarkannya menumpuk ranting'], correta: 2 },
        { situacao: 'Musik dimulai dan Fygmo II berdansa begitu bersemangat sampai menginjak semua yang bergerak.', opcoes: ['Berdansa dengannya dan meminta Chizo bersiap sebagai cadangan', 'Mengajarinya langkahnya, pelan-pelan, di sudut lapangan', 'Memintanya berdansa hanya kalau tidak ada orang di dekatnya'], correta: 1 },
        { situacao: 'Fygmo membuka lapak di Arraial dan memungut satu biji ek per orang, tanpa bilang untuk apa.', opcoes: ['Menanyakan apa yang dia jual, baru membayar', 'Memberinya dua biji ek, supaya dia senang', 'Membayar biji eknya dan menunggu apa yang keluar'], correta: 0 },
        { situacao: 'Sudah larut. Fygmo dan Fygmo II tertidur di samping api unggun, saling bersandar, padahal Arraial masih setengah jalan.', opcoes: ['Membiarkan mereka tidur di dekat bara, tanpa ada yang menjaga', 'Menyelimuti mereka dan membawa mereka jauh dari api', 'Membangunkan mereka untuk melihat siapa yang paling lama bisa terjaga'], correta: 1 }
      ],
      arraialVitoria: 'Api unggun menyala tanpa insiden dan Arraial makin meriah. Fygmo dan Fygmo II berdansa di sudut mereka, Chizo mengawasi bara, dan tidak ada yang terkena api.',
      arraialDerrota: 'Kali ini api unggun diserahkan kepada para Fygmo dan keranjang biji ek sedikit berbau hangus. Arraial berlanjut. Tidak ada yang hilang.'
    },
    ar: {
      faixa: 'إنها أعياد القديسين الشعبية في المزرعة!',
      titulo: 'أعياد القديسين الشعبية في المزرعة',
      subtitulo: 'سانتو أنطونيو وساو جواو وساو بيدرو: ثلاثة أيام كبيرة، والجوائز فيها مضاعفة.',
      diaGrandeAviso: 'اليوم يوم كبير! الجوائز مضاعفة.',
      diaGrandeAvisos: { '13': 'اليوم عيد سانتو أنطونيو! الجوائز مضاعفة.', '24': 'اليوم عيد ساو جواو! الجوائز مضاعفة.', '29': 'اليوم عيد ساو بيدرو! الجوائز مضاعفة.' },
      tarefaFeitaHoje: 'تمت اليوم',
      modoTesteAviso: '(وضع التجربة: لم يحفظ شيء.)',
      btnManjerico: 'المانجيريكو',
      btnSardinhada: 'الساردينيادا',
      btnArraial: 'الأرايال',
      btnVoltar: 'رجوع',
      manjericoTitulo: 'المانجيريكو',
      manjericoSubtitulo: 'Fygmo وFygmo II يريدان المساعدة في الرباعية',
      manjericoJaFeitaHoje: 'اعتنيت بالمانجيريكو اليوم. غدا أصيص آخر.',
      manjericoCenas: [
        { situacao: 'يقرأ Fygmo رباعية المانجيريكو بصوت عال ويبدل القافية الأخيرة بكلمة "بلوطة". يصفق الجيران دون أن يفهموا.', opcoes: ['التصفيق أيضا، فالبلوطة قافية مناسبة للموقف', 'الطلب منه قراءة الرباعية كما هي مكتوبة', 'إخفاء الورقة الصغيرة وتأليف رباعية أخرى'], correta: 1 },
        { situacao: 'يشم Fygmo II المانجيريكو بحماس شديد حتى صار الأصيص نصف فارغ. يقسم أنه أراد التأكد من الرائحة فقط.', opcoes: ['تركه يشم كما يشاء، فالنبتة تتحمل', 'إعطاؤه الأصيص ليحرسه، فهو أهل للثقة', 'وضع الأصيص على حافة النافذة، بعيدا عن خطمه'], correta: 2 },
        { situacao: 'جار يأتي طالبا مانجيريكو ليهديه. وقد وصل Fygmo بدزينة منها، كلها بلا رباعية وكلها نصف مقضومة.', opcoes: ['اختيار مانجيريكو واحد ووضع رباعية عليه', 'إعطاء الدزينة كلها والطلب من الجار ألا يعود', 'إعطاؤه المقضومة والاحتفاظ بالأفضل لنا'], correta: 0 },
        { situacao: 'يعد Fygmo بكتابة رباعية المانجيريكو. بعد ساعة لديه سطر واحد: "يا مانجيريكو، يا بلوطة".', opcoes: ['مدح القافية وتعليق الورقة على الأصيص', 'مساعدته على إكمال الرباعية، بيتا بيتا', 'القول له إن الرباعيات للآخرين'], correta: 1 },
        { situacao: 'يرى Fygmo II أن المانجيريكو يحتاج إلى رفقة، وقد أحضر له بصلة وقبعة.', opcoes: ['وضع القبعة عليه، فالمانجيريكو يبدو ظريفا', 'غرس البصلة بجانبه، ليؤنسه', 'الشكر وترك المانجيريكو في هدوء'], correta: 2 }
      ],
      manjericoVitoria: 'يبقى المانجيريكو في أصيصه، مع الرباعية الصحيحة ورائحته كاملة. يتنهد Fygmo وFygmo II ويعدان بمعاملته باحترام كبير.',
      manjericoDerrota: 'هذه المرة بقيت على المانجيريكو رباعية Fygmo، كلها عن البلوط. لم يغضب أحد: غدا أصيص آخر. لم يضع شيء.',
      sardinhadaTitulo: 'الساردينيادا',
      sardinhadaJaFeitaHoje: 'شويت السردين اليوم. سردين الغد يبقى للغد.',
      sardinhadaFalta: 'ما زالت تنقص القطرات للساردينيادا. يلزم جمع المزيد ثم العودة.',
      sardinhadaSucesso: 'رائحة السردين المشوي تصعد في المزرعة وتجمع الجميع حول المائدة. يقسم Fygmo وFygmo II أنهما جاءا فقط ليعدا الحسك.',
      arraialTitulo: 'الأرايال ونار الاحتفال',
      arraialSubtitulo: 'Fygmo وFygmo II يريدان مكانا بجانب النار',
      arraialJaFeitaHoje: 'اعتنيت بالأرايال اليوم. غدا ليلة أخرى.',
      arraialCenas: [
        { situacao: 'يريد Fygmo القفز فوق النار راكضا من طرف الساحة. والحطب بالكاد اشتعل.', opcoes: ['الطلب منه انتظار جمر أخفض', 'دفعه للانطلاق والعد حتى ثلاثة بصوت عال', 'القول له إن النار تقفز أولا، من باب اللياقة'], correta: 0 },
        { situacao: 'يتطوع Fygmo II لإذكاء النار. يصل بحزمة من الأغصان وعلبة الكبريت، وهو جاد جدا.', opcoes: ['تركه يذكي النار، فهو لم يرتكب حماقة قط', 'إعطاؤه الكبريت والمشاهدة من بعيد جدا', 'الاحتفاظ بالكبريت وتركه يكوم الأغصان'], correta: 2 },
        { situacao: 'تبدأ الموسيقى ويرقص Fygmo II بحماس شديد حتى يدوس كل ما يتحرك.', opcoes: ['الرقص معه والطلب من Chizo أن يبقى احتياطا', 'تعليمه الخطوة ببطء في زاوية الساحة', 'الطلب منه ألا يرقص إلا حين لا يكون أحد قريبا'], correta: 1 },
        { situacao: 'ينصب Fygmo كشكا في الأرايال ويطلب بلوطة من كل شخص، دون أن يقول مقابل ماذا.', opcoes: ['سؤاله عما يبيع وعندها فقط الدفع', 'إعطاؤه بلوطتين ليفرح', 'دفع البلوطة والانتظار لرؤية ما يخرج'], correta: 0 },
        { situacao: 'تأخر الوقت. ينام Fygmo وFygmo II بجانب النار، مستندين أحدهما إلى الآخر، والأرايال ما زال في منتصفه.', opcoes: ['تركهما ينامان بجانب الجمر، دون أحد قريب', 'وضع بطانية عليهما وأخذهما بعيدا عن النار', 'إيقاظهما لمعرفة من يصمد مستيقظا أطول'], correta: 1 }
      ],
      arraialVitoria: 'تشتعل النار دون مفاجآت والأرايال يزداد حيوية. يرقص Fygmo وFygmo II في زاويتهما، ويحرس Chizo الجمر، ولا يخرج أحد ملسوعا.',
      arraialDerrota: 'هذه المرة بقيت النار في عهدة Fygmos، وسلة البلوط فيها رائحة احتراق خفيفة. الأرايال مستمر. لم يضع شيء.'
    }
  },
  santiago: {
    pt: {
      faixa: "Há Feira de Sant'Iago na Quinta! De 23 de julho a 2 de agosto.",
      titulo: "A Feira de Sant'Iago",
      subtitulo: "Bancas, artesanato e música no Parque Sant'Iago. O Fygmo II já foi à frente ver as bancas da comida.",
      diaGrandeAviso: 'Hoje é 25 de julho, dia de São Tiago! Os prémios contam a dobrar.',
      tarefaFeitaHoje: 'já feita hoje',
      modoTesteAviso: '(Modo de teste: nada ficou gravado.)',
      btnBanca: 'Atender a banca',
      btnArtesanato: 'Comprar artesanato',
      btnNoite: 'Ir ao concerto',
      btnVoltar: 'Voltar',

      bancaTitulo: 'A banca de queijo e mel',
      bancaSubtitulo: 'O Fygmo II quer ajudar a atender os clientes',
      bancaJaFeitaHoje: 'Hoje já atendeste a banca. Amanhã há mais clientes!',
      bancaCenas: [
        { situacao: 'Um cliente quer levar três queijos e pede um desconto.', opcoes: ['Recusar sem dizer palavra e virar-lhe as costas.', 'Fazer um pequeno desconto, com um sorriso.', 'Subir o preço e chamar-lhe «preço de feira».'], correta: 1 },
        { situacao: 'É meio da tarde e o calor aperta. O queijo na banca começa a suar.', opcoes: ['Pô-lo à sombra, tapado com um pano húmido.', 'Deixá-lo ao sol para curar mais depressa.', 'Pôr-lhe um chapéu de palha, para ficar fresco.'], correta: 0 },
        { situacao: 'O Fygmo II aproxima-se da banca com ar inocente, a olhar para o mel.', opcoes: ['Deixá-lo provar «só um bocadinho»… outra vez.', 'Esconder os frascos de mel atrás do Chizo.', 'Pedir-lhe que pague primeiro, como todos.'], correta: 2 }
      ],
      bancaVitoria: 'Boa! A banca não parou e os clientes saíram satisfeitos.',
      bancaDerrota: 'Desta vez a banca correu mal, mas amanhã há mais clientes.',

      artesanatoTitulo: 'A banca do artesão',
      artesanatoJaFeitaHoje: 'Hoje já compraste a tua lembrança. Amanhã há mais artesanato.',
      artesanatoFalta: 'Precisas de 30 Gotas para comprar uma peça de artesanato.',
      artesanatoSucesso: 'Compraste uma peça feita à mão. O artesão ficou contente e a tua fama na feira subiu!',

      noiteTitulo: 'A noite da feira',
      noiteSubtitulo: 'O Fygmo II quer aproveitar a noite toda',
      noiteJaFeitaHoje: 'Hoje já viveste a noite da feira. Amanhã há mais música!',
      noiteCenas: [
        { situacao: 'Há uma fila enorme para o carrossel e o Fygmo II tenta passar à frente.', opcoes: ['Inventar uma fila nova, só para o Fygmo II.', 'Fingir que é o dono do carrossel, com ar sério.', 'Ficar na fila e esperar pela vez, como todos.'], correta: 2 },
        { situacao: 'Começa o concerto e a música é tão alta que o Chizo se assusta.', opcoes: ['Pôr-lhe um chapéu para ele não ouvir a música.', 'Afastar-se da coluna e fazer-lhe festas.', 'Subir ao palco com ele, para ver de perto.'], correta: 1 },
        { situacao: 'O Fygmo II quer repetir pela quarta vez na banca da comida.', opcoes: ['Dizer-lhe que três chegam e ir descansar.', 'Pagar-lhe a quarta, que hoje é dia de feira.', 'Esconder-lhe a carteira dentro de um cesto.'], correta: 0 }
      ],
      noiteVitoria: 'Que noite! Houve música, luzes e ninguém se perdeu.',
      noiteDerrota: 'A noite não correu como esperavas, mas amanhã há mais música.'
    },
    en: {
      faixa: "There is a Sant'Iago Fair on the Quinta! From 23 July to 2 August.",
      titulo: "The Sant'Iago Fair",
      subtitulo: "Stalls, crafts and music in Parque Sant'Iago. Fygmo II has already gone ahead to check out the food stalls.",
      diaGrandeAviso: "Today is 25 July, Saint James's Day! Prizes count double.",
      tarefaFeitaHoje: 'already done today',
      modoTesteAviso: '(Test mode: nothing was saved.)',
      btnBanca: 'Serve the Stall',
      btnArtesanato: 'Buy Crafts',
      btnNoite: 'Go to the Concert',
      btnVoltar: 'Back',

      bancaTitulo: 'The Cheese and Honey Stall',
      bancaSubtitulo: 'Fygmo II wants to help serve the customers',
      bancaJaFeitaHoje: 'You have already served the stall today. Tomorrow there will be more customers!',
      bancaCenas: [
        { situacao: 'A customer wants to take three cheeses and asks for a discount.', opcoes: ['Refuse without a word and turn away.', 'Give a small discount, with a smile.', 'Raise the price and call it a "fair price".'], correta: 1 },
        { situacao: 'It is mid-afternoon and the heat is bearing down. The cheese on the stall is starting to sweat.', opcoes: ['Put it in the shade, covered with a damp cloth.', 'Leave it out in the sun so that it cures faster.', 'Put a little straw hat on it, to keep it cool.'], correta: 0 },
        { situacao: 'Fygmo II walks up to the stall looking innocent, eyeing the honey.', opcoes: ['Let him taste "just a little bit"... again.', 'Hide the jars of honey behind Chizo.', 'Ask him to pay first, like everyone else.'], correta: 2 }
      ],
      bancaVitoria: 'Well done! The stall never stopped and the customers left happy.',
      bancaDerrota: 'This time the stall went badly, but there will be more customers tomorrow.',

      artesanatoTitulo: "The Craftsman's Stall",
      artesanatoJaFeitaHoje: 'You have already bought your souvenir today. Tomorrow there will be more crafts.',
      artesanatoFalta: 'You need 30 Drops to buy a piece of handicraft.',
      artesanatoSucesso: 'You bought a handmade piece. The craftsman was pleased and your fame at the fair went up!',

      noiteTitulo: 'The Fair at Night',
      noiteSubtitulo: 'Fygmo II wants to enjoy the whole night',
      noiteJaFeitaHoje: 'You have already enjoyed the fair night today. Tomorrow there will be more music!',
      noiteCenas: [
        { situacao: 'There is a huge queue for the carousel and Fygmo II tries to cut in.', opcoes: ['Make a new queue, just for Fygmo II.', 'Pretend to be the owner of the carousel.', 'Stay in the queue and wait your turn.'], correta: 2 },
        { situacao: 'The concert starts and the music is so loud that Chizo gets scared.', opcoes: ['Put a hat on him so he cannot hear the music.', 'Move away from the speaker and pet him.', 'Go up on stage with him, to see it up close.'], correta: 1 },
        { situacao: 'Fygmo II wants a fourth helping at the food stall.', opcoes: ['Tell him three is enough and go rest.', 'Pay for the fourth, since it is fair day.', 'Hide his wallet inside a picnic basket.'], correta: 0 }
      ],
      noiteVitoria: 'What a night! There was music, lights and nobody got lost.',
      noiteDerrota: 'The night did not go as you hoped, but there will be more music tomorrow.'
    },
    es: {
      faixa: "¡Hay Feria de Sant'Iago en la Quinta! Del 23 de julio al 2 de agosto.",
      titulo: "La Feria de Sant'Iago",
      subtitulo: "Puestos, artesanía y música en el Parque Sant'Iago. El Fygmo II ya se ha adelantado a ver los puestos de comida.",
      diaGrandeAviso: '¡Hoy es 25 de julio, día de Santiago! Los premios cuentan el doble.',
      tarefaFeitaHoje: 'ya hecha hoy',
      modoTesteAviso: '(Modo de prueba: no se ha guardado nada.)',
      btnBanca: 'Atender el Puesto',
      btnArtesanato: 'Comprar Artesanía',
      btnNoite: 'Ir al Concierto',
      btnVoltar: 'Volver',

      bancaTitulo: 'El puesto de queso y miel',
      bancaSubtitulo: 'El Fygmo II quiere ayudar a atender a los clientes',
      bancaJaFeitaHoje: 'Hoy ya has atendido el puesto. ¡Mañana habrá más clientes!',
      bancaCenas: [
        { situacao: 'Un cliente quiere llevarse tres quesos y pide un descuento.', opcoes: ['Negarse sin decir palabra y darle la espalda.', 'Hacer un pequeño descuento, con una sonrisa.', 'Subir el precio y llamarlo "precio de feria".'], correta: 1 },
        { situacao: 'Es media tarde y aprieta el calor. El queso del puesto empieza a sudar.', opcoes: ['Ponerlo a la sombra, tapado con un paño húmedo.', 'Dejarlo al sol para que cure más deprisa.', 'Ponerle un sombrero de paja, para que esté fresco.'], correta: 0 },
        { situacao: 'El Fygmo II se acerca al puesto con aire inocente, mirando la miel.', opcoes: ['Dejarle probar "solo un poquito"... otra vez.', 'Esconder los frascos de miel detrás del Chizo.', 'Pedirle que pague primero, como los demás.'], correta: 2 }
      ],
      bancaVitoria: '¡Bien hecho! El puesto no paró y los clientes se fueron satisfechos.',
      bancaDerrota: 'Esta vez el puesto fue mal, pero mañana habrá más clientes.',

      artesanatoTitulo: 'El puesto del artesano',
      artesanatoJaFeitaHoje: 'Hoy ya has comprado tu recuerdo. Mañana habrá más artesanía.',
      artesanatoFalta: 'Necesitas 30 Gotas para comprar una pieza de artesanía.',
      artesanatoSucesso: 'Has comprado una pieza hecha a mano. ¡El artesano se puso contento y tu fama en la feria subió!',

      noiteTitulo: 'La noche de la feria',
      noiteSubtitulo: 'El Fygmo II quiere aprovechar toda la noche',
      noiteJaFeitaHoje: 'Hoy ya has vivido la noche de la feria. ¡Mañana habrá más música!',
      noiteCenas: [
        { situacao: 'Hay una cola enorme para el carrusel y el Fygmo II intenta colarse.', opcoes: ['Hacer una cola nueva, solo para el Fygmo II.', 'Fingir que es el dueño del carrusel.', 'Quedarse en la cola y esperar el turno.'], correta: 2 },
        { situacao: 'Empieza el concierto y la música está tan alta que el Chizo se asusta.', opcoes: ['Ponerle un sombrero para que no oiga la música.', 'Alejarse del altavoz y hacerle caricias.', 'Subir al escenario con él, para verlo de cerca.'], correta: 1 },
        { situacao: 'El Fygmo II quiere repetir por cuarta vez en el puesto de comida.', opcoes: ['Decirle que tres bastan e irse a descansar.', 'Pagarle la cuarta, porque hoy es día de feria.', 'Esconderle la cartera dentro de un cesto grande.'], correta: 0 }
      ],
      noiteVitoria: '¡Qué noche! Hubo música, luces y nadie se perdió.',
      noiteDerrota: 'La noche no salió como esperabas, pero mañana habrá más música.'
    },
    fr: {
      faixa: 'Il y a la Foire de Sant’Iago à la Quinta ! Du 23 juillet au 2 août.',
      titulo: 'La Foire de Sant’Iago',
      subtitulo: 'Stands, artisanat et musique au Parc Sant’Iago. Fygmo II est déjà parti en avant voir les stands de nourriture.',
      diaGrandeAviso: 'Aujourd’hui, c’est le 25 juillet, jour de Saint-Jacques ! Les récompenses comptent double.',
      tarefaFeitaHoje: 'déjà faite aujourd’hui',
      modoTesteAviso: '(Mode test : rien n’a été enregistré.)',
      btnBanca: 'Tenir le stand',
      btnArtesanato: 'Acheter de l’artisanat',
      btnNoite: 'Aller au concert',
      btnVoltar: 'Retour',

      bancaTitulo: 'Le stand de fromage et de miel',
      bancaSubtitulo: 'Fygmo II veut aider à servir les clients',
      bancaJaFeitaHoje: 'Aujourd’hui, tu as déjà tenu le stand. Demain, il y aura d’autres clients !',
      bancaCenas: [
        { situacao: 'Un client veut emporter trois fromages et demande une remise.', opcoes: ['Refuser sans un mot et lui tourner le dos.', 'Faire une petite remise, avec un sourire.', 'Augmenter le prix et appeler ça « le prix de la foire ».'], correta: 1 },
        { situacao: 'C’est le milieu de l’après-midi et la chaleur écrase. Le fromage sur le stand commence à suer.', opcoes: ['Le mettre à l’ombre, couvert d’un linge humide.', 'Le laisser au soleil pour qu’il s’affine plus vite.', 'Lui mettre un chapeau de paille, pour qu’il reste frais.'], correta: 0 },
        { situacao: 'Fygmo II s’approche du stand l’air innocent, les yeux sur le miel.', opcoes: ['Le laisser goûter « juste un petit peu »… encore une fois.', 'Cacher les pots de miel derrière Chizo.', 'Lui demander de payer d’abord, comme tout le monde.'], correta: 2 }
      ],
      bancaVitoria: 'Bravo ! Le stand n’a pas arrêté et les clients sont repartis satisfaits.',
      bancaDerrota: 'Cette fois, le stand s’est mal passé, mais demain il y aura d’autres clients.',

      artesanatoTitulo: 'Le stand de l’artisan',
      artesanatoJaFeitaHoje: 'Aujourd’hui, tu as déjà acheté ton souvenir. Demain, il y a d’autres objets d’artisanat.',
      artesanatoFalta: 'Il te faut 30 Gouttes pour acheter une pièce d’artisanat.',
      artesanatoSucesso: 'Tu as acheté une pièce faite à la main. L’artisan est content et ta réputation à la foire a grimpé !',

      noiteTitulo: 'La soirée de la foire',
      noiteSubtitulo: 'Fygmo II veut profiter de toute la soirée',
      noiteJaFeitaHoje: 'Aujourd’hui, tu as déjà vécu la soirée de la foire. Demain, il y a encore de la musique !',
      noiteCenas: [
        { situacao: 'Il y a une énorme file pour le manège et Fygmo II essaie de passer devant.', opcoes: ['Inventer une nouvelle file, rien que pour Fygmo II.', 'Faire semblant d’être le propriétaire du manège, l’air sérieux.', 'Rester dans la file et attendre son tour, comme tout le monde.'], correta: 2 },
        { situacao: 'Le concert commence et la musique est si forte que Chizo prend peur.', opcoes: ['Lui mettre un chapeau pour qu’il n’entende pas la musique.', 'S’éloigner de l’enceinte et le caresser.', 'Monter sur scène avec lui, pour voir de près.'], correta: 1 },
        { situacao: 'Fygmo II veut se resservir pour la quatrième fois au stand de nourriture.', opcoes: ['Lui dire que trois, ça suffit, et aller se reposer.', 'Lui payer la quatrième, c’est jour de foire.', 'Lui cacher le portefeuille dans un panier.'], correta: 0 }
      ],
      noiteVitoria: 'Quelle soirée ! Il y a eu de la musique, des lumières et personne ne s’est perdu.',
      noiteDerrota: 'La soirée ne s’est pas passée comme tu l’espérais, mais demain il y a encore de la musique.'
    },
    de: {
      faixa: 'Es gibt den Jahrmarkt von Sant’Iago auf der Quinta! Vom 23. Juli bis 2. August.',
      titulo: 'Der Jahrmarkt von Sant’Iago',
      subtitulo: 'Stände, Kunsthandwerk und Musik im Sant’Iago-Park. Fygmo II ist schon vorgelaufen, um die Essensstände anzusehen.',
      diaGrandeAviso: 'Heute ist der 25. Juli, Jakobstag! Die Belohnungen zählen doppelt.',
      tarefaFeitaHoje: 'heute schon erledigt',
      modoTesteAviso: '(Testmodus: Es wurde nichts gespeichert.)',
      btnBanca: 'Den Stand betreuen',
      btnArtesanato: 'Kunsthandwerk kaufen',
      btnNoite: 'Zum Konzert gehen',
      btnVoltar: 'Zurück',

      bancaTitulo: 'Der Käse- und Honigstand',
      bancaSubtitulo: 'Fygmo II will beim Bedienen der Kunden helfen',
      bancaJaFeitaHoje: 'Du hast heute schon den Stand betreut. Morgen kommen andere Kunden!',
      bancaCenas: [
        { situacao: 'Ein Kunde will drei Käse mitnehmen und bittet um einen Rabatt.', opcoes: ['Wortlos ablehnen und ihm den Rücken kehren.', 'Mit einem Lächeln einen kleinen Rabatt geben.', 'Den Preis erhöhen und das «Jahrmarktpreis» nennen.'], correta: 1 },
        { situacao: 'Es ist mitten am Nachmittag, und die Hitze drückt. Der Käse auf dem Stand fängt an zu schwitzen.', opcoes: ['Ihn in den Schatten stellen, mit einem feuchten Tuch bedeckt.', 'Ihn in der Sonne lassen, damit er schneller reift.', 'Ihm einen Strohhut aufsetzen, damit er frisch bleibt.'], correta: 0 },
        { situacao: 'Fygmo II nähert sich dem Stand mit unschuldiger Miene, die Augen auf dem Honig.', opcoes: ['Ihn «nur ein ganz kleines bisschen» probieren lassen… schon wieder.', 'Die Honigtöpfe hinter Chizo verstecken.', 'Ihn bitten, zuerst zu bezahlen, wie alle anderen.'], correta: 2 }
      ],
      bancaVitoria: 'Bravo! Der Stand stand keinen Augenblick still, und die Kunden gingen zufrieden nach Hause.',
      bancaDerrota: 'Diesmal lief es am Stand nicht gut, aber morgen kommen andere Kunden.',

      artesanatoTitulo: 'Der Stand des Kunsthandwerkers',
      artesanatoJaFeitaHoje: 'Du hast heute schon Dein Souvenir gekauft. Morgen gibt es anderes Kunsthandwerk.',
      artesanatoFalta: 'Du brauchst 30 Tropfen, um ein Stück Kunsthandwerk zu kaufen.',
      artesanatoSucesso: 'Du hast ein handgemachtes Stück gekauft. Der Kunsthandwerker ist zufrieden, und Dein Ansehen auf dem Jahrmarkt ist gestiegen!',

      noiteTitulo: 'Der Abend auf dem Jahrmarkt',
      noiteSubtitulo: 'Fygmo II will den ganzen Abend genießen',
      noiteJaFeitaHoje: 'Du hast heute schon den Jahrmarktabend erlebt. Morgen gibt es wieder Musik!',
      noiteCenas: [
        { situacao: 'Vor dem Karussell steht eine riesige Schlange, und Fygmo II versucht, sich vorzudrängeln.', opcoes: ['Eine neue Schlange erfinden, nur für Fygmo II.', 'So tun, als wärst Du der Besitzer des Karussells, mit ernster Miene.', 'In der Schlange bleiben und warten, bis Du dran bist, wie alle anderen.'], correta: 2 },
        { situacao: 'Das Konzert beginnt, und die Musik ist so laut, dass Chizo Angst bekommt.', opcoes: ['Ihm einen Hut aufsetzen, damit er die Musik nicht hört.', 'Sich vom Lautsprecher entfernen und ihn streicheln.', 'Mit ihm auf die Bühne steigen, um es aus der Nähe zu sehen.'], correta: 1 },
        { situacao: 'Fygmo II will sich zum vierten Mal am Essensstand nachnehmen.', opcoes: ['Ihm sagen, dass drei genug sind, und sich ausruhen gehen.', 'Ihm das vierte bezahlen, es ist Jahrmarkt.', 'Ihm den Geldbeutel in einem Korb verstecken.'], correta: 0 }
      ],
      noiteVitoria: 'Was für ein Abend! Es gab Musik, Lichter, und niemand hat sich verlaufen.',
      noiteDerrota: 'Der Abend lief nicht so, wie Du gehofft hattest, aber morgen gibt es wieder Musik.'
    },
    it: {
      faixa: 'C’è la Fiera di Sant’Iago alla Quinta! Dal 23 luglio al 2 agosto.',
      titulo: 'La Fiera di Sant’Iago',
      subtitulo: 'Bancarelle, artigianato e musica al Parco Sant’Iago. Fygmo II è già andato avanti a vedere le bancarelle del cibo.',
      diaGrandeAviso: 'Oggi è il 25 luglio, giorno di Sant’Iago! I premi valgono il doppio.',
      tarefaFeitaHoje: 'già fatta oggi',
      modoTesteAviso: '(Modalità di prova: non è stato salvato nulla.)',
      btnBanca: 'Tenere la bancarella',
      btnArtesanato: 'Comprare artigianato',
      btnNoite: 'Andare al concerto',
      btnVoltar: 'Indietro',

      bancaTitulo: 'La bancarella di formaggio e miele',
      bancaSubtitulo: 'Fygmo II vuole aiutare a servire i clienti',
      bancaJaFeitaHoje: 'Oggi hai già tenuto la bancarella. Domani ci saranno altri clienti!',
      bancaCenas: [
        { situacao: 'Un cliente vuole portarsi via tre formaggi e chiede uno sconto.', opcoes: ['Rifiutare senza una parola e voltargli le spalle.', 'Fare un piccolo sconto, con un sorriso.', 'Alzare il prezzo e chiamarlo «il prezzo della fiera».'], correta: 1 },
        { situacao: 'È metà pomeriggio e il caldo schiaccia. Il formaggio sulla bancarella comincia a sudare.', opcoes: ['Metterlo all’ombra, coperto con un panno umido.', 'Lasciarlo al sole perché stagioni più in fretta.', 'Mettergli un cappello di paglia, perché resti fresco.'], correta: 0 },
        { situacao: 'Fygmo II si avvicina alla bancarella con aria innocente, gli occhi sul miele.', opcoes: ['Lasciarlo assaggiare «solo un pochino»… ancora una volta.', 'Nascondere i vasetti di miele dietro Chizo.', 'Chiedergli di pagare prima, come tutti.'], correta: 2 }
      ],
      bancaVitoria: 'Bravo! La bancarella non si è fermata un attimo e i clienti se ne sono andati contenti.',
      bancaDerrota: 'Stavolta la bancarella è andata male, ma domani ci saranno altri clienti.',

      artesanatoTitulo: 'La bancarella dell’artigiano',
      artesanatoJaFeitaHoje: 'Oggi hai già comprato il tuo ricordo. Domani ci sono altri oggetti di artigianato.',
      artesanatoFalta: 'Ti servono 30 Gocce per comprare un pezzo di artigianato.',
      artesanatoSucesso: 'Hai comprato un pezzo fatto a mano. L’artigiano è contento e la tua reputazione alla fiera è salita!',

      noiteTitulo: 'La serata della fiera',
      noiteSubtitulo: 'Fygmo II vuole godersi tutta la serata',
      noiteJaFeitaHoje: 'Oggi hai già vissuto la serata della fiera. Domani c’è ancora musica!',
      noiteCenas: [
        { situacao: 'C’è una fila enorme per la giostra e Fygmo II cerca di passare davanti.', opcoes: ['Inventare una fila nuova, solo per Fygmo II.', 'Fingere di essere il proprietario della giostra, con aria seria.', 'Restare in fila e aspettare il proprio turno, come tutti.'], correta: 2 },
        { situacao: 'Il concerto comincia e la musica è così forte che Chizo si spaventa.', opcoes: ['Mettergli un cappello perché non senta la musica.', 'Allontanarsi dall’altoparlante e accarezzarlo.', 'Salire sul palco con lui, per vedere da vicino.'], correta: 1 },
        { situacao: 'Fygmo II vuole prendere il bis per la quarta volta alla bancarella del cibo.', opcoes: ['Dirgli che tre bastano, e andare a riposare.', 'Pagargli la quarta, è giorno di fiera.', 'Nascondergli il portafoglio in un cesto.'], correta: 0 }
      ],
      noiteVitoria: 'Che serata! C’è stata musica, luci e nessuno si è perso.',
      noiteDerrota: 'La serata non è andata come speravi, ma domani c’è ancora musica.'
    },
    uk: {
      faixa: 'У Quinta ярмарок Sant’Iago! З 23 липня до 2 серпня.',
      titulo: 'Ярмарок Sant’Iago',
      subtitulo: 'Ятки, ремесла й музика в парку Sant’Iago. Fygmo II уже побіг уперед оглянути ятки з їжею.',
      diaGrandeAviso: 'Сьогодні 25 липня, день святого Якова! Нагороди подвоюються.',
      tarefaFeitaHoje: 'сьогодні вже зроблено',
      modoTesteAviso: '(Тестовий режим: нічого не збережено.)',
      btnBanca: 'Стати за ятку',
      btnArtesanato: 'Купити виріб',
      btnNoite: 'Піти на концерт',
      btnVoltar: 'Назад',

      bancaTitulo: 'Ятка із сиром і медом',
      bancaSubtitulo: 'Fygmo II хоче допомагати обслуговувати покупців',
      bancaJaFeitaHoje: 'Сьогодні ятка вже працювала. Завтра буде більше покупців!',
      bancaCenas: [
        { situacao: 'Покупець хоче взяти три сири й просить знижку.', opcoes: ['Мовчки відмовити й повернутися спиною.', 'Зробити невелику знижку, з усмішкою.', 'Підняти ціну й назвати її «ярмарковою».'], correta: 1 },
        { situacao: 'Пообідня спека дошкуляє. Сир на ятці починає пітніти.', opcoes: ['Перенести його в тінь і накрити вологим рушником.', 'Лишити його на сонці, щоб швидше дозрів.', 'Надягти на нього солом’яний капелюх, щоб не перегрівся.'], correta: 0 },
        { situacao: 'Fygmo II з невинним виглядом підходить до ятки й дивиться на мед.', opcoes: ['Дозволити йому скуштувати «лише трішечки»… знову.', 'Сховати банки з медом за Chizo.', 'Попросити його спершу заплатити, як усі.'], correta: 2 }
      ],
      bancaVitoria: 'Чудово! Ятка працювала без упину, і покупці пішли задоволені.',
      bancaDerrota: 'Цього разу з яткою не склалося, але завтра будуть нові покупці.',

      artesanatoTitulo: 'Ятка ремісника',
      artesanatoJaFeitaHoje: 'Сувенір на сьогодні вже куплено. Завтра будуть нові вироби.',
      artesanatoFalta: 'Щоб купити виріб, потрібно 30 Крапель.',
      artesanatoSucesso: 'Куплено виріб ручної роботи. Ремісник задоволений, а твоя слава на ярмарку зростає!',

      noiteTitulo: 'Ярмаркова ніч',
      noiteSubtitulo: 'Fygmo II хоче гуляти всю ніч',
      noiteJaFeitaHoje: 'Ярмаркова ніч на сьогодні вже позаду. Завтра буде ще музика!',
      noiteCenas: [
        { situacao: 'До каруселі величезна черга, і Fygmo II намагається пролізти вперед.', opcoes: ['Вигадати нову чергу, лише для Fygmo II.', 'Із серйозним виглядом удавати власника каруселі.', 'Стояти в черзі й чекати, як усі.'], correta: 2 },
        { situacao: 'Починається концерт, і музика така гучна, що Chizo лякається.', opcoes: ['Надягти на нього капелюх, щоб не чув музики.', 'Відійти від колонки й погладити його.', 'Вилізти з ним на сцену, щоб краще бачити.'], correta: 1 },
        { situacao: 'Fygmo II хоче вчетверте піти до ятки з їжею.', opcoes: ['Сказати йому, що трьох разів досить, і йти відпочивати.', 'Заплатити й за четвертий, бо сьогодні ярмарок.', 'Сховати його гаманець у кошик.'], correta: 0 }
      ],
      noiteVitoria: 'Оце ніч! Була музика, вогні, і ніхто не загубився.',
      noiteDerrota: 'Ніч минула не так, як хотілося, але завтра буде ще музика.'
    },
    ru: {
      faixa: 'В Усадьбе Ярмарка Сантьягу! С 23 июля по 2 августа.',
      titulo: 'Ярмарка Сантьягу',
      subtitulo: 'Прилавки, ремёсла и музыка в парке Сантьягу. Fygmo II уже убежал вперёд посмотреть на прилавки с едой.',
      diaGrandeAviso: 'Сегодня 25 июля, день святого Иакова! Награды удваиваются.',
      tarefaFeitaHoje: 'сегодня уже сделано',
      modoTesteAviso: '(Тестовый режим: ничего не сохранено.)',
      btnBanca: 'Встать за прилавок',
      btnArtesanato: 'Купить изделие мастера',
      btnNoite: 'Пойти на концерт',
      btnVoltar: 'Назад',

      bancaTitulo: 'Прилавок с сыром и мёдом',
      bancaSubtitulo: 'Fygmo II хочет помочь обслуживать покупателей',
      bancaJaFeitaHoje: 'Сегодняшняя торговля за прилавком уже закончена. Завтра будут новые покупатели!',
      bancaCenas: [
        { situacao: 'Покупатель хочет взять три сыра и просит скидку.', opcoes: ['Молча отказать и отвернуться.', 'Сделать небольшую скидку, с улыбкой.', 'Поднять цену и назвать её «ярмарочной ценой».'], correta: 1 },
        { situacao: 'Середина дня, жара усиливается. Сыр на прилавке начинает потеть.', opcoes: ['Убрать его в тень и накрыть влажной тканью.', 'Оставить его на солнце, чтобы быстрее созрел.', 'Надеть на него соломенную шляпу, чтобы ему было прохладно.'], correta: 0 },
        { situacao: 'Fygmo II с невинным видом подходит к прилавку и смотрит на мёд.', opcoes: ['Дать ему попробовать «совсем чуть-чуть»… ещё раз.', 'Спрятать банки с мёдом за Chizo.', 'Попросить его сначала заплатить, как все.'], correta: 2 }
      ],
      bancaVitoria: 'Отлично! Прилавок работал без перерыва, и покупатели ушли довольными.',
      bancaDerrota: 'На этот раз с прилавком не всё вышло, но завтра будут новые покупатели.',

      artesanatoTitulo: 'Прилавок мастера',
      artesanatoJaFeitaHoje: 'Сувенир на сегодня уже куплен. Завтра будут новые изделия мастеров.',
      artesanatoFalta: 'Чтобы купить изделие мастера, нужно 30 капель.',
      artesanatoSucesso: 'Куплена вещь ручной работы. Мастер доволен, и твоя слава на ярмарке растёт!',

      noiteTitulo: 'Ночь на ярмарке',
      noiteSubtitulo: 'Fygmo II хочет веселиться всю ночь',
      noiteJaFeitaHoje: 'Сегодняшняя ночь на ярмарке уже позади. Завтра будет ещё музыка!',
      noiteCenas: [
        { situacao: 'К карусели огромная очередь, и Fygmo II пытается пролезть вперёд.', opcoes: ['Придумать новую очередь, только для Fygmo II.', 'Сделать серьёзный вид и сказать, что это наша карусель.', 'Стоять в очереди и ждать, как все.'], correta: 2 },
        { situacao: 'Начинается концерт, и музыка такая громкая, что Chizo пугается.', opcoes: ['Надеть на него шляпу, чтобы он не слышал музыку.', 'Отойти от колонки и погладить его.', 'Подняться с ним на сцену, чтобы посмотреть поближе.'], correta: 1 },
        { situacao: 'Fygmo II хочет в четвёртый раз подойти к прилавку с едой.', opcoes: ['Сказать ему, что трёх раз хватит, и пойти отдохнуть.', 'Заплатить за четвёртую порцию: сегодня ярмарка.', 'Спрятать его кошелёк в корзину.'], correta: 0 }
      ],
      noiteVitoria: 'Какая ночь! Музыка, огни, и никто не потерялся.',
      noiteDerrota: 'Ночь прошла не так, как хотелось, но завтра будет ещё музыка.'
    },
    hi: {
      faixa: 'फ़ार्म पर सांतियागु मेला है! 23 जुलाई से 2 अगस्त तक।',
      titulo: 'सांतियागु मेला',
      subtitulo: 'सांतियागु पार्क में स्टॉल, हस्तशिल्प और संगीत। Fygmo II खाने के स्टॉल देखने पहले ही आगे निकल गया है।',
      diaGrandeAviso: 'आज 25 जुलाई है, साउँ तियागु का दिन! इनाम दोगुने गिने जाते हैं।',
      tarefaFeitaHoje: 'आज हो चुका',
      modoTesteAviso: '(टेस्ट मोड: कुछ भी सहेजा नहीं गया।)',
      btnBanca: 'स्टॉल सँभालिए',
      btnArtesanato: 'हस्तशिल्प ख़रीदिए',
      btnNoite: 'संगीत कार्यक्रम में जाइए',
      btnVoltar: 'वापस',
      bancaTitulo: 'पनीर और शहद का स्टॉल',
      bancaSubtitulo: 'Fygmo II ग्राहकों को सँभालने में मदद करना चाहता है',
      bancaJaFeitaHoje: 'आज स्टॉल सँभाला जा चुका है। कल और ग्राहक आएँगे!',
      bancaCenas: [
        { situacao: 'एक ग्राहक तीन पनीर ले जाना चाहता है और छूट माँगता है।', opcoes: ['बिना कुछ कहे मना करना और उसकी ओर पीठ फेर लेना।', 'मुस्कुराकर थोड़ी-सी छूट देना।', 'दाम बढ़ा देना और उसे «मेले का दाम» कहना।'], correta: 1 },
        { situacao: 'दोपहर ढल रही है और गर्मी बढ़ रही है। स्टॉल पर पनीर पसीजने लगा है।', opcoes: ['उसे छाँव में रखना, गीले कपड़े से ढककर।', 'उसे धूप में छोड़ देना ताकि जल्दी पक जाए।', 'उसे ठंडा रखने के लिए पुआल की टोपी पहना देना।'], correta: 0 },
        { situacao: 'Fygmo II भोला-सा चेहरा बनाकर स्टॉल के पास आता है, शहद को ताकते हुए।', opcoes: ['उसे «बस ज़रा-सा» चखने देना… फिर से।', 'शहद के मर्तबान Chizo के पीछे छिपा देना।', 'उससे कहना कि सबकी तरह पहले दाम दे।'], correta: 2 }
      ],
      bancaVitoria: 'बढ़िया! स्टॉल रुका नहीं और ग्राहक ख़ुश होकर लौटे।',
      bancaDerrota: 'इस बार स्टॉल ठीक नहीं चला, पर कल और ग्राहक आएँगे।',
      artesanatoTitulo: 'कारीगर का स्टॉल',
      artesanatoJaFeitaHoje: 'आज की यादगार ख़रीदी जा चुकी है। कल और हस्तशिल्प होगा।',
      artesanatoFalta: 'हस्तशिल्प की एक वस्तु ख़रीदने के लिए 30 बूँदें चाहिए।',
      artesanatoSucesso: 'आपने हाथ से बनी एक वस्तु ख़रीदी। कारीगर ख़ुश हुआ और मेले में आपकी शोहरत बढ़ी!',
      noiteTitulo: 'मेले की रात',
      noiteSubtitulo: 'Fygmo II पूरी रात का मज़ा लेना चाहता है',
      noiteJaFeitaHoje: 'आज मेले की रात का मज़ा लिया जा चुका है। कल और संगीत होगा!',
      noiteCenas: [
        { situacao: 'हिंडोले के लिए लंबी क़तार है और Fygmo II आगे घुसने की कोशिश करता है।', opcoes: ['सिर्फ़ Fygmo II के लिए एक नई क़तार बना देना।', 'गंभीर चेहरे से हिंडोले का मालिक होने का नाटक करना।', 'क़तार में रहना और सबकी तरह अपनी बारी का इंतज़ार करना।'], correta: 2 },
        { situacao: 'संगीत कार्यक्रम शुरू होता है और संगीत इतना तेज़ है कि Chizo डर जाता है।', opcoes: ['उसे टोपी पहना देना ताकि संगीत न सुने।', 'स्पीकर से दूर हटना और उसे सहलाना।', 'उसके साथ मंच पर चढ़ जाना, पास से देखने के लिए।'], correta: 1 },
        { situacao: 'Fygmo II चौथी बार खाने के स्टॉल पर जाना चाहता है।', opcoes: ['उससे कहना कि तीन बार काफ़ी है और आराम करने चलना।', 'चौथी बार का दाम भी चुका देना, आज मेले का दिन है।', 'उसका बटुआ एक टोकरी में छिपा देना।'], correta: 0 }
      ],
      noiteVitoria: 'क्या रात थी! संगीत था, रोशनियाँ थीं और कोई खोया नहीं।',
      noiteDerrota: 'रात वैसी नहीं गुज़री जैसी उम्मीद थी, पर कल और संगीत होगा।'
    },
    ind: {
      faixa: 'Ada Pekan Raya Sant’Iago di Quinta! Dari 23 Juli sampai 2 Agustus.',
      titulo: 'Pekan Raya Sant’Iago',
      subtitulo: 'Lapak, kerajinan tangan, dan musik di Parque Sant’Iago. Fygmo II sudah lebih dulu pergi melihat lapak makanan.',
      diaGrandeAviso: 'Hari ini 25 Juli, hari Santo Yakobus! Hadiahnya dihitung dua kali lipat.',
      tarefaFeitaHoje: 'sudah dilakukan hari ini',
      modoTesteAviso: '(Mode uji: tidak ada yang tersimpan.)',
      btnBanca: 'Menjaga lapak',
      btnArtesanato: 'Membeli kerajinan',
      btnNoite: 'Pergi ke konser',
      btnVoltar: 'Kembali',

      bancaTitulo: 'Lapak keju dan madu',
      bancaSubtitulo: 'Fygmo II mau membantu melayani pembeli',
      bancaJaFeitaHoje: 'Hari ini kamu sudah menjaga lapak. Besok ada pembeli lagi!',
      bancaCenas: [
        { situacao: 'Seorang pembeli mau membeli tiga keju dan minta potongan harga.', opcoes: ['Menolak tanpa berkata apa-apa lalu membelakanginya.', 'Memberi sedikit potongan harga, sambil tersenyum.', 'Menaikkan harga dan menyebutnya «harga pekan raya».'], correta: 1 },
        { situacao: 'Sudah tengah sore dan panasnya menyengat. Keju di lapak mulai berkeringat.', opcoes: ['Menaruhnya di tempat teduh, ditutup kain basah.', 'Membiarkannya di bawah matahari supaya lebih cepat matang.', 'Memakaikannya topi jerami, supaya tetap sejuk.'], correta: 0 },
        { situacao: 'Fygmo II mendekati lapak dengan wajah polos, sambil menatap madunya.', opcoes: ['Membiarkannya mencicipi «sedikit saja»… lagi.', 'Menyembunyikan stoples madu di belakang Chizo.', 'Memintanya membayar dulu, seperti semua orang.'], correta: 2 }
      ],
      bancaVitoria: 'Bagus! Lapaknya tidak pernah sepi dan para pembeli pulang dengan puas.',
      bancaDerrota: 'Kali ini lapaknya kurang lancar, tapi besok ada pembeli lagi.',

      artesanatoTitulo: 'Lapak perajin',
      artesanatoJaFeitaHoje: 'Hari ini kamu sudah membeli kenang-kenanganmu. Besok ada kerajinan lagi.',
      artesanatoFalta: 'Kamu perlu 30 Tetes untuk membeli satu kerajinan tangan.',
      artesanatoSucesso: 'Kamu membeli sebuah kerajinan buatan tangan. Perajinnya senang dan namamu makin terkenal di pekan raya!',

      noiteTitulo: 'Malam pekan raya',
      noiteSubtitulo: 'Fygmo II mau menikmati malam ini sampai habis',
      noiteJaFeitaHoje: 'Hari ini kamu sudah menikmati malam pekan raya. Besok ada musik lagi!',
      noiteCenas: [
        { situacao: 'Antrean komidi putar panjang sekali dan Fygmo II mencoba menyerobot.', opcoes: ['Membuat antrean baru, khusus untuk Fygmo II.', 'Berpura-pura jadi pemilik komidi putar, dengan wajah serius.', 'Tetap mengantre dan menunggu giliran, seperti semua orang.'], correta: 2 },
        { situacao: 'Konser dimulai dan musiknya begitu keras sampai Chizo ketakutan.', opcoes: ['Memakaikannya topi supaya dia tidak mendengar musiknya.', 'Menjauh dari pengeras suara dan mengelusnya.', 'Naik ke panggung bersamanya, supaya bisa melihat dari dekat.'], correta: 1 },
        { situacao: 'Fygmo II mau tambah lagi untuk keempat kalinya di lapak makanan.', opcoes: ['Bilang kepadanya bahwa tiga kali sudah cukup dan pergi beristirahat.', 'Membayar porsi keempatnya, toh hari ini hari pekan raya.', 'Menyembunyikan dompetnya di dalam keranjang.'], correta: 0 }
      ],
      noiteVitoria: 'Malam yang luar biasa! Ada musik, lampu-lampu, dan tidak ada yang tersesat.',
      noiteDerrota: 'Malamnya tidak berjalan seperti harapanmu, tapi besok ada musik lagi.'
    },
    ar: {
      faixa: 'إنه سوق سانتياغو في المزرعة! من 23 يوليو إلى 2 أغسطس.',
      titulo: 'سوق سانتياغو',
      subtitulo: 'أكشاك وصناعات يدوية وموسيقى في منتزه سانتياغو. سبق Fygmo II الجميع ليرى أكشاك الطعام.',
      diaGrandeAviso: 'اليوم 25 يوليو، عيد ساو تياغو! الجوائز مضاعفة.',
      tarefaFeitaHoje: 'تمت اليوم',
      modoTesteAviso: '(وضع التجربة: لم يحفظ شيء.)',
      btnBanca: 'خدمة الكشك',
      btnArtesanato: 'شراء الصناعات اليدوية',
      btnNoite: 'الذهاب إلى الحفلة',
      btnVoltar: 'رجوع',
      bancaTitulo: 'كشك الجبن والعسل',
      bancaSubtitulo: 'Fygmo II يريد المساعدة في خدمة الزبائن',
      bancaJaFeitaHoje: 'خدمت الكشك اليوم. غدا زبائن آخرون!',
      bancaCenas: [
        { situacao: 'زبون يريد أخذ ثلاث قطع من الجبن ويطلب تخفيضا.', opcoes: ['الرفض دون كلمة وإدارة الظهر له.', 'تخفيض صغير، مع ابتسامة.', 'رفع السعر وتسميته «سعر السوق».'], correta: 1 },
        { situacao: 'إنه منتصف العصر والحر شديد. الجبن في الكشك بدأ يتعرق.', opcoes: ['وضعه في الظل، مغطى بقماشة مبللة.', 'تركه في الشمس لينضج أسرع.', 'وضع قبعة من القش عليه، ليبقى باردا.'], correta: 0 },
        { situacao: 'يقترب Fygmo II من الكشك ببراءة، وعيناه على العسل.', opcoes: ['تركه يتذوق «قليلا فقط»… مرة أخرى.', 'إخفاء برطمانات العسل خلف Chizo.', 'الطلب منه أن يدفع أولا، مثل الجميع.'], correta: 2 }
      ],
      bancaVitoria: 'أحسنت! لم يتوقف الكشك، وخرج الزبائن راضين.',
      bancaDerrota: 'هذه المرة لم يسر الكشك جيدا، لكن غدا زبائن آخرون.',
      artesanatoTitulo: 'كشك الحرفي',
      artesanatoJaFeitaHoje: 'اشتريت تذكارك اليوم. غدا صناعات يدوية أخرى.',
      artesanatoFalta: 'يلزم 30 من القطرات لشراء قطعة من الصناعات اليدوية.',
      artesanatoSucesso: 'اشتريت قطعة مصنوعة يدويا. فرح الحرفي وارتفعت شهرتك في السوق!',
      noiteTitulo: 'ليلة السوق',
      noiteSubtitulo: 'Fygmo II يريد الاستمتاع بالليل كله',
      noiteJaFeitaHoje: 'عشت ليلة السوق اليوم. غدا موسيقى أخرى!',
      noiteCenas: [
        { situacao: 'هناك طابور طويل جدا أمام دوامة الخيل، وFygmo II يحاول التقدم على الجميع.', opcoes: ['اختراع طابور جديد، من أجل Fygmo II وحده.', 'التظاهر بامتلاك دوامة الخيل، بوجه جاد.', 'البقاء في الطابور وانتظار الدور، مثل الجميع.'], correta: 2 },
        { situacao: 'تبدأ الحفلة والموسيقى عالية جدا حتى إن Chizo يفزع.', opcoes: ['وضع قبعة عليه كي لا يسمع الموسيقى.', 'الابتعاد عن مكبر الصوت ومداعبته.', 'الصعود معه إلى المسرح، للرؤية عن قرب.'], correta: 1 },
        { situacao: 'يريد Fygmo II أن يعيد للمرة الرابعة في كشك الطعام.', opcoes: ['القول له إن ثلاث مرات تكفي والذهاب للراحة.', 'دفع ثمن الرابعة له، فاليوم يوم السوق.', 'إخفاء محفظته داخل سلة.'], correta: 0 }
      ],
      noiteVitoria: 'يا لها من ليلة! كانت هناك موسيقى وأضواء، ولم يضع أحد.',
      noiteDerrota: 'لم تسر الليلة كما كان متوقعا، لكن غدا موسيقى أخرى.'
    }
  },
  vindimas: {
    pt: {
      faixa: 'Há Festa das Vindimas de Palmela na Quinta! No início de setembro.',
      titulo: 'A Festa das Vindimas de Palmela',
      subtitulo: 'Cortejo, mosto novo e arraial em Palmela. A Dona Lurdes, a vindimadora, leva-te a ver a festa.',
      diaGrandeAviso: 'Hoje é o dia grande da Festa das Vindimas! Os prémios contam a dobrar.',
      tarefaFeitaHoje: 'já feita hoje',
      modoTesteAviso: '(Modo de teste: nada ficou gravado.)',
      btnCortejo: 'Ver o cortejo',
      btnMosto: 'Provar o mosto novo',
      btnArraial: 'Ir ao arraial',
      btnVoltar: 'Voltar',

      cortejoTitulo: 'O cortejo das vindimas',
      cortejoSubtitulo: 'O Fygmo II quer ver o carro de perto',
      cortejoJaFeitaHoje: 'Hoje já viste o cortejo. Amanhã passa outro carro!',
      cortejoCenas: [
        { situacao: 'O carro enfeitado com cachos passa devagar e o Fygmo II quer apanhar um cacho.', opcoes: ['Apanhar um cacho para ele, sem ninguém ver.', 'Pedir um cacho ao condutor, a sorrir.', 'Deixá-lo trepar à roda para chegar lá.'], correta: 1 },
        { situacao: 'Os foguetes rebentam no ar e o Chizo assusta-se.', opcoes: ['Fazer-lhe festas, longe do barulho.', 'Rir-se e acender outro foguete, a ver.', 'Pô-lo em cima do carro, lá no alto.'], correta: 0 },
        { situacao: 'O Fygmo II quer subir para o carro, no meio dos cachos.', opcoes: ['Dar-lhe um empurrãozinho para cima do carro.', 'Deixá-lo subir sozinho com o carro a andar.', 'Convidá-lo a seguir a pé, ao lado do carro.'], correta: 2 }
      ],
      cortejoVitoria: 'Boa! O carro seguiu o seu caminho e ninguém se atrapalhou.',
      cortejoDerrota: 'Desta vez o cortejo atrapalhou-se um pouco, mas amanhã passa outro carro.',

      mostoTitulo: 'O mosto novo',
      mostoJaFeitaHoje: 'Hoje já provaste o mosto novo. Amanhã a Dona Lurdes serve mais!',
      mostoFalta: 'Precisas de 30 Gotas para provar o mosto novo.',
      mostoSucesso: 'A Dona Lurdes serviu-te um copo de mosto novo, doce e fresco. A tua fama na festa subiu!',

      arraialTitulo: 'O arraial',
      arraialSubtitulo: 'O Fygmo II quer aproveitar o arraial até ao fim',
      arraialJaFeitaHoje: 'Hoje já foste ao arraial. Amanhã há mais música!',
      arraialCenas: [
        { situacao: 'Elege-se a Rainha das Vindimas e o Fygmo II quer votar cinco vezes.', opcoes: ['Passar-lhe mais quatro papéis às escondidas.', 'Esconder a urna atrás do acordeonista.', 'Dizer-lhe que é um voto cada, como todos.'], correta: 2 },
        { situacao: 'Pedem ao YoshiCat que dance no meio do arraial.', opcoes: ['Fugir para trás do palco, de chapéu na cara.', 'Dançar uma volta com os outros, a rir.', 'Subir ao palco e pedir o microfone ao cantor.'], correta: 1 },
        { situacao: 'É fim de noite e o Fygmo II não quer ir embora. A vinha espera por todos.', opcoes: ['Prometer-lhe voltar amanhã e ir para casa.', 'Deixá-lo a dançar sozinho até ser de manhã.', 'Dizer-lhe que a vinha pode esperar uma semana.'], correta: 0 }
      ],
      arraialVitoria: 'Que serão! Houve música, dança e a Rainha das Vindimas foi aplaudida.',
      arraialDerrota: 'O arraial não correu como esperavas, mas amanhã há mais música.'
    },
    en: {
      faixa: 'There is a Palmela Harvest Festival on the Quinta! In early September.',
      titulo: 'The Palmela Harvest Festival',
      subtitulo: 'A parade, new must and a street party in Palmela. Dona Lurdes, the grape picker, takes you to see the festival.',
      diaGrandeAviso: 'Today is the big day of the Harvest Festival! Prizes count double.',
      tarefaFeitaHoje: 'already done today',
      modoTesteAviso: '(Test mode: nothing was saved.)',
      btnCortejo: 'Watch the Parade',
      btnMosto: 'Taste the New Must',
      btnArraial: 'Go to the Street Party',
      btnVoltar: 'Back',

      cortejoTitulo: 'The Harvest Parade',
      cortejoSubtitulo: 'Fygmo II wants to see the cart up close',
      cortejoJaFeitaHoje: 'You have already watched the parade today. Tomorrow another cart goes by!',
      cortejoCenas: [
        { situacao: 'The cart decked with grapes rolls by slowly and Fygmo II wants to grab a bunch.', opcoes: ['Grab a bunch for him when nobody is looking.', 'Ask the driver for a bunch, with a smile.', 'Let him climb the wheel to reach one.'], correta: 1 },
        { situacao: 'Fireworks go off in the sky and Chizo gets scared.', opcoes: ['Pet him and lead him away from the noise.', 'Laugh and set off another one, just to see.', 'Put him on top of the cart, way up high.'], correta: 0 },
        { situacao: 'Fygmo II wants to climb onto the cart, among the grapes.', opcoes: ['Give him a little push up onto the cart.', 'Let him climb up alone while it is moving.', 'Invite him to walk beside the cart.'], correta: 2 }
      ],
      cortejoVitoria: 'Well done! The cart carried on its way and nobody got flustered.',
      cortejoDerrota: 'This time the parade got a little tangled, but tomorrow another cart goes by.',

      mostoTitulo: 'The New Must',
      mostoJaFeitaHoje: 'You have already tasted the new must today. Tomorrow Dona Lurdes will pour more!',
      mostoFalta: 'You need 30 Drops to taste the new must.',
      mostoSucesso: 'Dona Lurdes poured you a glass of new must, sweet and fresh. Your fame at the festival went up!',

      arraialTitulo: 'The Street Party',
      arraialSubtitulo: 'Fygmo II wants to enjoy the party to the very end',
      arraialJaFeitaHoje: 'You have already been to the street party today. Tomorrow there will be more music!',
      arraialCenas: [
        { situacao: 'The Harvest Queen is being chosen and Fygmo II wants to vote five times.', opcoes: ['Slip him four more ballots on the quiet.', 'Hide the ballot box behind the accordionist.', 'Say it is one vote each, like everyone.'], correta: 2 },
        { situacao: 'They ask YoshiCat to dance in the middle of the street party.', opcoes: ['Run behind the stage with the hat pulled down.', 'Dance one round with everyone, laughing.', 'Climb on stage and ask the singer for the mic.'], correta: 1 },
        { situacao: 'It is late at night and Fygmo II does not want to leave. The vineyard is waiting for everyone.', opcoes: ['Promise to come back tomorrow and go home.', 'Let him keep dancing alone until morning.', 'Tell him the vineyard can wait a whole week.'], correta: 0 }
      ],
      arraialVitoria: 'What an evening! There was music, dancing and the Harvest Queen got a big round of applause.',
      arraialDerrota: 'The street party did not go as you hoped, but tomorrow there will be more music.'
    },
    es: {
      faixa: '¡Hay Fiesta de las Vendimias de Palmela en la Quinta! A principios de septiembre.',
      titulo: 'La Fiesta de las Vendimias de Palmela',
      subtitulo: 'Desfile, mosto nuevo y arraial en Palmela. Dona Lurdes, la vendimiadora, te lleva a ver la fiesta.',
      diaGrandeAviso: '¡Hoy es el día grande de la Fiesta de las Vendimias! Los premios cuentan el doble.',
      tarefaFeitaHoje: 'ya hecha hoy',
      modoTesteAviso: '(Modo de prueba: no se ha guardado nada.)',
      btnCortejo: 'Ver el Desfile',
      btnMosto: 'Probar el Mosto Nuevo',
      btnArraial: 'Ir al Arraial',
      btnVoltar: 'Volver',

      cortejoTitulo: 'El desfile de las vendimias',
      cortejoSubtitulo: 'El Fygmo II quiere ver el carro de cerca',
      cortejoJaFeitaHoje: 'Hoy ya has visto el desfile. ¡Mañana pasa otro carro!',
      cortejoCenas: [
        { situacao: 'El carro adornado con racimos pasa despacio y el Fygmo II quiere coger un racimo.', opcoes: ['Coger un racimo para él, sin que nadie lo vea.', 'Pedirle un racimo al conductor, sonriendo.', 'Dejarle trepar a la rueda para alcanzarlo.'], correta: 1 },
        { situacao: 'Los cohetes estallan en el aire y el Chizo se asusta.', opcoes: ['Calmarlo y alejarlo del ruido.', 'Reírse y encender otro petardo.', 'Subirlo al carro, bien alto.'], correta: 0 },
        { situacao: 'El Fygmo II quiere subirse al carro, entre los racimos.', opcoes: ['Darle un empujoncito para subirlo al carro.', 'Dejarle subir solo con el carro en marcha.', 'Invitarle a seguir a pie, junto al carro.'], correta: 2 }
      ],
      cortejoVitoria: '¡Bien hecho! El carro siguió su camino y nadie se agobió.',
      cortejoDerrota: 'Esta vez el desfile se enredó un poco, pero mañana pasa otro carro.',

      mostoTitulo: 'El mosto nuevo',
      mostoJaFeitaHoje: 'Hoy ya has probado el mosto nuevo. ¡Mañana Dona Lurdes servirá más!',
      mostoFalta: 'Necesitas 30 Gotas para probar el mosto nuevo.',
      mostoSucesso: 'Dona Lurdes te sirvió un vaso de mosto nuevo, dulce y fresco. ¡Tu fama en la fiesta subió!',

      arraialTitulo: 'El arraial',
      arraialSubtitulo: 'El Fygmo II quiere disfrutar del arraial hasta el final',
      arraialJaFeitaHoje: 'Hoy ya has ido al arraial. ¡Mañana habrá más música!',
      arraialCenas: [
        { situacao: 'Se elige a la Reina de las Vendimias y el Fygmo II quiere votar cinco veces.', opcoes: ['Darle cuatro papeletas más, a escondidas.', 'Esconder la urna detrás del acordeonista.', 'Decirle que es un voto cada uno y votar.'], correta: 2 },
        { situacao: 'Le piden al YoshiCat que baile en medio del arraial.', opcoes: ['Huir detrás del escenario, sombrero calado.', 'Bailar una vuelta con todos, entre risas.', 'Subir al escenario a pedir el micro al cantante.'], correta: 1 },
        { situacao: 'Es el final de la noche y el Fygmo II no quiere irse. La viña espera a todos.', opcoes: ['Prometerle volver mañana e irse a casa.', 'Dejarle bailando solo hasta el amanecer.', 'Decirle que la viña puede esperar una semana.'], correta: 0 }
      ],
      arraialVitoria: '¡Qué noche! Hubo música, baile y la Reina de las Vendimias fue aplaudida.',
      arraialDerrota: 'El arraial no salió como esperabas, pero mañana habrá más música.'
    },
    fr: {
      faixa: 'Il y a la Fête des Vendanges de Palmela à la Quinta ! Début septembre.',
      titulo: 'La Fête des Vendanges de Palmela',
      subtitulo: 'Défilé, moût nouveau et arraial à Palmela. Dona Lurdes, la vendangeuse, t’emmène voir la fête.',
      diaGrandeAviso: 'Aujourd’hui, c’est le grand jour de la Fête des Vendanges ! Les récompenses comptent double.',
      tarefaFeitaHoje: 'déjà faite aujourd’hui',
      modoTesteAviso: '(Mode test : rien n’a été enregistré.)',
      btnCortejo: 'Voir le défilé',
      btnMosto: 'Goûter le moût nouveau',
      btnArraial: 'Aller à l’arraial',
      btnVoltar: 'Retour',

      cortejoTitulo: 'Le défilé des vendanges',
      cortejoSubtitulo: 'Fygmo II veut voir le char de près',
      cortejoJaFeitaHoje: 'Aujourd’hui, tu as déjà vu le défilé. Demain, un autre char passera !',
      cortejoCenas: [
        { situacao: 'Le char décoré de grappes passe lentement et Fygmo II veut attraper une grappe.', opcoes: ['Attraper une grappe pour lui, sans que personne ne voie.', 'Demander une grappe au conducteur, en souriant.', 'Le laisser grimper à la roue pour l’atteindre.'], correta: 1 },
        { situacao: 'Les fusées éclatent dans le ciel et Chizo prend peur.', opcoes: ['Le caresser, loin du bruit.', 'En rire et allumer une autre fusée, pour voir.', 'Le mettre sur le char, tout là-haut.'], correta: 0 },
        { situacao: 'Fygmo II veut monter sur le char, au milieu des grappes.', opcoes: ['Lui donner une petite poussée pour monter sur le char.', 'Le laisser monter tout seul pendant que le char avance.', 'L’inviter à suivre à pied, à côté du char.'], correta: 2 }
      ],
      cortejoVitoria: 'Bravo ! Le char a poursuivi son chemin et personne ne s’est embrouillé.',
      cortejoDerrota: 'Cette fois, le défilé s’est un peu embrouillé, mais demain un autre char passera.',

      mostoTitulo: 'Le moût nouveau',
      mostoJaFeitaHoje: 'Aujourd’hui, tu as déjà goûté le moût nouveau. Demain, Dona Lurdes en servira encore !',
      mostoFalta: 'Il te faut 30 Gouttes pour goûter le moût nouveau.',
      mostoSucesso: 'Dona Lurdes t’a servi un verre de moût nouveau, doux et frais. Ta réputation à la fête a grimpé !',

      arraialTitulo: 'L’arraial',
      arraialSubtitulo: 'Fygmo II veut profiter de l’arraial jusqu’au bout',
      arraialJaFeitaHoje: 'Aujourd’hui, tu as déjà profité de l’arraial. Demain, il y a encore de la musique !',
      arraialCenas: [
        { situacao: 'On élit la Reine des Vendanges et Fygmo II veut voter cinq fois.', opcoes: ['Lui passer quatre bulletins de plus en cachette.', 'Cacher l’urne derrière l’accordéoniste.', 'Lui dire que c’est un vote chacun, comme tout le monde.'], correta: 2 },
        { situacao: 'On demande à YoshiCat de danser au milieu de l’arraial.', opcoes: ['S’enfuir derrière la scène, le chapeau sur le visage.', 'Danser un tour avec les autres, en riant.', 'Monter sur scène et demander le micro au chanteur.'], correta: 1 },
        { situacao: 'C’est la fin de la soirée et Fygmo II ne veut pas partir. Le vignoble attend tout le monde.', opcoes: ['Lui promettre de revenir demain et rentrer à la maison.', 'Le laisser danser tout seul jusqu’au matin.', 'Lui dire que le vignoble peut attendre une semaine.'], correta: 0 }
      ],
      arraialVitoria: 'Quelle veillée ! Il y a eu de la musique, de la danse et la Reine des Vendanges a été applaudie.',
      arraialDerrota: 'L’arraial ne s’est pas passé comme tu l’espérais, mais demain il y a encore de la musique.'
    },
    de: {
      faixa: 'Es gibt das Weinlesefest von Palmela auf der Quinta! Anfang September.',
      titulo: 'Das Weinlesefest von Palmela',
      subtitulo: 'Umzug, neuer Most und Arraial in Palmela. Dona Lurdes, die Weinleserin, nimmt Dich mit, um das Fest zu sehen.',
      diaGrandeAviso: 'Heute ist der große Tag des Weinlesefests! Die Belohnungen zählen doppelt.',
      tarefaFeitaHoje: 'heute schon erledigt',
      modoTesteAviso: '(Testmodus: Es wurde nichts gespeichert.)',
      btnCortejo: 'Den Umzug ansehen',
      btnMosto: 'Den neuen Most kosten',
      btnArraial: 'Zum Arraial gehen',
      btnVoltar: 'Zurück',

      cortejoTitulo: 'Der Weinleseumzug',
      cortejoSubtitulo: 'Fygmo II will den Festwagen aus der Nähe sehen',
      cortejoJaFeitaHoje: 'Du hast heute schon den Umzug gesehen. Morgen fährt ein anderer Wagen vorbei!',
      cortejoCenas: [
        { situacao: 'Der mit Trauben geschmückte Wagen fährt langsam vorbei, und Fygmo II will eine Traube erwischen.', opcoes: ['Eine Traube für ihn schnappen, ohne dass es jemand sieht.', 'Den Fahrer mit einem Lächeln um eine Traube bitten.', 'Ihn aufs Rad klettern lassen, um sie zu erreichen.'], correta: 1 },
        { situacao: 'Die Raketen explodieren am Himmel, und Chizo bekommt Angst.', opcoes: ['Ihn streicheln, weit weg vom Lärm.', 'Darüber lachen und noch eine Rakete anzünden, um zu sehen.', 'Ihn auf den Wagen setzen, ganz oben.'], correta: 0 },
        { situacao: 'Fygmo II will auf den Wagen steigen, mitten zwischen die Trauben.', opcoes: ['Ihm einen kleinen Schubs geben, damit er auf den Wagen kommt.', 'Ihn allein hinaufklettern lassen, während der Wagen fährt.', 'Ihn einladen, zu Fuß neben dem Wagen herzugehen.'], correta: 2 }
      ],
      cortejoVitoria: 'Bravo! Der Wagen hat seinen Weg fortgesetzt, und niemand hat sich verheddert.',
      cortejoDerrota: 'Diesmal hat sich der Umzug ein wenig verheddert, aber morgen fährt ein anderer Wagen vorbei.',

      mostoTitulo: 'Der neue Most',
      mostoJaFeitaHoje: 'Du hast heute schon den neuen Most gekostet. Morgen schenkt Dona Lurdes wieder aus!',
      mostoFalta: 'Du brauchst 30 Tropfen, um den neuen Most zu kosten.',
      mostoSucesso: 'Dona Lurdes hat Dir ein Glas neuen Most eingeschenkt, süß und frisch. Dein Ansehen beim Fest ist gestiegen!',

      arraialTitulo: 'Der Arraial',
      arraialSubtitulo: 'Fygmo II will den Arraial bis zum Schluss genießen',
      arraialJaFeitaHoje: 'Du hast heute schon den Arraial genossen. Morgen gibt es wieder Musik!',
      arraialCenas: [
        { situacao: 'Die Weinkönigin wird gewählt, und Fygmo II will fünfmal abstimmen.', opcoes: ['Ihm heimlich vier weitere Stimmzettel zustecken.', 'Die Urne hinter dem Akkordeonspieler verstecken.', 'Ihm sagen, dass jeder eine Stimme hat, wie alle anderen.'], correta: 2 },
        { situacao: 'YoshiCat wird gebeten, mitten auf dem Arraial zu tanzen.', opcoes: ['Hinter die Bühne fliehen, den Hut vor dem Gesicht.', 'Lachend eine Runde mit den anderen tanzen.', 'Auf die Bühne steigen und den Sänger um das Mikrofon bitten.'], correta: 1 },
        { situacao: 'Der Abend geht zu Ende, und Fygmo II will nicht gehen. Der Weinberg wartet auf alle.', opcoes: ['Ihm versprechen, morgen wiederzukommen, und nach Hause gehen.', 'Ihn allein bis zum Morgen tanzen lassen.', 'Ihm sagen, der Weinberg könne eine Woche warten.'], correta: 0 }
      ],
      arraialVitoria: 'Was für ein Abend! Es gab Musik, Tanz, und die Weinkönigin wurde bejubelt.',
      arraialDerrota: 'Der Arraial lief nicht so, wie Du gehofft hattest, aber morgen gibt es wieder Musik.'
    },
    it: {
      faixa: 'C’è la Festa della Vendemmia di Palmela alla Quinta! A inizio settembre.',
      titulo: 'La Festa della Vendemmia di Palmela',
      subtitulo: 'Corteo, mosto nuovo e arraial a Palmela. Dona Lurdes, la vendemmiatrice, ti porta a vedere la festa.',
      diaGrandeAviso: 'Oggi è il giorno grande della Festa della Vendemmia! I premi valgono il doppio.',
      tarefaFeitaHoje: 'già fatta oggi',
      modoTesteAviso: '(Modalità di prova: non è stato salvato nulla.)',
      btnCortejo: 'Vedere il corteo',
      btnMosto: 'Assaggiare il mosto nuovo',
      btnArraial: 'Andare all’arraial',
      btnVoltar: 'Indietro',

      cortejoTitulo: 'Il corteo della vendemmia',
      cortejoSubtitulo: 'Fygmo II vuole vedere il carro da vicino',
      cortejoJaFeitaHoje: 'Oggi hai già visto il corteo. Domani passerà un altro carro!',
      cortejoCenas: [
        { situacao: 'Il carro decorato di grappoli passa lentamente e Fygmo II vuole afferrare un grappolo.', opcoes: ['Afferrare un grappolo per lui, senza che nessuno veda.', 'Chiedere un grappolo al conducente, con un sorriso.', 'Lasciarlo arrampicarsi sulla ruota per raggiungerlo.'], correta: 1 },
        { situacao: 'I razzi scoppiano nel cielo e Chizo si spaventa.', opcoes: ['Accarezzarlo, lontano dal rumore.', 'Riderne e accendere un altro razzo, per vedere.', 'Metterlo sul carro, lassù in alto.'], correta: 0 },
        { situacao: 'Fygmo II vuole salire sul carro, in mezzo ai grappoli.', opcoes: ['Dargli una piccola spinta per salire sul carro.', 'Lasciarlo salire da solo mentre il carro avanza.', 'Invitarlo a seguire a piedi, accanto al carro.'], correta: 2 }
      ],
      cortejoVitoria: 'Bravo! Il carro ha proseguito il suo cammino e nessuno si è confuso.',
      cortejoDerrota: 'Stavolta il corteo si è un po’ confuso, ma domani passerà un altro carro.',

      mostoTitulo: 'Il mosto nuovo',
      mostoJaFeitaHoje: 'Oggi hai già assaggiato il mosto nuovo. Domani Dona Lurdes ne servirà ancora!',
      mostoFalta: 'Ti servono 30 Gocce per assaggiare il mosto nuovo.',
      mostoSucesso: 'Dona Lurdes ti ha servito un bicchiere di mosto nuovo, dolce e fresco. La tua reputazione alla festa è salita!',

      arraialTitulo: 'L’arraial',
      arraialSubtitulo: 'Fygmo II vuole godersi l’arraial fino alla fine',
      arraialJaFeitaHoje: 'Oggi ti sei già goduto l’arraial. Domani c’è ancora musica!',
      arraialCenas: [
        { situacao: 'Si elegge la Regina della Vendemmia e Fygmo II vuole votare cinque volte.', opcoes: ['Passargli altre quattro schede di nascosto.', 'Nascondere l’urna dietro il fisarmonicista.', 'Dirgli che si vota una volta a testa, come tutti.'], correta: 2 },
        { situacao: 'A YoshiCat chiedono di ballare in mezzo all’arraial.', opcoes: ['Scappare dietro il palco, con il cappello sul viso.', 'Ballare un giro con gli altri, ridendo.', 'Salire sul palco e chiedere il microfono al cantante.'], correta: 1 },
        { situacao: 'È la fine della serata e Fygmo II non vuole andare via. Il vigneto aspetta tutti.', opcoes: ['Promettergli di tornare domani e rientrare a casa.', 'Lasciarlo ballare da solo fino al mattino.', 'Dirgli che il vigneto può aspettare una settimana.'], correta: 0 }
      ],
      arraialVitoria: 'Che veglia! C’è stata musica, ballo e la Regina della Vendemmia è stata applaudita.',
      arraialDerrota: 'L’arraial non è andato come speravi, ma domani c’è ancora musica.'
    },
    uk: {
      faixa: 'У Quinta Свято збору винограду в Palmela! На початку вересня.',
      titulo: 'Свято збору винограду в Palmela',
      subtitulo: 'Хода, молоде сусло й Arraial у Palmela. Пані Лурдеш, збирачка винограду, веде тебе на свято.',
      diaGrandeAviso: 'Сьогодні головний день Свята збору винограду! Нагороди подвоюються.',
      tarefaFeitaHoje: 'сьогодні вже зроблено',
      modoTesteAviso: '(Тестовий режим: нічого не збережено.)',
      btnCortejo: 'Подивитися ходу',
      btnMosto: 'Скуштувати молоде сусло',
      btnArraial: 'Піти на Arraial',
      btnVoltar: 'Назад',

      cortejoTitulo: 'Хода збору винограду',
      cortejoSubtitulo: 'Fygmo II хоче роздивитися візок зблизька',
      cortejoJaFeitaHoje: 'Сьогодні ходу вже переглянуто. Завтра проїде інший візок!',
      cortejoCenas: [
        { situacao: 'Прикрашений гронами візок повільно їде повз, і Fygmo II хоче вхопити гроно.', opcoes: ['Зірвати йому гроно, поки ніхто не бачить.', 'З усмішкою попросити гроно у візника.', 'Дозволити йому видертися на колесо, щоб дістати.'], correta: 1 },
        { situacao: 'У небі вибухають феєрверки, і Chizo лякається.', opcoes: ['Погладити його подалі від гамору.', 'Посміятися й запалити ще одну ракету, щоб подивитися.', 'Посадити його нагору, на візок.'], correta: 0 },
        { situacao: 'Fygmo II хоче залізти на візок, поміж грона.', opcoes: ['Трохи підсадити його на візок.', 'Хай лізе сам, поки візок їде.', 'Запросити його йти пішки поруч із візком.'], correta: 2 }
      ],
      cortejoVitoria: 'Чудово! Візок поїхав своєю дорогою, і ніхто не розгубився.',
      cortejoDerrota: 'Цього разу хода трохи збилася, але завтра проїде інший візок.',

      mostoTitulo: 'Молоде сусло',
      mostoJaFeitaHoje: 'Сьогодні молоде сусло вже скуштовано. Завтра пані Лурдеш наллє ще!',
      mostoFalta: 'Щоб скуштувати молоде сусло, потрібно 30 Крапель.',
      mostoSucesso: 'Пані Лурдеш наливає тобі склянку молодого сусла, солодкого й свіжого. Твоя слава на святі зростає!',

      arraialTitulo: 'Arraial',
      arraialSubtitulo: 'Fygmo II хоче гуляти на Arraial до самого кінця',
      arraialJaFeitaHoje: 'Сьогодні Arraial уже позаду. Завтра буде ще музика!',
      arraialCenas: [
        { situacao: 'Обирають Королеву збору винограду, і Fygmo II хоче проголосувати п’ять разів.', opcoes: ['Потай передати йому ще чотири бюлетені.', 'Сховати скриньку за акордеоністом.', 'Сказати йому, що кожен голосує один раз, як усі.'], correta: 2 },
        { situacao: 'YoshiCat просять станцювати посеред Arraial.', opcoes: ['Утекти за сцену, затуливши обличчя капелюхом.', 'Станцювати коло з усіма, сміючись.', 'Вилізти на сцену й попросити в співака мікрофон.'], correta: 1 },
        { situacao: 'Ніч добігає кінця, а Fygmo II не хоче йти. На всіх чекає виноградник.', opcoes: ['Пообіцяти йому повернутися завтра й піти додому.', 'Лишити його танцювати самого до ранку.', 'Сказати йому, що виноградник може почекати тиждень.'], correta: 0 }
      ],
      arraialVitoria: 'Оце вечір! Була музика, танці, і Королеві збору винограду аплодували.',
      arraialDerrota: 'Arraial минув не так, як хотілося, але завтра буде ще музика.'
    },
    ru: {
      faixa: 'В Усадьбе Праздник сбора винограда в Палмеле! В начале сентября.',
      titulo: 'Праздник сбора винограда в Палмеле',
      subtitulo: 'Шествие, свежее сусло и арраял в Палмеле. Сеньора Лурдеш, сборщица винограда, ведёт тебя на праздник.',
      diaGrandeAviso: 'Сегодня главный день Праздника сбора винограда! Награды удваиваются.',
      tarefaFeitaHoje: 'сегодня уже сделано',
      modoTesteAviso: '(Тестовый режим: ничего не сохранено.)',
      btnCortejo: 'Смотреть шествие',
      btnMosto: 'Попробовать свежее сусло',
      btnArraial: 'Пойти на арраял',
      btnVoltar: 'Назад',

      cortejoTitulo: 'Шествие сбора винограда',
      cortejoSubtitulo: 'Fygmo II хочет посмотреть на повозку вблизи',
      cortejoJaFeitaHoje: 'Сегодняшнее шествие уже позади. Завтра проедет другая повозка!',
      cortejoCenas: [
        { situacao: 'Повозка, украшенная гроздьями, медленно проезжает мимо, и Fygmo II хочет сорвать гроздь.', opcoes: ['Тайком сорвать для него гроздь.', 'С улыбкой попросить гроздь у возницы.', 'Позволить ему залезть на колесо, чтобы дотянуться.'], correta: 1 },
        { situacao: 'В небе взрываются петарды, и Chizo пугается.', opcoes: ['Погладить его вдали от шума.', 'Засмеяться и зажечь ещё одну петарду, для интереса.', 'Посадить его на повозку, на самый верх.'], correta: 0 },
        { situacao: 'Fygmo II хочет забраться на повозку, прямо в гроздья.', opcoes: ['Подсадить его на повозку.', 'Позволить ему залезть самому, пока повозка едет.', 'Предложить ему идти пешком рядом с повозкой.'], correta: 2 }
      ],
      cortejoVitoria: 'Отлично! Повозка спокойно проехала дальше, и никто не растерялся.',
      cortejoDerrota: 'На этот раз шествие немного сбилось, но завтра проедет другая повозка.',

      mostoTitulo: 'Свежее сусло',
      mostoJaFeitaHoje: 'Сегодня свежее сусло уже попробовано. Завтра сеньора Лурдеш нальёт ещё!',
      mostoFalta: 'Чтобы попробовать свежее сусло, нужно 30 капель.',
      mostoSucesso: 'Сеньора Лурдеш наливает тебе стакан свежего сусла, сладкого и прохладного. Твоя слава на празднике растёт!',

      arraialTitulo: 'Арраял',
      arraialSubtitulo: 'Fygmo II хочет веселиться на арраяле до самого конца',
      arraialJaFeitaHoje: 'Сегодняшний арраял уже позади. Завтра будет ещё музыка!',
      arraialCenas: [
        { situacao: 'Выбирают Королеву сбора винограда, и Fygmo II хочет проголосовать пять раз.', opcoes: ['Тайком передать ему ещё четыре бюллетеня.', 'Спрятать урну за аккордеонистом.', 'Сказать ему, что у каждого один голос, как у всех.'], correta: 2 },
        { situacao: 'YoshiCat просят станцевать посреди арраяла.', opcoes: ['Убежать за сцену, прикрыв лицо шляпой.', 'Станцевать один круг вместе со всеми, смеясь.', 'Подняться на сцену и попросить у певца микрофон.'], correta: 1 },
        { situacao: 'Конец вечера, а Fygmo II не хочет уходить. Виноградник ждёт всех.', opcoes: ['Пообещать ему вернуться завтра и пойти домой.', 'Оставить его танцевать одного до утра.', 'Сказать ему, что виноградник может подождать неделю.'], correta: 0 }
      ],
      arraialVitoria: 'Какой вечер! Музыка, танцы, и Королеве сбора винограда аплодировали.',
      arraialDerrota: 'Арраял прошёл не так, как хотелось, но завтра будет ещё музыка.'
    },
    hi: {
      faixa: 'फ़ार्म पर पालमेला का अंगूर-तुड़ाई त्योहार है! सितंबर की शुरुआत में।',
      titulo: 'पालमेला का अंगूर-तुड़ाई त्योहार',
      subtitulo: 'पालमेला में शोभायात्रा, नया अंगूर-रस और अराइयाल। अंगूर तोड़ने वाली दोना लूर्दिश आपको त्योहार दिखाने ले जाती हैं।',
      diaGrandeAviso: 'आज अंगूर-तुड़ाई त्योहार का मुख्य दिन है! इनाम दोगुने गिने जाते हैं।',
      tarefaFeitaHoje: 'आज हो चुका',
      modoTesteAviso: '(टेस्ट मोड: कुछ भी सहेजा नहीं गया।)',
      btnCortejo: 'शोभायात्रा देखिए',
      btnMosto: 'नया अंगूर-रस चखिए',
      btnArraial: 'अराइयाल में जाइए',
      btnVoltar: 'वापस',
      cortejoTitulo: 'अंगूर-तुड़ाई की शोभायात्रा',
      cortejoSubtitulo: 'Fygmo II झाँकी वाली गाड़ी को पास से देखना चाहता है',
      cortejoJaFeitaHoje: 'आज शोभायात्रा देखी जा चुकी है। कल एक और गाड़ी गुज़रेगी!',
      cortejoCenas: [
        { situacao: 'गुच्छों से सजी गाड़ी धीरे-धीरे गुज़रती है और Fygmo II एक गुच्छा तोड़ना चाहता है।', opcoes: ['चुपके से उसके लिए एक गुच्छा तोड़ लेना।', 'मुस्कुराकर चालक से एक गुच्छा माँगना।', 'उसे पहिये पर चढ़कर वहाँ तक पहुँचने देना।'], correta: 1 },
        { situacao: 'आसमान में पटाख़े फूटते हैं और Chizo डर जाता है।', opcoes: ['शोर से दूर ले जाकर उसे सहलाना।', 'हँसना और देखने के लिए एक और पटाख़ा जलाना।', 'उसे गाड़ी के ऊपर, बहुत ऊँचाई पर बिठा देना।'], correta: 0 },
        { situacao: 'Fygmo II गुच्छों के बीच गाड़ी पर चढ़ना चाहता है।', opcoes: ['उसे गाड़ी पर चढ़ाने के लिए हल्का-सा धक्का देना।', 'चलती गाड़ी पर उसे अकेले चढ़ने देना।', 'उसे गाड़ी के साथ-साथ पैदल चलने का न्योता देना।'], correta: 2 }
      ],
      cortejoVitoria: 'बढ़िया! गाड़ी अपने रास्ते चली गई और कोई गड़बड़ नहीं हुई।',
      cortejoDerrota: 'इस बार शोभायात्रा थोड़ी गड़बड़ा गई, पर कल एक और गाड़ी गुज़रेगी।',
      mostoTitulo: 'नया अंगूर-रस',
      mostoJaFeitaHoje: 'आज नया अंगूर-रस चखा जा चुका है। कल दोना लूर्दिश और परोसेंगी!',
      mostoFalta: 'नया अंगूर-रस चखने के लिए 30 बूँदें चाहिए।',
      mostoSucesso: 'दोना लूर्दिश ने आपको नए अंगूर-रस का एक गिलास परोसा, मीठा और ताज़ा। त्योहार में आपकी शोहरत बढ़ी!',
      arraialTitulo: 'अराइयाल',
      arraialSubtitulo: 'Fygmo II आख़िर तक अराइयाल का मज़ा लेना चाहता है',
      arraialJaFeitaHoje: 'आज अराइयाल का मज़ा लिया जा चुका है। कल और संगीत होगा!',
      arraialCenas: [
        { situacao: 'अंगूर-तुड़ाई की रानी चुनी जा रही है और Fygmo II पाँच बार वोट देना चाहता है।', opcoes: ['चुपके से उसे चार पर्चियाँ और दे देना।', 'मतपेटी को अकॉर्डियन बजाने वाले के पीछे छिपा देना।', 'उससे कहना कि सबकी तरह हर किसी का एक ही वोट है।'], correta: 2 },
        { situacao: 'YoshiCat से अराइयाल के बीच में नाचने को कहा जाता है।', opcoes: ['टोपी से चेहरा ढककर मंच के पीछे भाग जाना।', 'हँसते हुए बाक़ी लोगों के साथ एक चक्कर नाचना।', 'मंच पर चढ़कर गायक से माइक्रोफ़ोन माँगना।'], correta: 1 },
        { situacao: 'रात ख़त्म हो रही है और Fygmo II घर नहीं जाना चाहता। अंगूर-बाग़ सबका इंतज़ार कर रहा है।', opcoes: ['उससे कल लौटने का वादा करना और घर जाना।', 'उसे सुबह होने तक अकेले नाचता छोड़ देना।', 'उससे कहना कि अंगूर-बाग़ एक हफ़्ता इंतज़ार कर सकता है।'], correta: 0 }
      ],
      arraialVitoria: 'क्या शाम थी! संगीत था, नाच था और अंगूर-तुड़ाई की रानी के लिए ख़ूब तालियाँ बजीं।',
      arraialDerrota: 'अराइयाल वैसा नहीं गुज़रा जैसी उम्मीद थी, पर कल और संगीत होगा।'
    },
    ind: {
      faixa: 'Ada Pesta Panen Anggur Palmela di Quinta! Pada awal September.',
      titulo: 'Pesta Panen Anggur Palmela',
      subtitulo: 'Arak-arakan, sari anggur baru, dan Arraial di Palmela. Bu Lurdes, si pemetik anggur, mengajakmu melihat pestanya.',
      diaGrandeAviso: 'Hari ini hari besar Pesta Panen Anggur! Hadiahnya dihitung dua kali lipat.',
      tarefaFeitaHoje: 'sudah dilakukan hari ini',
      modoTesteAviso: '(Mode uji: tidak ada yang tersimpan.)',
      btnCortejo: 'Melihat arak-arakan',
      btnMosto: 'Mencicipi sari anggur baru',
      btnArraial: 'Pergi ke Arraial',
      btnVoltar: 'Kembali',

      cortejoTitulo: 'Arak-arakan panen anggur',
      cortejoSubtitulo: 'Fygmo II mau melihat mobil hiasnya dari dekat',
      cortejoJaFeitaHoje: 'Hari ini kamu sudah melihat arak-arakan. Besok lewat mobil hias lain!',
      cortejoCenas: [
        { situacao: 'Mobil hias berhiaskan tandan anggur lewat pelan-pelan dan Fygmo II mau mengambil satu tandan.', opcoes: ['Mengambilkan satu tandan untuknya, diam-diam.', 'Meminta satu tandan kepada pengemudinya, sambil tersenyum.', 'Membiarkannya memanjat roda supaya sampai ke sana.'], correta: 1 },
        { situacao: 'Kembang api meledak di udara dan Chizo ketakutan.', opcoes: ['Mengelusnya, jauh dari keributan.', 'Tertawa dan menyalakan kembang api lagi, coba-coba.', 'Menaruhnya di atas mobil hias, tinggi-tinggi.'], correta: 0 },
        { situacao: 'Fygmo II mau naik ke mobil hias, di tengah tandan-tandan anggur.', opcoes: ['Mendorongnya sedikit ke atas mobil hias.', 'Membiarkannya naik sendiri saat mobil hias berjalan.', 'Mengajaknya ikut berjalan kaki, di samping mobil hias.'], correta: 2 }
      ],
      cortejoVitoria: 'Bagus! Mobil hias meneruskan perjalanannya dan tidak ada yang kerepotan.',
      cortejoDerrota: 'Kali ini arak-arakannya agak kacau, tapi besok lewat mobil hias lain.',

      mostoTitulo: 'Sari anggur baru',
      mostoJaFeitaHoje: 'Hari ini kamu sudah mencicipi sari anggur baru. Besok Bu Lurdes menuangkan lagi!',
      mostoFalta: 'Kamu perlu 30 Tetes untuk mencicipi sari anggur baru.',
      mostoSucesso: 'Bu Lurdes menuangkan segelas sari anggur baru untukmu, manis dan segar. Namamu makin terkenal di pesta!',

      arraialTitulo: 'Arraial',
      arraialSubtitulo: 'Fygmo II mau menikmati Arraial sampai selesai',
      arraialJaFeitaHoje: 'Hari ini kamu sudah pergi ke Arraial. Besok ada musik lagi!',
      arraialCenas: [
        { situacao: 'Ratu Panen Anggur sedang dipilih dan Fygmo II mau memberi suara lima kali.', opcoes: ['Menyelipkan empat kertas suara lagi kepadanya diam-diam.', 'Menyembunyikan kotak suara di belakang pemain akordeon.', 'Bilang kepadanya bahwa semua orang cuma punya satu suara.'], correta: 2 },
        { situacao: 'YoshiCat diminta berdansa di tengah Arraial.', opcoes: ['Kabur ke belakang panggung, menutupi wajah dengan topi.', 'Berdansa satu putaran bersama yang lain, sambil tertawa.', 'Naik ke panggung dan meminta mikrofon dari penyanyinya.'], correta: 1 },
        { situacao: 'Malam sudah hampir habis dan Fygmo II tidak mau pulang. Kebun anggur menunggu semua orang.', opcoes: ['Berjanji kembali besok dan pulang.', 'Membiarkannya berdansa sendirian sampai pagi.', 'Bilang kepadanya bahwa kebun anggur bisa menunggu seminggu.'], correta: 0 }
      ],
      arraialVitoria: 'Malam yang meriah! Ada musik, dansa, dan Ratu Panen Anggur disambut tepuk tangan.',
      arraialDerrota: 'Arraial tidak berjalan seperti harapanmu, tapi besok ada musik lagi.'
    },
    ar: {
      faixa: 'إنه عيد القطاف في بالميلا في المزرعة! في بداية سبتمبر.',
      titulo: 'عيد القطاف في بالميلا',
      subtitulo: 'موكب وعصير جديد وأرايال في بالميلا. السيدة لورديش، قاطفة العنب، تأخذك لرؤية الاحتفال.',
      diaGrandeAviso: 'اليوم اليوم الكبير لعيد القطاف! الجوائز مضاعفة.',
      tarefaFeitaHoje: 'تمت اليوم',
      modoTesteAviso: '(وضع التجربة: لم يحفظ شيء.)',
      btnCortejo: 'مشاهدة الموكب',
      btnMosto: 'تذوق العصير الجديد',
      btnArraial: 'الذهاب إلى الأرايال',
      btnVoltar: 'رجوع',
      cortejoTitulo: 'موكب القطاف',
      cortejoSubtitulo: 'Fygmo II يريد رؤية العربة عن قرب',
      cortejoJaFeitaHoje: 'شاهدت الموكب اليوم. غدا تمر عربة أخرى!',
      cortejoCenas: [
        { situacao: 'العربة المزينة بالعناقيد تمر ببطء، وFygmo II يريد أن يقطف عنقودا.', opcoes: ['قطف عنقود له، دون أن يرى أحد.', 'طلب عنقود من السائق، بابتسامة.', 'تركه يتسلق العجلة ليصل إليه.'], correta: 1 },
        { situacao: 'تنفجر الألعاب النارية في السماء ويفزع Chizo.', opcoes: ['مداعبته، بعيدا عن الضجيج.', 'الضحك وإشعال لعبة نارية أخرى، للتجربة.', 'وضعه فوق العربة، في الأعلى.'], correta: 0 },
        { situacao: 'يريد Fygmo II الصعود إلى العربة، وسط العناقيد.', opcoes: ['دفعه دفعة صغيرة إلى أعلى العربة.', 'تركه يصعد وحده والعربة تسير.', 'دعوته إلى المشي بجانب العربة.'], correta: 2 }
      ],
      cortejoVitoria: 'أحسنت! تابعت العربة طريقها ولم يرتبك أحد.',
      cortejoDerrota: 'هذه المرة ارتبك الموكب قليلا، لكن غدا تمر عربة أخرى.',
      mostoTitulo: 'العصير الجديد',
      mostoJaFeitaHoje: 'تذوقت العصير الجديد اليوم. غدا تقدم السيدة لورديش المزيد!',
      mostoFalta: 'يلزم 30 من القطرات لتذوق العصير الجديد.',
      mostoSucesso: 'قدمت لك السيدة لورديش كأسا من العصير الجديد، حلوا وباردا. ارتفعت شهرتك في الاحتفال!',
      arraialTitulo: 'الأرايال',
      arraialSubtitulo: 'Fygmo II يريد الاستمتاع بالأرايال حتى النهاية',
      arraialJaFeitaHoje: 'ذهبت إلى الأرايال اليوم. غدا موسيقى أخرى!',
      arraialCenas: [
        { situacao: 'تنتخب ملكة القطاف، وFygmo II يريد أن يصوت خمس مرات.', opcoes: ['تمرير أربع أوراق أخرى له خفية.', 'إخفاء صندوق الاقتراع خلف عازف الأكورديون.', 'القول له إن لكل واحد صوتا واحدا، مثل الجميع.'], correta: 2 },
        { situacao: 'يطلبون من YoshiCat أن يرقص وسط الأرايال.', opcoes: ['الهرب إلى ما وراء المسرح، والقبعة على الوجه.', 'الرقص جولة مع الآخرين، بضحك.', 'الصعود إلى المسرح وطلب الميكروفون من المغني.'], correta: 1 },
        { situacao: 'إنها نهاية السهرة وFygmo II لا يريد المغادرة. الكرم ينتظر الجميع.', opcoes: ['وعده بالعودة غدا والذهاب إلى البيت.', 'تركه يرقص وحده حتى الصباح.', 'القول له إن الكرم يمكنه الانتظار أسبوعا.'], correta: 0 }
      ],
      arraialVitoria: 'يا لها من سهرة! كانت هناك موسيقى ورقص، وصفق الجميع لملكة القطاف.',
      arraialDerrota: 'لم يسر الأرايال كما كان متوقعا، لكن غدا موسيقى أخرى.'
    }
  }
};

function fStr(festaId) {
  const dict = FESTAS_STRINGS[festaId];
  const textos = (dict && (dict[currentLang] || dict.pt)) || {};
  // Em árabe, os nomes latinos (YoshiCat, Fygmo II...) isolados com FSI/PDI (ver textoParaMostrar em js/i18n.js).
  return typeof textoParaMostrar === 'function' ? textoParaMostrar(textos) : textos;
}

// -----------------------------------------------------------------
// FAIXA NO ECRÃ DA QUINTA (ver goTo() em js/main.js)
// -----------------------------------------------------------------

function atualizarFaixaFesta() {
  const el = document.getElementById('festa-faixa');
  if (!el) return;
  const festa = festaAtual();
  // A faixa só aparece a partir do Nível 4 para jogadores novos (ver
  // ecraDesbloqueado() em js/niveis.js); jogadores antigos (ver
  // state.acesso.jogadorAntigo em js/state.js) veem-na sempre.
  if (!festa || (typeof ecraDesbloqueado === 'function' && !ecraDesbloqueado('festa'))) {
    el.style.display = 'none';
    el.textContent = '';
    return;
  }
  el.style.display = 'block';
  el.textContent = fStr(festa.id).faixa;
}

// -----------------------------------------------------------------
// ECRÃ DA FESTA
// -----------------------------------------------------------------

let festaMensagemAtual = '';
let festaNovaEntrada = null;

// ---------------------------------------------------------------------
// SONS DE SÃO MARTINHO (ficheiros de assets/sons, mono 64 kbps; só as castanhas e a Prova, que são do São Martinho):
//   fogueira      ambiente em ciclo (24 s) na cena das castanhas, a 0,35 com fade (um nível médio perto da chuva e dos grilos:
//                 -40 dB); pára ao responder (resultado), ao voltar ao menu da festa e ao sair do ecrã (goTo pára o ambiente)
//   assobio       0,7: nas castanhas ganhas em que a opção certa é assobiar (a 2.ª e a 4.ª cenas, nas 3 línguas: "Chamar o Chizo
//                 com um assobio", "Assobiar alto para acordar o Chizo"); o Chizo ladra a seguir, só quando o assobio acaba
//   tilintar      0,6: a Prova do Vinho Novo, só com vinho na Cave ("copo na mão")
// Nas outras cenas ganhas o Chizo ladra logo (castanhasVitoria). Falhar fica em silêncio. Se o "ding" do objetivo do dia vai
// tocar, só ele toca (festaSomTarefa). Os ficheiros curtos são pedidos ao entrar na festa.
// ---------------------------------------------------------------------
const FESTA_SONS = {
  fogueira: { ficheiro: 'assets/sons/fogueira.mp3', volume: 0.35, fade: { entrarS: 1.5, sairS: 1.0 } },
  assobio: { ficheiro: 'assets/sons/assobio_chizo.mp3', volume: 0.7 },
  tilintar: { ficheiro: 'assets/sons/tilintar_copos.mp3', volume: 0.6 },
  // Índices (0 a 3) das cenas das castanhas cuja opção CERTA é assobiar; iguais em PT, EN e ES (o teste confere pelo texto).
  assobioCenas: [1, 3]
};

function festaEcraAtivo() {
  const ativo = document.querySelector('.screen.active');
  return !ativo || ativo.id === 'screen-festa'; // sem ecrã conhecido, conta como ativo
}

// O Chizo ladra a seguir ao assobio, quando este acaba (nunca por cima); se entretanto se saiu do ecrã da festa, não ladra.
function festaLadrarSeAindaAqui() {
  if (festaEcraAtivo() && typeof tocarSomChizoLadrar === 'function') tocarSomChizoLadrar();
}

// O som de uma cena das castanhas ganha: assobio e depois o ladrar (cenas de assobiar), ou só o ladrar.
function festaSomCastanhasVitoria(cenaIndex) {
  if (FESTA_SONS.assobioCenas.indexOf(cenaIndex) !== -1 && typeof tocarSomFicheiro === 'function') {
    tocarSomFicheiro(FESTA_SONS.assobio.ficheiro, FESTA_SONS.assobio.volume, festaLadrarSeAindaAqui);
  } else if (typeof tocarSomChizoLadrar === 'function') {
    tocarSomChizoLadrar();
  }
}

function festaSomProva() {
  if (typeof tocarSomFicheiro !== 'function') return;
  tocarSomFicheiro(FESTA_SONS.tilintar.ficheiro, FESTA_SONS.tilintar.volume);
}

function festaIniciarFogueira() {
  if (typeof iniciarSomAmbiente === 'function') iniciarSomAmbiente(FESTA_SONS.fogueira.ficheiro, FESTA_SONS.fogueira.volume, FESTA_SONS.fogueira.fade);
}

function festaPararFogueira() {
  if (typeof pararSomAmbiente === 'function') pararSomAmbiente();
}

// Ao entrar na festa de São Martinho, com o "Som" a poder tocar: pede já os 3 sons curtos (assobio, tilintar, ladrar).
function festaPreCarregarSons(festa) {
  if (!festa || festa.id !== 'saomartinho') return;
  if (typeof somPodeTocar !== 'function' || !somPodeTocar() || typeof somCarregarFicheiro !== 'function') return;
  [FESTA_SONS.assobio.ficheiro, FESTA_SONS.tilintar.ficheiro, typeof SOM_CHIZO_LADRAR === 'string' ? SOM_CHIZO_LADRAR : 'assets/sons/chizo_ladrar.mp3']
    .forEach(function (c) { somCarregarFicheiro(c); });
}

// Marca a tarefa da festa no objetivo do dia e dá o som da tarefa: um só, o "objetivoCumprido" (o "ding" do
// objetivo, se vai tocar, ou o da ação). Falhar uma cena (ok = false) cumpre o objetivo na mesma, mas sem som.
// tocarAcao (opcional): o som próprio da ação (as castanhas ganhas, a Prova), em vez do "ding" genérico, mas nunca por cima do "ding"
// do objetivo do dia, que tem prioridade.
// semObjetivo (opcional, o modo de teste sem gravar do Natal): só o som, sem marcar o objetivo do dia.
function festaSomTarefa(ok, tocarAcao, semObjetivo) {
  const ding = semObjetivo !== true && typeof marcarObjetivoCumprido === 'function' && marcarObjetivoCumprido('festa_tarefa', { semSom: !ok }) === true;
  if (!ok || ding) return;
  if (typeof tocarAcao === 'function') tocarAcao();
  else tocarSom('objetivoCumprido');
}

function botaoFesta(tarefa, label, feita, sufixoFeita) {
  return '<button class="btn-pill" data-acao="' + tarefa + '" ' + (feita ? 'disabled' : '') +
    ' onclick="iniciarTarefaFesta(\'' + tarefa + '\')"><span>' + label + '</span>' +
    (feita ? '<span class="cooldown-suffix"> (' + sufixoFeita + ')</span>' : '') +
    '</button>';
}

// Cartão pequeno do topo da Festa (título + subtítulo + avisos do
// dia grande / verão da festa, se houver).
function festaTopcardHtml(S, subtitulo, extraHtml) {
  return '<div class="topcard"><p class="mini-title">' + S.titulo + '</p><p class="mini-sub">' + subtitulo + '</p>' + (extraHtml || '') + '</div>';
}

function enterFesta() {
  festaMensagemAtual = '';
  festaNovaEntrada = null;
  const festa = festaAtual();
  if (festa && !festaModoTesteSemGravar(festa)) {
    if (festa.entradaEnciclopedia) {
      festaNovaEntrada = desbloquearEntradaEnciclopedia(festa.entradaEnciclopedia);
      if (festaNovaEntrada) saveState(state);
    }
  }
  renderFestaHub();
  festaPreCarregarSons(festa);
}

function renderFestaHub() {
  festaPararFogueira(); // voltar ao menu da festa: a fogueira das castanhas acaba
  const container = document.getElementById('festa-container');
  const festa = festaAtual();

  if (!festa) {
    // Segurança: só se chega aqui pela faixa da Quinta, que só aparece
    // com uma festa ativa. Volta à Quinta sem mostrar um ecrã vazio.
    goTo('quinta');
    return;
  }

  const S = fStr(festa.id);
  const diaGrande = estaNoDiaGrandeFesta(festa);
  const tempo = tempoAtual();
  const ehVerao = tempo.disponivel && tempo.ceu === 'sol';

  let avisos = '';
  if (diaGrande) avisos += '<p class="mini-sub">' + festaAvisoDiaGrande(festa, S) + '</p>';
  if (ehVerao && S.veraoAviso) avisos += '<p class="mini-sub">' + S.veraoAviso + '</p>';

  const botoesHtml = festaTarefas(festa).map(function (tarefa) {
    return botaoFesta(tarefa.id, S[tarefa.btn], festaJaFezTarefaHoje(festa.id, tarefa.id), S.tarefaFeitaHoje);
  }).join('');

  container.innerHTML =
    festaTopcardHtml(S, S.subtitulo, avisos) +
    construirFilaPastilhas('festa-pill-scroll', botoesHtml, 'vinha.verMaisTarefas');

  festaFundoQuer = null; // uma imagem de tarefa que acabe de carregar já não muda o fundo do menu (festaFundoTarefa)
  // Numa festa com menuComReserva (Reis), também a faixa e o dia grande esperam pela imagem e, se faltar, fica a de reserva.
  if (festa.menuComReserva === true) festaFundoTarefa(festa, diaGrande ? 'diaGrande' : 'faixa');
  else definirFundo('foto', diaGrande ? festa.imagens.diaGrande : festa.imagens.faixa);

  marcarPastilhaPrincipal(container);
  configurarFilaPastilhas('festa-pill-scroll');
  mostrarNovaEntrada(festaNovaEntrada);
  atualizarDialogo(festaMensagemAtual, 'YoshiCat');
}

function iniciarTarefaFesta(tarefa) {
  const festa = festaAtual();
  if (!festa) return;
  festaMensagemAtual = '';
  festaNovaEntrada = null;
  const cfg = festaTarefa(festa, tarefa);
  if (!cfg) return;
  const regra = FESTAS_REGRAS[cfg.regra];
  if (regra) regra(festa, cfg);
}

// As regras que o ecrã sabe executar (a "regra" de cada tarefa em FESTAS_CONFIG). Cada uma recebe (festa, tarefa).
const FESTAS_REGRAS = {
  cena_sorteada: function (festa) { iniciarCastanhas(festa); },
  jeropiga: function (festa) { fazerJeropiga(festa); },
  prova: function (festa) { provarVinhoNovo(festa); },
  oferta: function (festa, tarefa) { festaTarefaSimples(festa, tarefa); },
  gastar_gotas: function (festa, tarefa) { festaTarefaSimples(festa, tarefa); },
  cena_do_dia: function (festa, tarefa) { festaIniciarCenaDoDia(festa, tarefa); }
};

// -----------------------------------------------------------------
// TAREFA 1 — ASSAR CASTANHAS (reaproveita o mini-jogo do Proteger:
// uma cena com 3 opções, 1 correta)
// -----------------------------------------------------------------

let castanhasFestaAtual = null;
let castanhasCenaIndex = -1;

function iniciarCastanhas(festa) {
  if (festaJaFezTarefaHoje(festa.id, 'castanhas')) { renderFestaHub(); return; }
  castanhasFestaAtual = festa;
  const S = fStr(festa.id);
  castanhasCenaIndex = randInt(0, S.castanhasCenas.length - 1);
  const cena = S.castanhasCenas[castanhasCenaIndex];

  const container = document.getElementById('festa-container');
  container.innerHTML =
    '<div class="topcard"><p class="mini-title">' + S.castanhasTitulo + '</p><p class="mini-sub">' + S.castanhasSubtitulo + '</p></div>' +
    '<div class="action-panel"><div class="choice-stack">' +
    cena.opcoes.map(function (op, i) {
      return '<button type="button" class="btn-choice" onclick="responderCastanha(' + i + ')">' + op + '</button>';
    }).join('') +
    '</div></div>';

  definirFundo('foto', festa.imagens.castanhasRoubo);
  atualizarDialogo(cena.situacao, 'YoshiCat');
  festaIniciarFogueira(); // o Assador a crepitar, só durante a cena
}

function responderCastanha(i) {
  const festa = castanhasFestaAtual;
  const S = fStr(festa.id);
  const cena = S.castanhasCenas[castanhasCenaIndex];
  const venceu = i === cena.correta;

  festaRegistarTarefaHoje(festa.id, 'castanhas');
  festaSomTarefa(venceu, venceu ? function () { festaSomCastanhasVitoria(castanhasCenaIndex); } : null);

  const diaGrande = estaNoDiaGrandeFesta(festa);
  const tempo = tempoAtual();
  const ehVerao = tempo.disponivel && tempo.ceu === 'sol';
  const magustoDesbloqueado = desbloquearEntradaEnciclopedia('magusto');
  let mensagem;
  let fotoResultado;

  if (venceu) {
    const r = festaTarefa(festa, 'castanhas').premio;
    let uvasGanhas = randInt(r.uvasMin, r.uvasMax);
    let gotasGanhas = randInt(r.gotasMin, r.gotasMax);
    let repGanha = randInt(r.repMin, r.repMax);

    if (ehVerao) {
      uvasGanhas = Math.round(uvasGanhas * r.bonusVerao);
      gotasGanhas = Math.round(gotasGanhas * r.bonusVerao);
    }
    if (diaGrande) {
      uvasGanhas *= festa.recompensas.multiplicadorDiaGrande;
      gotasGanhas *= festa.recompensas.multiplicadorDiaGrande;
      repGanha *= festa.recompensas.multiplicadorDiaGrande;
    }

    state.uvas += uvasGanhas;
    state.gotas += gotasGanhas;
    state.reputacao += repGanha;

    mensagem = S.castanhasVitoria +
      ' (+' + uvasGanhas + ' ' + t('stat.uvas') + ', +' + gotasGanhas + ' ' + t('stat.gotas') + ', +' + repGanha + ' ' + t('stat.reputacao') + ')' +
      (ehVerao ? ' ' + S.veraoAviso + S.castanhasBonusVerao : '');
    // Chuva não muda nada (nem castigo, nem bónus) — só o sol dá o
    // bónus e a foto do "verão de São Martinho".
    fotoResultado = ehVerao ? festa.imagens.verao : festa.imagens.castanhasVitoria;
  } else {
    mensagem = S.castanhasDerrota;
    fotoResultado = festa.imagens.castanhasFuga;
  }

  saveState(state);
  updateStatsDisplays();
  mostrarResultadoCastanhas(mensagem, fotoResultado, magustoDesbloqueado);
}

function mostrarResultadoCastanhas(mensagem, foto, magustoDesbloqueado) {
  festaPararFogueira(); // o resultado final: a fogueira sai em fundo
  const container = document.getElementById('festa-container');
  const S = fStr(castanhasFestaAtual.id);
  container.innerHTML =
    '<div class="topcard"><p class="mini-title">' + S.castanhasTitulo + '</p></div>' +
    '<div class="action-panel"><button type="button" class="btn-pill pill-main pill-grande" onclick="renderFestaHub()">' + S.btnVoltar + '</button></div>';
  definirFundo('foto', foto);
  mostrarNovaEntrada(magustoDesbloqueado);
  atualizarDialogo(mensagem, 'YoshiCat');
}

// -----------------------------------------------------------------
// TAREFA 2 — FAZER JEROPIGA (na Adega, uma vez por dia)
// -----------------------------------------------------------------

function fazerJeropiga(festa) {
  const S = fStr(festa.id);
  const container = document.getElementById('festa-container');

  if (festaJaFezTarefaHoje(festa.id, 'jeropiga')) {
    festaMensagemAtual = S.jeropigaJaFeitaHoje;
    renderFestaHub();
    return;
  }

  const custo = festaTarefa(festa, 'jeropiga').premio;
  // Pede 1 aguardente: aceita Bagaceira OU Aguardente vínica e gasta primeiro a bagaceira (ver js/alambique.js).
  if (state.gotas < custo.custoGotas || !alambiqueTemParaJeropiga(state, custo.custoAguardente)) {
    festaMensagemAtual = S.jeropigaFalta;
    renderFestaHub();
    return;
  }

  state.gotas -= custo.custoGotas;
  alambiqueGastarParaJeropiga(state, custo.custoAguardente);
  state.garrafas += 1;
  const diaGrande = estaNoDiaGrandeFesta(festa);
  const repGanha = custo.reputacao * (diaGrande ? festa.recompensas.multiplicadorDiaGrande : 1);
  state.reputacao += repGanha;
  state.ultimaGarrafaData = dataNeutraDeHoje(); // data neutra AAAA-MM-DD; formata-se ao mostrar (dataGarrafaTexto(), js/perfil.js)
  state.adega.historico.push({ data: state.ultimaGarrafaData, estacao: estacaoAtual(), diasDescanso: 0, festa: festa.id });
  festaRegistarTarefaHoje(festa.id, 'jeropiga');
  festaSomTarefa(true);

  const novaEntrada = desbloquearEntradaEnciclopedia('jeropiga');

  saveState(state);
  updateStatsDisplays();

  container.innerHTML =
    '<div class="topcard"><p class="mini-title">' + S.jeropigaTitulo + '</p></div>' +
    '<div class="action-panel"><button type="button" class="btn-pill pill-main pill-grande" onclick="renderFestaHub()">' + S.btnVoltar + '</button></div>';
  definirFundo('foto', festa.imagens.jeropiga);
  mostrarNovaEntrada(novaEntrada);
  atualizarDialogo(S.jeropigaSucesso + ' (+1 ' + t('stat.garrafas') + ', +' + repGanha + ' ' + t('stat.reputacao') + ')', 'YoshiCat');
}

// -----------------------------------------------------------------
// TAREFA 3 — PROVAR O VINHO NOVO (na Cave, uma vez por dia)
// -----------------------------------------------------------------

function provarVinhoNovo(festa) {
  const S = fStr(festa.id);
  const container = document.getElementById('festa-container');

  if (festaJaFezTarefaHoje(festa.id, 'prova')) {
    festaMensagemAtual = S.provaJaFeitaHoje;
    renderFestaHub();
    return;
  }

  if (!state.adega.lote) {
    festaMensagemAtual = S.provaSemVinho;
    renderFestaHub();
    return;
  }

  festaRegistarTarefaHoje(festa.id, 'prova');
  festaSomTarefa(true, festaSomProva); // o tilintar (só com vinho na Cave, já verificado acima), em vez do "ding" genérico
  const diaGrande = estaNoDiaGrandeFesta(festa);
  const repGanha = festaTarefa(festa, 'prova').premio.reputacao * (diaGrande ? festa.recompensas.multiplicadorDiaGrande : 1);
  state.reputacao += repGanha;

  saveState(state);
  updateStatsDisplays();

  container.innerHTML =
    '<div class="topcard"><p class="mini-title">' + S.provaTitulo + '</p></div>' +
    '<div class="action-panel"><button type="button" class="btn-pill pill-main pill-grande" onclick="renderFestaHub()">' + S.btnVoltar + '</button></div>';
  definirFundo('foto', festa.imagens.prova);
  atualizarDialogo(S.provaComVinho + ' (+' + repGanha + ' ' + t('stat.reputacao') + ')', 'YoshiCat');
}

// -----------------------------------------------------------------
// TAREFAS DE REPUTAÇÃO (Natal): a consoada, os doces e o bolo-rei.
// As contas são as regras puras de cima (festaResolverTarefa); aqui só se
// mostra o ecrã e se grava UMA vez. Textos: S[tarefa.id + 'Titulo'], etc.
// -----------------------------------------------------------------

function festaMostrarResultado(festa, tarefa, mensagem, foto, novaEntrada) {
  const S = fStr(festa.id);
  const container = document.getElementById('festa-container');
  container.innerHTML =
    '<div class="topcard"><p class="mini-title">' + S[tarefa.id + 'Titulo'] + '</p></div>' +
    '<div class="action-panel"><button type="button" class="btn-pill pill-main pill-grande" onclick="renderFestaHub()">' + S.btnVoltar + '</button></div>';
  if (foto) definirFundo('foto', foto);
  if (novaEntrada) mostrarNovaEntrada(novaEntrada); // mesmo aviso de entrada nova das outras festas
  atualizarDialogo(mensagem, 'YoshiCat');
}

// MODO DE TESTE SEM GRAVAR (só nas festas com modoTesteSemGravar: true, hoje o Natal): com ?festa= no
// endereço, ou outro parâmetro de teste do jogo (visitaEmModoTeste, js/visitas.js), a tarefa resolve-se
// numa CÓPIA do estado: mostra a cena, o resultado e o prémio, mas o state, a gravação, o objetivo do dia
// e a Enciclopédia ficam como estavam (por isso a tarefa pode repetir-se). As outras festas não mudam.
function festaModoTesteSemGravar(festa) {
  if (!festa || festa.modoTesteSemGravar !== true) return false;
  if (festaForcadaNoEndereco()) return true;
  try { return typeof visitaEmModoTeste === 'function' && visitaEmModoTeste() === true; } catch (e) { return false; }
}

// O estado onde a tarefa se resolve: o verdadeiro, ou uma cópia em modo de teste sem gravar (na cópia, a
// tarefa conta como ainda não feita hoje, para se poder ver outra vez).
function festaEstadoDaTarefa(festa, tarefa) {
  if (!festaModoTesteSemGravar(festa)) return state;
  const copia = JSON.parse(JSON.stringify(state));
  delete festasTarefasDia(copia)[chaveTarefaFesta(festa.id, tarefa.id)];
  return copia;
}

// Depois de uma tarefa feita: grava, mostra os números e conta para o objetivo do dia (com o som). Em modo
// de teste sem gravar, só o som da ação (sem objetivo nem gravação) e o aviso no fim da mensagem.
function festaConcluirTarefa(festa, ok, mensagem) {
  const S = fStr(festa.id);
  const teste = festaModoTesteSemGravar(festa);
  festaSomTarefa(ok, null, teste);
  if (teste) return S.modoTesteAviso ? mensagem + ' ' + S.modoTesteAviso : mensagem;
  saveState(state);
  updateStatsDisplays();
  return mensagem;
}

// IMAGEM DE CADA TAREFA. Com imagens.reserva, a imagem própria da tarefa (imagens[tarefaId]) só aparece
// depois de se saber que existe: primeiro mostra-se a de reserva e pede-se a própria num Image; se carregar
// (e o jogador ainda estiver no ecrã da festa, na mesma tarefa), passa a ser o fundo; se falhar (ficheiro em
// falta), fica a de reserva. O resultado fica lembrado por caminho, para não piscar nem pedir outra vez.
// Sem imagens.reserva (Carnaval, Páscoa), é a imagem da tarefa tal e qual, como sempre.
const festaImagensVistas = {}; // caminho -> 'ok' | 'falta' | 'a_ver'
let festaFundoQuer = null; // a imagem própria que o ecrã da festa quer agora (null no menu da festa)

function festaFundoTarefa(festa, tarefaId) {
  const imagens = (festa && festa.imagens) || {};
  const propria = imagens[tarefaId];
  const reserva = imagens.reserva;
  festaFundoQuer = null;
  if (!reserva || !propria || propria === reserva) { definirFundo('foto', propria || reserva || imagens.faixa); return; }
  festaFundoQuer = propria;
  if (festaImagensVistas[propria] === 'ok') { definirFundo('foto', propria); return; }
  definirFundo('foto', reserva);
  if (festaImagensVistas[propria]) return; // em falta, ou já a ser pedida
  let img = null;
  try { img = typeof Image === 'function' ? new Image() : null; } catch (e) { img = null; }
  if (!img) return;
  festaImagensVistas[propria] = 'a_ver';
  img.onload = function () {
    festaImagensVistas[propria] = 'ok';
    if (festaFundoQuer === propria && festaEcraAtivo()) definirFundo('foto', propria);
  };
  img.onerror = function () { festaImagensVistas[propria] = 'falta'; };
  img.src = propria;
}

// Consoada antiga e Doces (gastar_gotas, oferta): um toque, resolve e grava.
function festaTarefaSimples(festa, tarefa) {
  const S = fStr(festa.id);
  const r = festaResolverTarefa(festaEstadoDaTarefa(festa, tarefa), festa, tarefa, diaLisboaDeHoje(), { diaGrande: estaNoDiaGrandeFesta(festa) });
  if (!r.ok) {
    if (r.motivo === 'ja_hoje') festaMensagemAtual = S[tarefa.id + 'JaFeitaHoje'];
    else if (r.motivo === 'faltam_gotas') festaMensagemAtual = S[tarefa.id + 'Falta'];
    renderFestaHub();
    return;
  }
  const mensagem = festaConcluirTarefa(festa, true,
    S[tarefa.id + 'Sucesso'] + ' (' + (r.gotasGastas ? '-' + r.gotasGastas + ' ' + t('stat.gotas') + ', ' : '') + '+' + r.rep + ' ' + t('stat.reputacao') + ')');
  festaMostrarResultado(festa, tarefa, mensagem, null);
  festaFundoTarefa(festa, tarefa.id);
}

// Consoada e bolo-rei (cena_do_dia): a cena e a opção certa são fixas por dia (sem sorteio, ver festaCenaIndice).
let festaCenaAtual = null; // { festa, tarefa, cena } enquanto a cena espera resposta

function festaIniciarCenaDoDia(festa, tarefa) {
  if (!festaModoTesteSemGravar(festa) && festaJaFezTarefaHoje(festa.id, tarefa.id)) { renderFestaHub(); return; }
  const S = fStr(festa.id);
  const cenas = S[tarefa.id + 'Cenas'];
  const cena = cenas[festaCenaIndice(festa, tarefa, diaLisboaDeHoje(), cenas.length)];
  festaCenaAtual = { festa: festa, tarefa: tarefa, cena: cena };

  const container = document.getElementById('festa-container');
  container.innerHTML =
    '<div class="topcard"><p class="mini-title">' + S[tarefa.id + 'Titulo'] + '</p><p class="mini-sub">' + S[tarefa.id + 'Subtitulo'] + '</p></div>' +
    '<div class="action-panel"><div class="choice-stack">' +
    cena.opcoes.map(function (op, i) {
      return '<button type="button" class="btn-choice" onclick="festaResponderCenaDoDia(' + i + ')">' + op + '</button>';
    }).join('') +
    '</div></div>';
  festaFundoTarefa(festa, tarefa.id);
  atualizarDialogo(cena.situacao, 'YoshiCat');
}

function festaResponderCenaDoDia(i) {
  const atual = festaCenaAtual;
  if (!atual) return; // toque duplo ou cena já respondida
  festaCenaAtual = null;
  const festa = atual.festa;
  const tarefa = atual.tarefa;
  const S = fStr(festa.id);
  const teste = festaModoTesteSemGravar(festa);
  const r = festaResolverTarefa(festaEstadoDaTarefa(festa, tarefa), festa, tarefa, diaLisboaDeHoje(), { diaGrande: estaNoDiaGrandeFesta(festa), venceu: i === atual.cena.correta });
  if (!r.ok) { renderFestaHub(); return; }
  const novaEntrada = !teste && tarefa.entradaEnciclopedia ? desbloquearEntradaEnciclopedia(tarefa.entradaEnciclopedia) : null;
  const mensagem = festaConcluirTarefa(festa, r.venceu,
    r.venceu ? S[tarefa.id + 'Vitoria'] + ' (+' + r.rep + ' ' + t('stat.reputacao') + ')' : S[tarefa.id + 'Derrota']);
  festaMostrarResultado(festa, tarefa, mensagem, null, novaEntrada);
  festaFundoTarefa(festa, tarefa.id);
}
