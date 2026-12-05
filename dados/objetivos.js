// Ficheiro de dados — ver dados/LEIAME.md («Objetivos do dia»). Cada entrada acrescenta-se com dadosAcrescentar('objetivos', { id, evento, alvo, texto: { pt, en, es } }) (js/dados.js).
// Um objetivo liga-se a um evento que o jogo já conta (ex.: vinha_regar) e tem um alvo de 1 a 10; o texto traz o número do alvo.
// O alvo e o texto de um id publicado nunca mudam (quem quiser outro alvo cria outro id).

// Grupo Vinha/Adega, alvo 3: arrancar ervas não gasta nada, só espera 2 horas entre uma e outra.
dadosAcrescentar('objetivos', {
  id: 'dia_ervas_3',
  evento: 'vinha_ervas',
  alvo: 3,
  texto: {
    pt: 'Arranca as ervas daninhas 3 vezes: o YoshiCat anda a perder a paciência com elas.',
    en: 'Pull the weeds 3 times: YoshiCat is losing patience with them.',
    es: 'Arranca las malas hierbas 3 veces: el YoshiCat está perdiendo la paciencia con ellas.'
  }
});

// Grupo Vinha/Adega, alvo 2: regar não gasta nada, só espera 3 horas entre uma rega e a outra.
dadosAcrescentar('objetivos', {
  id: 'dia_regar_2',
  evento: 'vinha_regar',
  alvo: 2,
  texto: {
    pt: 'Rega a Vinha 2 vezes: o YoshiCat diz que as videiras já ensaiaram o brinde.',
    en: 'Water the Vineyard 2 times: YoshiCat says the vines have already rehearsed their toast.',
    es: 'Riega el Viñedo 2 veces: el YoshiCat dice que las vides ya han ensayado el brindis.'
  }
});

// Grupo Ação, alvo 2: Explorar não tem espera nem limite por dia; só entra no sorteio se houver 2 entradas por descobrir.
dadosAcrescentar('objetivos', {
  id: 'dia_explorar_2',
  evento: 'explorar_descobrir',
  alvo: 2,
  texto: {
    pt: 'Descobre 2 entradas novas em Explorar: o YoshiCat quer ver quem as encontra primeiro.',
    en: 'Discover 2 new entries in Explore: YoshiCat wants to see who finds them first.',
    es: 'Descubre 2 entradas nuevas en Explorar: el YoshiCat quiere ver quién las encuentra primero.'
  }
});
