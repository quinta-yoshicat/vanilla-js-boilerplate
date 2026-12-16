// As curiosidades do bot (bot/src/curiosidades.js) para o ramo do «Agente (propor nível)». O agente não pode mexer em bot/, por isso é o
// programa (mestre/agente-propor.mjs) que, depois da fase B, gera o ficheiro a partir do dados/enciclopedia.js do ramo e o junta à PR;
// assim o scripts/verificar-curiosidades.js não falha no CI. Usa o scripts/gerar-curiosidades.js da master (o do checkout do workflow),
// numa pasta temporária, num processo à parte e SEM segredos no ambiente (o dados/enciclopedia.js vem do ramo do agente e corre lá).
// Também o usa o teste scripts/verificar-agente-propor.js.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const SAIDA = 'bot/src/curiosidades.js';

// fonteEnciclopedia: o texto do dados/enciclopedia.js do ramo. raiz: a pasta do jogo de onde vem o gerador. Devolve o texto do
// bot/src/curiosidades.js gerado (lança um erro se o gerador falhar).
function gerarCuriosidades(fonteEnciclopedia, raiz, pastaTemp) {
  const tmp = fs.mkdtempSync(path.join(pastaTemp || os.tmpdir(), 'curiosidades-ramo-'));
  try {
    fs.mkdirSync(path.join(tmp, 'scripts'));
    fs.mkdirSync(path.join(tmp, 'dados'));
    fs.mkdirSync(path.join(tmp, 'bot', 'src'), { recursive: true });
    fs.copyFileSync(path.join(raiz, 'scripts', 'gerar-curiosidades.js'), path.join(tmp, 'scripts', 'gerar-curiosidades.js'));
    fs.writeFileSync(path.join(tmp, 'dados', 'enciclopedia.js'), String(fonteEnciclopedia));
    const r = spawnSync(process.execPath, [path.join(tmp, 'scripts', 'gerar-curiosidades.js')], {
      cwd: tmp,
      env: { PATH: process.env.PATH || '' },
      encoding: 'utf8',
      timeout: 60000,
    });
    const saida = path.join(tmp, SAIDA);
    if (r.status !== 0 || !fs.existsSync(saida)) {
      throw new Error('o gerar-curiosidades.js saiu com ' + (r.status === null ? 'tempo esgotado' : r.status) + ': ' + String(r.stderr || r.stdout || '').trim().slice(0, 300));
    }
    return fs.readFileSync(saida, 'utf8');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

module.exports = { SAIDA: SAIDA, gerarCuriosidades: gerarCuriosidades };
