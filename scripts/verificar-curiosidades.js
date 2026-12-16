#!/usr/bin/env node
// O bot/src/curiosidades.js (as curiosidades do aviso diário do bot) está em dia com a Enciclopédia?
//
// Prova:
//  (a) o ficheiro é exatamente o que scripts/gerar-curiosidades.js gera hoje a partir de dados/enciclopedia.js
//      (se não for: `node scripts/gerar-curiosidades.js` e juntar o ficheiro novo à PR);
//  (b) uma curiosidade por entrada, pela ordem, com ids únicos; cada texto tem de 1 a 200 letras, sem quebras de linha
//      nem etiquetas, acaba numa frase inteira (ou em «…» depois de uma palavra inteira) e vem do texto pt da entrada;
//  (c) cada imagem é https://yoshicat.app/assets/... e o ficheiro existe em assets/;
//  (d) o teste apanha um ficheiro desatualizado: uma entrada com o texto mudado, uma entrada nova ou uma imagem nova
//      dão um ficheiro diferente; e a regra do corte (frase com mais de 200 letras) nunca corta palavras.
//
// Uso: node scripts/verificar-curiosidades.js
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const fs = require('fs');
const path = require('path');
const gerador = require('./gerar-curiosidades');

const RAIZ = path.join(__dirname, '..');
let falhas = 0;
function verificar(condicao, descricao) {
  if (!condicao) {
    falhas++;
    console.log('FALHOU: ' + descricao);
  }
}

const entradas = gerador.lerEntradas();
const curiosidades = gerador.gerarCuriosidades(entradas);
const esperado = gerador.gerarTexto(curiosidades);
const atual = fs.existsSync(gerador.FICHEIRO_SAIDA) ? fs.readFileSync(gerador.FICHEIRO_SAIDA, 'utf8') : null;

// (a)
verificar(atual !== null, '(a) bot/src/curiosidades.js existe');
verificar(atual === esperado, '(a) bot/src/curiosidades.js está em dia com dados/enciclopedia.js (corre: node scripts/gerar-curiosidades.js)');

// (b)
verificar(curiosidades.length === entradas.length && entradas.length > 0, '(b) uma curiosidade por entrada');
verificar(new Set(curiosidades.map((c) => c.id)).size === curiosidades.length, '(b) ids únicos');
curiosidades.forEach((c, i) => {
  const entrada = entradas[i];
  const pt = String(entrada.texto.pt).replace(/\s+/g, ' ');
  verificar(c.id === entrada.id, `(b) ${c.id}: pela ordem do ficheiro`);
  verificar(c.texto.length >= 1 && c.texto.length <= gerador.MAXIMO_LETRAS, `(b) ${c.id}: de 1 a 200 letras (${c.texto.length})`);
  verificar(!/[\n<>]/.test(c.texto), `(b) ${c.id}: sem quebras de linha nem etiquetas`);
  if (c.texto.endsWith('…') && !pt.includes(c.texto)) {
    const sem = c.texto.slice(0, -1);
    verificar(pt.includes(sem) && /\s/.test(pt.charAt(pt.indexOf(sem) + sem.length)), `(b) ${c.id}: o corte fica entre palavras`);
  } else {
    verificar(pt.includes(c.texto) && /[.!?…»)]$/.test(c.texto), `(b) ${c.id}: uma frase inteira do texto pt`);
  }
});

// (c)
for (const c of curiosidades) {
  if (c.imagem === null) continue;
  verificar(c.imagem.startsWith(gerador.SITE + 'assets/'), `(c) ${c.id}: imagem em https://yoshicat.app/assets/`);
  const local = path.join(RAIZ, c.imagem.slice(gerador.SITE.length));
  verificar(fs.existsSync(local), `(c) ${c.id}: o ficheiro ${path.relative(RAIZ, local)} existe`);
}
verificar(curiosidades.some((c) => c.imagem) && curiosidades.some((c) => !c.imagem), '(c) há curiosidades com e sem imagem');

// (d) Mutações: cada uma tem de dar um ficheiro diferente do atual.
const copia = () => JSON.parse(JSON.stringify(entradas));
const mutacoes = {
  'texto mudado': (l) => { l[0].texto.pt = 'Outra frase. ' + l[0].texto.pt; },
  'entrada nova': (l) => { l.push({ id: 'teste_nova', texto: { pt: 'Uma frase nova.' } }); },
  'imagem nova': (l) => { const e = l.find((x) => !x.imagem); e.imagem = 'assets/ecras/teste.jpg'; },
  'entrada apagada': (l) => { l.pop(); },
};
for (const [nome, mudar] of Object.entries(mutacoes)) {
  const l = copia();
  mudar(l);
  verificar(gerador.gerarTexto(gerador.gerarCuriosidades(l)) !== atual, `(d) apanha o ficheiro desatualizado: ${nome}`);
}
{
  const longa = 'Palavra '.repeat(40).trim() + ' fim.';
  const r1 = gerador.textoDaCuriosidade(longa + ' Segunda frase curta.');
  verificar(r1 === 'Segunda frase curta.', '(d) primeira frase com mais de 200 letras: usa a frase seguinte que caiba');
  const r2 = gerador.textoDaCuriosidade(longa);
  verificar(r2.length <= 200 && r2.endsWith('…') && longa.startsWith(r2.slice(0, -1)) && longa.charAt(r2.length - 1) === ' ', '(d) sem frase que caiba: corta entre palavras, com «…»');
  verificar(gerador.textoDaCuriosidade('Conquistada por D. Afonso Henriques. Depois.') === 'Conquistada por D. Afonso Henriques.', '(d) «D.» não acaba a frase');
}

if (falhas) {
  console.log(`${falhas} verificação(ões) falharam.`);
  process.exit(1);
}
console.log(`OK (${curiosidades.length} curiosidades, ${curiosidades.filter((c) => c.imagem).length} com imagem)`);
