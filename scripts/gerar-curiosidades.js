#!/usr/bin/env node
// Gera bot/src/curiosidades.js a partir de dados/enciclopedia.js, para o aviso diário do bot (bot/src/index.js)
// não depender de mais nenhum ficheiro do jogo.
//
// Cada curiosidade guarda: id da entrada, texto (a primeira frase do texto em português, no máximo 200 letras)
// e imagem (endereço completo em https://yoshicat.app/assets/..., ou null se a entrada não tiver imagem).
// Regra do texto: a primeira frase, se tiver até 200 letras; senão a frase seguinte que caiba; se nenhuma couber,
// a primeira frase cortada no último espaço antes das 200 letras, com «…» (nunca a meio de uma palavra).
// A ordem é a do ficheiro dados/enciclopedia.js.
//
// Uso: node scripts/gerar-curiosidades.js   (reescreve bot/src/curiosidades.js)
// scripts/verificar-curiosidades.js falha se o ficheiro gerado estiver desatualizado.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const FICHEIRO_ENCICLOPEDIA = path.join(RAIZ, 'dados', 'enciclopedia.js');
const FICHEIRO_SAIDA = path.join(RAIZ, 'bot', 'src', 'curiosidades.js');
const SITE = 'https://yoshicat.app/';
const MAXIMO_LETRAS = 200;

// Abreviaturas que acabam em ponto mas não acabam a frase («D. Afonso», «Sr. Albano»...).
const ABREVIATURAS = new Set(['d', 'dr', 'dra', 'sr', 'sra', 's', 'sto', 'sta', 'séc', 'n.º', 'nº', 'p', 'pe', 'fr', 'ex', 'etc']);

// Lê as entradas da Enciclopédia (só as de dadosAcrescentar('enciclopedia', ...)), sem correr o jogo.
function lerEntradas(ficheiro = FICHEIRO_ENCICLOPEDIA) {
  const entradas = [];
  vm.runInNewContext(fs.readFileSync(ficheiro, 'utf8'), {
    dadosAcrescentar(tipo, entrada) {
      if (tipo === 'enciclopedia') entradas.push(entrada);
    },
  }, { filename: ficheiro });
  return entradas;
}

// Divide um texto em frases: acaba em . ! ? ou … seguido de espaço, menos depois de abreviaturas ou de uma só maiúscula.
function dividirFrases(texto) {
  const limpo = String(texto).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  const frases = [];
  let inicio = 0;
  const fim = /[.!?…]+(?=\s)/g;
  let m;
  while ((m = fim.exec(limpo))) {
    if (m[0] === '.') {
      const antes = limpo.slice(inicio, m.index).split(' ').pop();
      if (ABREVIATURAS.has(antes.toLowerCase()) || /^[A-ZÀ-Ý]$/.test(antes)) continue;
    }
    frases.push(limpo.slice(inicio, m.index + m[0].length).trim());
    inicio = m.index + m[0].length + 1;
  }
  const resto = limpo.slice(inicio).trim();
  if (resto) frases.push(resto);
  return frases;
}

function textoDaCuriosidade(texto) {
  const frases = dividirFrases(texto);
  const cabe = frases.find((f) => f.length <= MAXIMO_LETRAS);
  if (frases.length && frases[0].length <= MAXIMO_LETRAS) return frases[0];
  if (cabe) return cabe;
  const primeira = frases[0] || '';
  const corte = primeira.lastIndexOf(' ', MAXIMO_LETRAS - 1);
  return primeira.slice(0, corte > 0 ? corte : MAXIMO_LETRAS - 1).replace(/[\s,;:]+$/, '') + '…';
}

function gerarCuriosidades(entradas = lerEntradas()) {
  return entradas.map((e) => ({
    id: e.id,
    texto: textoDaCuriosidade(e.texto && e.texto.pt),
    imagem: typeof e.imagem === 'string' && e.imagem ? SITE + e.imagem.replace(/^\/+/, '') : null,
  }));
}

// O conteúdo exato de bot/src/curiosidades.js.
function gerarTexto(curiosidades = gerarCuriosidades()) {
  const linhas = curiosidades.map((c) => '  ' + JSON.stringify(c) + ',');
  return [
    '// Gerado por scripts/gerar-curiosidades.js a partir de dados/enciclopedia.js. Não editar à mão:',
    '// depois de mudar a Enciclopédia, corre `node scripts/gerar-curiosidades.js`',
    '// (scripts/verificar-curiosidades.js falha se este ficheiro estiver desatualizado).',
    '// Cada curiosidade: id da entrada, texto (a primeira frase em português, até 200 letras) e imagem (ou null).',
    'export const CURIOSIDADES = [',
    ...linhas,
    '];',
    '',
  ].join('\n');
}

module.exports = { lerEntradas, dividirFrases, textoDaCuriosidade, gerarCuriosidades, gerarTexto, FICHEIRO_SAIDA, MAXIMO_LETRAS, SITE };

if (require.main === module) {
  const curiosidades = gerarCuriosidades();
  fs.writeFileSync(FICHEIRO_SAIDA, gerarTexto(curiosidades));
  console.log(`Escrevi ${path.relative(RAIZ, FICHEIRO_SAIDA)}: ${curiosidades.length} curiosidades (${curiosidades.filter((c) => c.imagem).length} com imagem).`);
}
