// ---------------------------------------------------------------------
// CAPÍTULOS DA QUINTA — motor (sem nada visível no ecrã).
//
// Um capítulo por nível (1 a 10), escritos como DADOS em CAPITULOS_CONFIG
// (estilo FESTAS_CONFIG em js/festas.js). Cada capítulo tem um critério
// verificável só com contadores que já existem no estado (ver
// js/state.js). Os capítulos nunca travam a subida de nível: os níveis
// continuam só pela Reputação (ver js/niveis.js).
//
// Este ficheiro tem: os dados, um leitor de critérios, a avaliação
// SILENCIOSA (migração única) e a CELEBRAÇÃO de cada capítulo cumprido
// (uma só vez, um por visita à Quinta). Sem selos, Reputação nem trancas.
//
// "criterio" é uma LISTA de alternativas: basta uma ser verdadeira. Cada
// alternativa é { tipo, caminho, alvo[, campo] }:
//   numero         — o campo numérico em "caminho" é >= alvo
//   booleano       — o campo em "caminho" é true
//   contarChaves   — o objeto em "caminho" tem pelo menos "alvo" chaves
//   temChaves      — o objeto em "caminho" tem TODAS as chaves da lista "chaves"
//                    (cada uma com valor numérico maior que 0); total = nº de chaves
//   temIds         — a lista (array) em "caminho" tem TODOS os ids da lista "ids" (ex.: caminho
//                    'encyclopedia.unlocked' e os ids de 3 entradas da Enciclopédia); total = nº de ids
//   contarLista    — a lista em "caminho" tem pelo menos "alvo" elementos
//   algumaEntrada  — alguma entrada da lista em "caminho" tem campo >= alvo
//   coresColecao   — número de cores (jovem, dourado, ambar, cobre) já feitas
//                    na Coleção, por colecaoCoresFeitas() (js/garrafa.js);
//                    não usa "caminho"; alvo 4 = as quatro
// "alvo" pode ser um número ou o nome de um alvo calculado (ver
// capitulosResolverAlvo()).
//
// "falante" (opcional) é quem diz a conclusão no balão: um nome de
// PERSONAGENS_CARAS (js/personagens.js). Sem ele fala o YoshiCat.
// ---------------------------------------------------------------------

const CAPITULOS_CONFIG = [
  { id: 'cap1', nivel: 1, criterio: [{ tipo: 'contarChaves', caminho: 'vinha.primeirosPassos', alvo: 4 }] },
  {
    id: 'cap2',
    nivel: 2,
    criterio: [
      { tipo: 'booleano', caminho: 'vinha.primeirosPassos.colher' },
      { tipo: 'numero', caminho: 'garrafas', alvo: 1 }
    ]
  },
  { id: 'cap3', nivel: 3, criterio: [{ tipo: 'numero', caminho: 'garrafas', alvo: 1 }] },
  { id: 'cap4', nivel: 4, criterio: [{ tipo: 'contarLista', caminho: 'encyclopedia.unlocked', alvo: 6 }] },
  { id: 'cap5', nivel: 5, falante: 'Chizo', criterio: [{ tipo: 'algumaEntrada', caminho: 'adega.historico', campo: 'diasDescanso', alvo: 3 }] },
  { id: 'cap6', nivel: 6, criterio: [{ tipo: 'coresColecao', alvo: 4 }] },
  // Nível 7: ter recebido os 3 bens de origem (queijo, sal e mel; state.despensa.recebidos tem uma chave por bem, só criada na 1.ª
  // troca). Pelos ids, não pela contagem: um bem novo na Estrada não substitui nenhum destes.
  { id: 'cap7', nivel: 7, criterio: [{ tipo: 'temChaves', caminho: 'despensa.recebidos', chaves: ['queijo_azeitao', 'sal_sado', 'mel_sesimbra'] }] },
  // Nível 8: pisar as uvas no Lagar em 3 dias diferentes (state.lagar.dias, ver js/lagar.js).
  { id: 'cap8', nivel: 8, criterio: [{ tipo: 'numero', caminho: 'lagar.dias', alvo: 3 }] },
  // Nível 9: provar na Câmara em 3 dias diferentes (state.camara.dias, ver js/camara.js).
  { id: 'cap9', nivel: 9, criterio: [{ tipo: 'numero', caminho: 'camara.dias', alvo: 3 }] },
  // Nível 10: brindar com o Moscatel Roxo em 3 dias diferentes (state.roxo.dias, ver js/roxo.js).
  { id: 'cap10', nivel: 10, criterio: [{ tipo: 'numero', caminho: 'roxo.dias', alvo: 3 }] }
];

// Alvos que não são um número fixo. "totalEnciclopedia" lê o tamanho da
// Enciclopédia (js/explorar.js), para continuar certo se entrarem entradas
// novas (já nenhum capítulo o usa; fica disponível).
function capitulosResolverAlvo(alvo) {
  if (typeof alvo === 'number') return alvo;
  if (alvo === 'totalEnciclopedia') {
    if (typeof ENCYCLOPEDIA_ENTRIES === 'undefined' || !ENCYCLOPEDIA_ENTRIES.pt) return Infinity;
    return typeof encyclopediaEntriesDe === 'function' ? encyclopediaEntriesDe('pt').length : ENCYCLOPEDIA_ENTRIES.pt.length;
  }
  return Infinity;
}

function capitulosValorNoEstado(caminho) {
  let v = state;
  const partes = caminho.split('.');
  for (let i = 0; i < partes.length; i++) {
    if (v === null || v === undefined) return undefined;
    v = v[partes[i]];
  }
  return v;
}

// temIds: a lista de ids do critério sem repetições. Se "ids" não for uma lista de textos não vazios devolve [] (e o
// critério nunca se cumpre, como um temChaves sem chaves).
function capitulosIdsDoCriterio(c) {
  if (c.tipo !== 'temIds' || !Array.isArray(c.ids)) return [];
  if (!c.ids.every(function (id) { return typeof id === 'string' && id !== ''; })) return [];
  return c.ids.filter(function (id, i) { return c.ids.indexOf(id) === i; });
}

// Lê UMA alternativa. Devolve { atual, total, cumprido }.
function capitulosLerAlternativa(c) {
  const valor = c.caminho ? capitulosValorNoEstado(c.caminho) : undefined;
  // temChaves e temIds: o total é o tamanho da lista (lista vazia ou inválida nunca se cumpre).
  const idsDoCriterio = capitulosIdsDoCriterio(c);
  const total = c.tipo === 'booleano' ? 1
    : c.tipo === 'temChaves' ? (Array.isArray(c.chaves) && c.chaves.length > 0 ? c.chaves.length : Infinity)
    : c.tipo === 'temIds' ? (idsDoCriterio.length > 0 ? idsDoCriterio.length : Infinity)
    : capitulosResolverAlvo(c.alvo);
  let atual = 0;

  if (c.tipo === 'numero') {
    atual = typeof valor === 'number' ? valor : 0;
  } else if (c.tipo === 'booleano') {
    atual = valor === true ? 1 : 0;
  } else if (c.tipo === 'contarChaves') {
    atual = (valor && typeof valor === 'object') ? Object.keys(valor).length : 0;
  } else if (c.tipo === 'temChaves') {
    if (valor && typeof valor === 'object' && Array.isArray(c.chaves)) {
      atual = c.chaves.filter(function (k) {
        return Object.prototype.hasOwnProperty.call(valor, k) && typeof valor[k] === 'number' && valor[k] > 0;
      }).length;
    }
  } else if (c.tipo === 'temIds') {
    // Cumprido só com TODOS os ids na lista que está no caminho (ex.: encyclopedia.unlocked). Caminho em falta ou que
    // não é uma lista = 0, sem erro.
    if (Array.isArray(valor)) atual = idsDoCriterio.filter(function (id) { return valor.indexOf(id) !== -1; }).length;
  } else if (c.tipo === 'contarLista') {
    atual = Array.isArray(valor) ? valor.length : 0;
  } else if (c.tipo === 'coresColecao') {
    // Com a nota a null (ainda não se chegou ao nível 6) não há cores: 0.
    const cores = typeof colecaoCoresFeitas === 'function' ? colecaoCoresFeitas(state) : {};
    atual = Object.keys(cores).filter(function (k) { return cores[k] === true; }).length;
  } else if (c.tipo === 'algumaEntrada') {
    const lista = Array.isArray(valor) ? valor : [];
    lista.forEach(function (e) {
      if (e && typeof e[c.campo] === 'number' && e[c.campo] > atual) atual = e[c.campo];
    });
  }

  return { atual: Math.min(atual, total), total: total, cumprido: atual >= total };
}

// Lê um capítulo: cumprido se QUALQUER alternativa for verdadeira; senão
// devolve a alternativa mais adiantada (para uma barra de progresso).
function capitulosLerCriterio(capitulo) {
  let melhor = null;
  for (let i = 0; i < capitulo.criterio.length; i++) {
    const r = capitulosLerAlternativa(capitulo.criterio[i]);
    if (r.cumprido) return r;
    if (!melhor || (r.atual / r.total) > (melhor.atual / melhor.total)) melhor = r;
  }
  return melhor || { atual: 0, total: 1, cumprido: false };
}

// AVALIAÇÃO SILENCIOSA — corre uma só vez por jogo (enquanto
// state.capitulos.iniciado for false): todo o capítulo cujo critério já
// é verdadeiro fica em concluidos, SEM balão, vibração nem selo, e sem
// olhar ao nível. Depois fica iniciado = true. Só mexe no estado em
// memória: não grava nada (o saveState() da 1.ª ação real leva tudo).
// Chamada ao abrir o jogo (no fim deste ficheiro) e outra vez depois de
// a nuvem do Telegram ser juntada (ver nuvemSincronizarAoAbrir() em
// js/nuvem.js), porque a cópia da nuvem pode ser antiga e não trazer
// "capitulos".
function capitulosAvaliarEmSilencio() {
  if (!state.capitulos || typeof state.capitulos !== 'object') state.capitulos = { iniciado: false, concluidos: {}, celebrados: {}, celebradosMigrado: false };
  const cap = state.capitulos;
  if (!cap.concluidos || typeof cap.concluidos !== 'object') cap.concluidos = {};
  if (!cap.celebrados || typeof cap.celebrados !== 'object') cap.celebrados = {};
  if (cap.iniciado && cap.celebradosMigrado) return;

  // Migração única: o que já está cumprido conta como concluído E
  // celebrado (sem balão). "celebradosMigrado" é a marca de que isto já
  // correu; depois disso nunca mais se marca em silêncio.
  CAPITULOS_CONFIG.forEach(function (c) {
    if (cap.concluidos[c.id] === true || capitulosLerCriterio(c).cumprido) {
      cap.concluidos[c.id] = true;
      cap.celebrados[c.id] = true;
    }
  });
  cap.iniciado = true;
  cap.celebradosMigrado = true;
}

// -----------------------------------------------------------------
// TEXTOS DOS CAPÍTULOS (só o título e o objetivo de cada um) e cartão
// do capítulo atual no ecrã da Quinta (ver #capitulo-container em
// index.html). "ui" tem os textos soltos do cartão.
// -----------------------------------------------------------------

const CAPITULOS_STRINGS = {
  pt: {
    ui: { rotulo: 'Capítulo', proximo: 'Próximo capítulo no Nível {n}', todos: 'Todos os capítulos de agora cumpridos. Vêm aí mais!' },
    cap1: { titulo: 'Devolver a vida à Vinha', objetivo: 'Faz 4 tarefas diferentes na Vinha.' },
    cap2: { titulo: 'Guardiões da Colheita', objetivo: 'Faz a 1.ª colheita.' },
    cap3: { titulo: 'O primeiro Moscatel', objetivo: 'Faz a primeira garrafa.' },
    cap4: { titulo: 'O convite da vila', objetivo: 'Descobre 6 entradas da Enciclopédia.' },
    cap5: { titulo: 'O que descansa mais tempo', objetivo: 'Deixa uma garrafa descansar na Cave até ficar Âmbar.' },
    cap6: { titulo: 'A Coleção', objetivo: 'Junta à tua Coleção uma garrafa de cada cor: jovem, dourada, âmbar e cobre.' },
    cap7: { titulo: 'Vizinhos à porta', objetivo: 'Troca uvas com os vizinhos e guarda na Despensa o queijo, o sal e o mel.' },
    cap8: { titulo: 'Uvas ao lagar', objetivo: 'Pisa as uvas no Lagar em 3 dias diferentes.' },
    cap9: { titulo: 'Vinhos à prova', objetivo: 'Prova os vinhos com o Dr. Henrique em 3 dias diferentes.' },
    cap10: { titulo: 'Um brinde à Quinta', objetivo: 'Brinda com o Moscatel Roxo em 3 dias diferentes.' }
  },
  en: {
    ui: { rotulo: 'Chapter', proximo: 'Next chapter at Level {n}', todos: 'All the chapters so far are done. More are coming!' },
    cap1: { titulo: 'Bringing the Vineyard back to life', objetivo: 'Do 4 different tasks in the Vineyard.' },
    cap2: { titulo: 'Guardians of the Harvest', objetivo: 'Bring in your first harvest.' },
    cap3: { titulo: 'The first Moscatel', objetivo: 'Make your first bottle.' },
    cap4: { titulo: "The village's invitation", objetivo: 'Discover 6 Encyclopedia entries.' },
    cap5: { titulo: 'What rests the longest', objetivo: 'Let a bottle rest in the Cellar until it turns Amber.' },
    cap6: { titulo: 'The Collection', objetivo: 'Add one bottle of each colour to your Collection: young, golden, amber and copper.' },
    cap7: { titulo: 'Neighbours at the door', objetivo: 'Trade grapes with the neighbours and keep the cheese, the salt and the honey in the Pantry.' },
    cap8: { titulo: 'Grapes to the lagar', objetivo: 'Tread the grapes in the Lagar on 3 different days.' },
    cap9: { titulo: 'Wines put to the test', objetivo: 'Taste the wines with Dr. Henrique on 3 different days.' },
    cap10: { titulo: 'A toast to the Quinta', objetivo: 'Raise a glass of Moscatel Roxo on 3 different days.' }
  },
  es: {
    ui: { rotulo: 'Capítulo', proximo: 'Próximo capítulo en el Nivel {n}', todos: 'Todos los capítulos de ahora cumplidos. ¡Vienen más!' },
    cap1: { titulo: 'Devolver la vida al Viñedo', objetivo: 'Haz 4 tareas distintas en el Viñedo.' },
    cap2: { titulo: 'Guardianes de la Cosecha', objetivo: 'Haz tu primera cosecha.' },
    cap3: { titulo: 'El primer Moscatel', objetivo: 'Haz tu primera botella.' },
    cap4: { titulo: 'La invitación de la villa', objetivo: 'Descubre 6 entradas de la Enciclopedia.' },
    cap5: { titulo: 'Lo que más reposa', objetivo: 'Deja reposar una botella en la Cava hasta que quede Ámbar.' },
    cap6: { titulo: 'La Colección', objetivo: 'Suma a tu Colección una botella de cada color: joven, dorada, ámbar y cobre.' },
    cap7: { titulo: 'Vecinos a la puerta', objetivo: 'Intercambia uvas con los vecinos y guarda en la Despensa el queso, la sal y la miel.' },
    cap8: { titulo: 'Uvas al lagar', objetivo: 'Pisa las uvas en el Lagar en 3 días distintos.' },
    cap9: { titulo: 'Vinos a prueba', objetivo: 'Prueba los vinos con el Dr. Henrique en 3 días distintos.' },
    cap10: { titulo: 'Un brindis por la Quinta', objetivo: 'Brinda con el Moscatel Roxo en 3 días distintos.' }
  },
  fr: {
    ui: { rotulo: 'Chapitre', proximo: 'Prochain chapitre au Niveau {n}', todos: 'Tous les chapitres actuels sont terminés. D’autres arrivent !' },
    cap1: { titulo: 'Redonner vie au Vignoble', objetivo: 'Fais 4 tâches différentes dans le Vignoble.' },
    cap2: { titulo: 'Gardiens de la Récolte', objetivo: 'Fais la 1re récolte.' },
    cap3: { titulo: 'Le premier Moscatel', objetivo: 'Fais ta première bouteille.' },
    cap4: { titulo: 'L’invitation du village', objetivo: 'Découvre 6 entrées de l’Encyclopédie.' },
    cap5: { titulo: 'Ce qui repose le plus longtemps', objetivo: 'Laisse une bouteille reposer dans la Cave jusqu’à ce qu’elle devienne ambrée.' },
    cap6: { titulo: 'La Collection', objetivo: 'Ajoute à ta Collection une bouteille de chaque couleur : jeune, dorée, ambrée et cuivrée.' },
    cap7: { titulo: 'Des voisins à la porte', objetivo: 'Échange des raisins avec les voisins et garde au Garde-manger le fromage, le sel et le miel.' },
    cap8: { titulo: 'Des raisins au Lagar', objetivo: 'Foule les raisins au Lagar pendant 3 jours différents.' },
    cap9: { titulo: 'Des vins à l’épreuve', objetivo: 'Déguste les vins avec le Dr. Henrique pendant 3 jours différents.' },
    cap10: { titulo: 'Un toast à la Quinta', objetivo: 'Trinque au Moscatel Roxo pendant 3 jours différents.' }
  },
  de: {
    ui: { rotulo: 'Kapitel', proximo: 'Nächstes Kapitel auf Stufe {n}', todos: 'Alle aktuellen Kapitel sind abgeschlossen. Weitere kommen!' },
    cap1: { titulo: 'Dem Weinberg neues Leben geben', objetivo: 'Erledige 4 verschiedene Aufgaben im Weinberg.' },
    cap2: { titulo: 'Hüter der Ernte', objetivo: 'Mach die 1. Ernte.' },
    cap3: { titulo: 'Der erste Moscatel', objetivo: 'Stell Deine erste Flasche her.' },
    cap4: { titulo: 'Die Einladung des Dorfes', objetivo: 'Entdecke 6 Einträge der Enzyklopädie.' },
    cap5: { titulo: 'Was am längsten ruht', objetivo: 'Lass eine Flasche im Keller ruhen, bis sie Bernstein wird.' },
    cap6: { titulo: 'Die Sammlung', objetivo: 'Füge Deiner Sammlung eine Flasche jeder Farbe hinzu: Jung, Gold, Bernstein und Kupfer.' },
    cap7: { titulo: 'Nachbarn vor der Tür', objetivo: 'Tausch Trauben mit den Nachbarn und bewahre Käse, Salz und Honig in der Vorratskammer auf.' },
    cap8: { titulo: 'Trauben im Lagar', objetivo: 'Stampfe an 3 verschiedenen Tagen die Trauben im Lagar.' },
    cap9: { titulo: 'Weine auf der Probe', objetivo: 'Verkoste an 3 verschiedenen Tagen die Weine mit Dr. Henrique.' },
    cap10: { titulo: 'Ein Toast auf die Quinta', objetivo: 'Stoß an 3 verschiedenen Tagen mit dem Roten Moscatel an.' }
  },
  it: {
    ui: { rotulo: 'Capitolo', proximo: 'Prossimo capitolo al Livello {n}', todos: 'Tutti i capitoli di adesso sono completati. Ne arrivano altri!' },
    cap1: { titulo: 'Ridare vita al Vigneto', objetivo: 'Fai 4 lavori diversi nel Vigneto.' },
    cap2: { titulo: 'Custodi del Raccolto', objetivo: 'Fai il 1° raccolto.' },
    cap3: { titulo: 'Il primo Moscatel', objetivo: 'Prepara la tua prima bottiglia.' },
    cap4: { titulo: 'L’invito del paese', objetivo: 'Scopri 6 voci dell’Enciclopedia.' },
    cap5: { titulo: 'Quello che riposa più a lungo', objetivo: 'Lascia riposare una bottiglia nella Cella finché non diventa Ambrata.' },
    cap6: { titulo: 'La Collezione', objetivo: 'Aggiungi alla tua Collezione una bottiglia di ogni colore: giovane, dorata, ambrata e rame.' },
    cap7: { titulo: 'Vicini alla porta', objetivo: 'Scambia uva con i vicini e metti in Dispensa il formaggio, il sale e il miele.' },
    cap8: { titulo: 'Uva al Lagar', objetivo: 'Pigia l’uva nel Lagar in 3 giorni diversi.' },
    cap9: { titulo: 'Vini in degustazione', objetivo: 'Assaggia i vini con il Dr. Henrique in 3 giorni diversi.' },
    cap10: { titulo: 'Un brindisi alla Quinta', objetivo: 'Brinda con il Moscatel Rosso in 3 giorni diversi.' }
  },
  uk: {
    ui: { rotulo: 'Розділ', proximo: 'Наступний розділ на Рівні {n}', todos: 'Усі нинішні розділи пройдено. Скоро будуть нові!' },
    cap1: { titulo: 'Повернути життя Винограднику', objetivo: 'Виконай 4 різні роботи у Винограднику.' },
    cap2: { titulo: 'Охоронці Врожаю', objetivo: 'Збери 1-й урожай.' },
    cap3: { titulo: 'Перший Moscatel', objetivo: 'Зроби першу пляшку.' },
    cap4: { titulo: 'Запрошення з містечка', objetivo: 'Відкрий 6 записів Енциклопедії.' },
    cap5: { titulo: 'Той, що відпочиває найдовше', objetivo: 'Дай пляшці відпочити в Льоху, доки вона не стане Бурштиновою.' },
    cap6: { titulo: 'Колекція', objetivo: 'Додай до своєї Колекції пляшку кожного кольору: молоде, золотисте, бурштинове й мідне.' },
    cap7: { titulo: 'Сусіди біля воріт', objetivo: 'Обміняй виноград у сусідів і поклади в Комору сир, сіль і мед.' },
    cap8: { titulo: 'Виноград у Лагар', objetivo: 'Потопчи виноград у Лагарі в 3 різні дні.' },
    cap9: { titulo: 'Вина на дегустації', objetivo: 'Скуштуй вина з доктором Енріке в 3 різні дні.' },
    cap10: { titulo: 'Тост за Quinta', objetivo: 'Підніми келих із Moscatel Roxo в 3 різні дні.' }
  },
  ind: {
    ui: { rotulo: 'Bab', proximo: 'Bab berikutnya di Level {n}', todos: 'Semua bab yang ada sudah selesai. Bab baru akan segera datang!' },
    cap1: { titulo: 'Menghidupkan Kembali Kebun Anggur', objetivo: 'Lakukan 4 pekerjaan berbeda di Kebun Anggur.' },
    cap2: { titulo: 'Para Penjaga Panen', objetivo: 'Lakukan panen pertamamu.' },
    cap3: { titulo: 'Moscatel Pertama', objetivo: 'Buat botol pertamamu.' },
    cap4: { titulo: 'Undangan dari Kota Kecil', objetivo: 'Temukan 6 entri Ensiklopedia.' },
    cap5: { titulo: 'Yang Paling Lama Beristirahat', objetivo: 'Biarkan satu botol beristirahat di Ruang Bawah Tanah sampai menjadi Ambar.' },
    cap6: { titulo: 'Koleksi', objetivo: 'Tambahkan ke Koleksimu satu botol dari setiap warna: muda, keemasan, ambar, dan tembaga.' },
    cap7: { titulo: 'Tetangga di Depan Pintu', objetivo: 'Tukar buah anggur dengan para tetangga dan simpan keju, garam, dan madu di Pantri.' },
    cap8: { titulo: 'Buah Anggur ke Lagar', objetivo: 'Injak buah anggur di Lagar pada 3 hari yang berbeda.' },
    cap9: { titulo: 'Anggur untuk Dicicipi', objetivo: 'Cicipi anggur bersama Dr. Henrique pada 3 hari yang berbeda.' },
    cap10: { titulo: 'Bersulang untuk Quinta', objetivo: 'Bersulang dengan Moscatel Roxo pada 3 hari yang berbeda.' }
  },
  ar: {
    ui: { rotulo: 'الفصل', proximo: 'الفصل التالي في المستوى {n}', todos: 'تمت كل الفصول المتاحة الآن. فصول أخرى في الطريق!' },
    cap1: { titulo: 'إعادة الحياة إلى الكرم', objetivo: 'إنجاز 4 مهام مختلفة في الكرم.' },
    cap2: { titulo: 'حراس المحصول', objetivo: 'إنجاز الحصاد الأول.' },
    cap3: { titulo: 'الموسكاتيل الأول', objetivo: 'صنع الزجاجة الأولى.' },
    cap4: { titulo: 'دعوة البلدة', objetivo: 'اكتشاف 6 مداخل من الموسوعة.' },
    cap5: { titulo: 'ما يرتاح أطول', objetivo: 'ترك زجاجة ترتاح في القبو حتى تصير كهرمانية.' },
    cap6: { titulo: 'المجموعة', objetivo: 'إضافة زجاجة من كل لون إلى مجموعتك: فتي وذهبي وكهرماني ونحاسي.' },
    cap7: { titulo: 'جيران عند الباب', objetivo: 'مقايضة العنب مع الجيران وحفظ الجبن والملح والعسل في المؤونة.' },
    cap8: { titulo: 'العنب إلى المعصرة', objetivo: 'دوس العنب في المعصرة في 3 أيام مختلفة.' },
    cap9: { titulo: 'النبيذ على المحك', objetivo: 'تذوق النبيذ مع الدكتور هنريكي في 3 أيام مختلفة.' },
    cap10: { titulo: 'نخب المزرعة', objetivo: 'رفع النخب بموسكاتيل روشو في 3 أيام مختلفة.' }
  },
  ru: {
    ui: { rotulo: 'Глава', proximo: 'Следующая глава на уровне {n}', todos: 'Все нынешние главы пройдены. Скоро будут новые!' },
    cap1: { titulo: 'Вернуть жизнь винограднику', objetivo: 'Выполни 4 разных дела на винограднике.' },
    cap2: { titulo: 'Хранители урожая', objetivo: 'Собери 1-й урожай.' },
    cap3: { titulo: 'Первый мускат', objetivo: 'Сделай первую бутылку.' },
    cap4: { titulo: 'Приглашение из городка', objetivo: 'Открой 6 статей Энциклопедии.' },
    cap5: { titulo: 'Кто дольше всех отдыхает', objetivo: 'Дай бутылке отдохнуть в Погребе, пока она не станет Янтарной.' },
    cap6: { titulo: 'Коллекция', objetivo: 'Добавь в свою Коллекцию по бутылке каждого цвета: молодое, золотистое, янтарное и медное.' },
    cap7: { titulo: 'Соседи у ворот', objetivo: 'Обменяй виноград у соседей и положи в Кладовую сыр, соль и мёд.' },
    cap8: { titulo: 'Виноград в давильню', objetivo: 'Потопчи виноград в Давильне в 3 разных дня.' },
    cap9: { titulo: 'Вина на дегустации', objetivo: 'Попробуй вина с доктором Энрике в 3 разных дня.' },
    cap10: { titulo: 'Тост за Усадьбу', objetivo: 'Подними бокал Муската Рошу в 3 разных дня.' }
  },
  hi: {
    ui: { rotulo: 'अध्याय', proximo: 'अगला अध्याय स्तर {n} पर', todos: 'अभी के सारे अध्याय पूरे हो गए। और आने वाले हैं!' },
    cap1: { titulo: 'अंगूर-बाग़ में फिर से जान', objetivo: 'अंगूर-बाग़ में 4 अलग-अलग काम कीजिए।' },
    cap2: { titulo: 'फ़सल के रखवाले', objetivo: '1ली फ़सल तोड़िए।' },
    cap3: { titulo: 'पहला मुश्कातेल', objetivo: 'पहली बोतल बनाइए।' },
    cap4: { titulo: 'क़स्बे का न्योता', objetivo: 'विश्वकोश की 6 प्रविष्टियाँ खोजिए।' },
    cap5: { titulo: 'जो सबसे ज़्यादा देर आराम करे', objetivo: 'एक बोतल को एंबर होने तक तहख़ाने में आराम करने दीजिए।' },
    cap6: { titulo: 'संग्रह', objetivo: 'अपने संग्रह में हर रंग की एक बोतल जोड़िए: युवा, सुनहरा, एंबर और ताँबई।' },
    cap7: { titulo: 'दरवाज़े पर पड़ोसी', objetivo: 'पड़ोसियों से अंगूरों की अदला-बदली कीजिए और भंडार में पनीर, नमक और शहद रखिए।' },
    cap8: { titulo: 'अंगूर लागार में', objetivo: 'लागार में 3 अलग-अलग दिन अंगूर कुचलिए।' },
    cap9: { titulo: 'वाइन की परख', objetivo: '3 अलग-अलग दिन डॉक्टर एनरीक के साथ वाइन चखिए।' },
    cap10: { titulo: 'फ़ार्म के नाम एक जाम', objetivo: '3 अलग-अलग दिन मुश्कातेल रोशु से जाम उठाइए।' }
  }
};

// Como fStr() em js/festas.js: os textos do capítulo "id" (ou "ui") no
// idioma atual, com o português como reserva.
function cStr(id) {
  const dict = typeof juntarComReserva === 'function' ? juntarComReserva(CAPITULOS_STRINGS, currentLang) : (CAPITULOS_STRINGS[currentLang] || CAPITULOS_STRINGS.pt);
  const base = dict[id] || CAPITULOS_STRINGS.pt[id] || {};
  // Uma entrada de CAPITULOS_CONFIG pode trazer titulo e/ou objetivo { pt, en, es }:
  // têm prioridade sobre CAPITULOS_STRINGS.
  const c = CAPITULOS_CONFIG.filter(function (x) { return x.id === id; })[0];
  if (!c || (!c.titulo && !c.objetivo)) return base;
  const r = Object.assign({}, base);
  if (c.titulo) r.titulo = textoNaLingua(c.titulo);
  if (c.objetivo) r.objetivo = textoNaLingua(c.objetivo);
  return r;
}

// Conclusão do capítulo "id": conclusao { pt, en, es } da entrada, se existir;
// senão a chave capitulo.<id>.conclusao de js/i18n.js.
function capituloConclusao(id) {
  const c = CAPITULOS_CONFIG.filter(function (x) { return x.id === id; })[0];
  return (c && c.conclusao) ? textoNaLingua(c.conclusao) : t('capitulo.' + id + '.conclusao');
}

// CELEBRAÇÃO — chamada em goTo() ao entrar na Quinta (js/main.js), depois
// da história de nível, e só se esta não apareceu nessa visita. Celebra no
// máximo UM capítulo (o mais baixo cumprido e ainda não celebrado): mostra o
// balão e vibra/toca, mas só MARCA concluidos + celebrados (e grava) depois
// de o balão ter ficado visível CAPITULOS_CONFIRMAR_MS seguidos no ecrã da
// Quinta. Se o jogador sair antes (goTo cancela, ver
// capitulosCancelarCelebracaoPendente()), nada se marca e a festa repete na
// visita seguinte. Devolve true se celebrou (ou já havia uma pendente).
const CAPITULOS_CONFIRMAR_MS = 3000;
let _capitulosPendente = null; // { id, texto, timeoutId } enquanto a festa espera pela confirmação

function capitulosCancelarCelebracaoPendente() {
  if (!_capitulosPendente) return;
  clearTimeout(_capitulosPendente.timeoutId);
  _capitulosPendente = null;
}

function capitulosConfirmarCelebracao(id, texto) {
  _capitulosPendente = null;
  const ecra = document.querySelector('.screen.active');
  const bolha = document.getElementById('app-dialogue');
  const aindaVisivel = ecra && ecra.id === 'screen-quinta' && bolha && !bolha.hidden &&
    typeof dialogoFila !== 'undefined' && dialogoFila[0] === texto;
  if (!aindaVisivel) return;
  const cap = state.capitulos;
  cap.concluidos[id] = true;
  cap.celebrados[id] = true;
  saveState(state);
  atualizarCapituloQuinta();
}

function capitulosAvaliarCelebracao() {
  if (!state.capitulos || typeof state.capitulos !== 'object') return false;
  const cap = state.capitulos;
  // Sem a migração feita, nunca celebrar (evita balões retroativos).
  if (!cap.celebradosMigrado) return false;
  if (!cap.concluidos || typeof cap.concluidos !== 'object') cap.concluidos = {};
  if (!cap.celebrados || typeof cap.celebrados !== 'object') cap.celebrados = {};
  if (_capitulosPendente) return true; // já há uma festa à espera: nunca agendar outra

  // No máximo UM por visita: o mais baixo cumprido e ainda não celebrado.
  const c = CAPITULOS_CONFIG.filter(function (x) {
    return cap.celebrados[x.id] !== true && capitulosLerCriterio(x).cumprido;
  })[0];
  if (!c) return false;

  const texto = capituloConclusao(c.id);
  mostrarFalas([texto], c.falante || 'YoshiCat');
  vibrar('sucesso');
  tocarSom('objetivoCumprido');
  _capitulosPendente = {
    id: c.id,
    texto: texto,
    timeoutId: setTimeout(function () { capitulosConfirmarCelebracao(c.id, texto); }, CAPITULOS_CONFIRMAR_MS)
  };
  return true;
}

// MODO DE TESTE (só ver a celebração, sem cumprir o capítulo): abre o jogo
// com ?capitulo=3 (ou cap3) e, se quiseres ver a cara de outra personagem
// no balão, &falante=Chizo (só nomes de PERSONAGENS_CARAS; senão fala quem o
// capítulo define em CAPITULOS_CONFIG, ou o YoshiCat).
// Mostra UMA vez por carregamento da página, mesmo que haja intro ou
// história de nível nessa visita. NÃO ESCREVE NADA: nada de saveState,
// state.capitulos, nuvem nem localStorage (mostrarFalas, vibrar e tocarSom
// só mexem no ecrã). Chamada em goTo() ao entrar na Quinta (js/main.js).
let _capitulosTesteMostrado = false;

function capitulosParametrosTeste() {
  let params;
  try { params = new URLSearchParams(location.search); } catch (e) { return null; }
  // 1, 2, ... ou cap1, cap2, ... (sem zeros à esquerda); só vale se esse capítulo existir em CAPITULOS_CONFIG (abaixo).
  const m = /^(?:cap)?([1-9]\d*)$/i.exec(params.get('capitulo') || '');
  if (!m) return null;
  const id = 'cap' + m[1];
  if (!CAPITULOS_CONFIG.some(function (x) { return x.id === id; })) return null;
  // ?falante= (só nomes de PERSONAGENS_CARAS) vence; sem ele (ou se for
  // inválido) fala quem o capítulo define em CAPITULOS_CONFIG, ou o YoshiCat.
  const f = params.get('falante');
  const doCapitulo = CAPITULOS_CONFIG.filter(function (x) { return x.id === id; })[0].falante;
  const falante = (f && typeof caraDoPersonagem === 'function' && caraDoPersonagem(f)) ? f : (doCapitulo || 'YoshiCat');
  return { id: id, falante: falante };
}

// Devolve true se mostrou a celebração de teste nesta chamada.
function capitulosCelebracaoDeTeste() {
  if (_capitulosTesteMostrado) return false;
  const teste = capitulosParametrosTeste();
  if (!teste) return false;
  _capitulosTesteMostrado = true;
  mostrarFalas([capituloConclusao(teste.id)], teste.falante);
  vibrar('sucesso');
  tocarSom('objetivoCumprido');
  return true;
}

// Cumprido se já está em concluidos OU o critério é verdadeiro agora.
// Só lê: nunca marca nada no estado (quem marca é a avaliação, ver acima).
function capituloEstaCumprido(c) {
  const concluidos = (state.capitulos && state.capitulos.concluidos) || {};
  return concluidos[c.id] === true || capitulosLerCriterio(c).cumprido;
}

// Cartão do capítulo atual, dentro do topcard da Quinta (ver
// #capitulo-container em index.html). Mostra o primeiro capítulo não
// cumprido cujo nível já foi atingido; sem nenhum, diz qual é o próximo
// (ou que já estão todos). Só desenha: não grava nem marca nada.
function atualizarCapituloQuinta() {
  const container = document.getElementById('capitulo-container');
  if (!container) return;

  const ui = cStr('ui');
  const nivelAtual = nivelPelaReputacao(state.reputacao);
  const porCumprir = CAPITULOS_CONFIG.filter(function (c) { return !capituloEstaCumprido(c); });
  const atual = porCumprir.filter(function (c) { return c.nivel <= nivelAtual; })[0];

  let conteudo;
  if (atual) {
    const s = cStr(atual.id);
    const r = capitulosLerCriterio(atual);
    const pct = (isFinite(r.total) && r.total > 0) ? Math.round((r.atual / r.total) * 100) : 0;
    conteudo =
      '<p class="mini-bloco-titulo">' + ui.rotulo + ' ' + atual.nivel + ' · ' + escaparHtml(s.titulo) + '</p>' +
      '<div class="nivel-barra"><div class="nivel-barra-cheio" style="width:' + pct + '%"></div></div>' +
      '<p class="objetivo-linha">· ' + escaparHtml(s.objetivo) + '</p>' +
      '<p class="mini-sub">' + r.atual + ' / ' + (isFinite(r.total) ? r.total : '?') + '</p>';
  } else if (porCumprir.length > 0) {
    conteudo = '<p class="mini-bloco-titulo">' + ui.proximo.replace('{n}', porCumprir[0].nivel) + '</p>';
  } else {
    conteudo = '<p class="mini-bloco-titulo">' + ui.todos + '</p>';
  }

  container.innerHTML = '<div class="mini-bloco">' + conteudo + '</div>';
}

capitulosAvaliarEmSilencio();
