#!/usr/bin/env node
// Os dois agentes (mestre/agente-ler.mjs e mestre/agente-propor.mjs): segurança do custo e do ramo. Corre os programas só até à
// validação das entradas (sem chaves nem rede: param antes de chamar qualquer API) e lê o código-fonte.
//
// Prova:
//  (a) limite_centimos tem máximo (2000 cêntimos): 2001 e 60000 param logo, com a mensagem; 0, texto e decimal também param;
//  (b) o user.interrupt é enviado SEMPRE, dentro do finally do stream (não só quando o tempo esgota);
//  (c) agente-propor: ao procurar o ramo agente/nivel-N só um 404 quer dizer «não existe» (401, 403, 500 ou erro de rede param a
//      corrida, com a mensagem); com o ramo já existente, a mensagem diz o que fazer (PR, apagar o ramo) e que o nome não se muda;
//  (d) prova que cada regra apanha a versão antiga do código.
//
// Uso: node scripts/verificar-agentes-e11.js
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const RAIZ = path.join(__dirname, '..');
const ler = function (f) { return fs.readFileSync(path.join(RAIZ, f), 'utf8'); };
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

const PROGRAMAS = ['mestre/agente-ler.mjs', 'mestre/agente-propor.mjs'];

// (a) correr só a validação: ambiente vazio (sem chaves, sem tokens)
function correr(prog, limite) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agente-e11-'));
  try {
    const r = spawnSync(process.execPath, [path.join(RAIZ, prog)], {
      env: { PATH: process.env.PATH, HOME: tmp, RUNNER_TEMP: tmp, LIMITE_CENTIMOS: limite, FASE: 'A', ENSAIO: 'true' },
      encoding: 'utf8', timeout: 20000
    });
    return { codigo: r.status, saida: (r.stdout || '') + (r.stderr || '') };
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}
PROGRAMAS.forEach(function (p) {
  ['2001', '60000'].forEach(function (l) {
    const r = correr(p, l);
    ok(r.codigo === 1 && /não pode passar de 2000 cêntimos \(20,00 USD\)/.test(r.saida), '(a) ' + p + ': limite ' + l + ' devia parar com a mensagem do máximo (saída: ' + r.saida.slice(0, 200) + ')');
  });
  ['0', 'abc', '6.5'].forEach(function (l) {
    const r = correr(p, l);
    ok(r.codigo === 1 && /número inteiro de cêntimos maior que 0/.test(r.saida), '(a) ' + p + ': limite «' + l + '» devia parar');
  });
});

// (b) e (c): regras sobre o código-fonte
function interruptNoFinally(src) {
  const m = /\} finally \{\s*\n\s*clearTimeout\(relogio\);([\s\S]*?)\n  \}\n/.exec(src);
  return !!m && /type: 'user\.interrupt'/.test(m[1]) && !/if \(esgotou\) \{\s*\n\s*try \{\s*\n\s*await client\.beta\.sessions\.events\.send\(sessao\.id, \{ events: \[\{ type: 'user\.interrupt' \}\] \}\)/.test(src);
}
function limiteComMaximo(src) { return /const LIMITE_MAXIMO = 2000;/.test(src) && /Number\(LIMITE\) > LIMITE_MAXIMO/.test(src); }
PROGRAMAS.forEach(function (p) {
  const src = ler(p);
  ok(interruptNoFinally(src), '(b) ' + p + ': o user.interrupt devia estar sempre no finally do stream');
  ok(limiteComMaximo(src), '(a) ' + p + ': LIMITE_MAXIMO = 2000');
});

const PROPOR = ler('mestre/agente-propor.mjs');
function extrairFuncao(src, nome) {
  const i = src.indexOf('function ' + nome + '(');
  const f = src.indexOf('\n}\n', i);
  return i === -1 || f === -1 ? null : src.slice(i, f + 2);
}
function so404(src) {
  const f = extrairFuncao(src, 'ramoNaoExiste');
  if (!f) return false;
  const ramoNaoExiste = new Function(f + '\nreturn ramoNaoExiste;')();
  const casos = [
    [{ stderr: 'gh: Not Found (HTTP 404)' }, true],
    [{ stderr: 'gh: Bad credentials (HTTP 401)' }, false],
    [{ stderr: 'gh: Resource not accessible by integration (HTTP 403)' }, false],
    [{ stderr: 'gh: Server Error (HTTP 502)' }, false],
    [{ message: 'connect ETIMEDOUT' }, false],
    [{}, false]
  ];
  return casos.every(function (c) { return ramoNaoExiste(c[0]) === c[1]; }) &&
    /catch \(e\) \{[^}]*if \(!ramoNaoExiste\(e\)\) bloqueios\.push\(/.test(src);
}
function mensagemRamo(src) {
  return /já existe no repositório \(de uma corrida anterior do agente/.test(src) && /apaga o ramo/.test(src) &&
    /O nome do ramo não se pode mudar: tem de ser agente\/nivel-\$\{N\}/.test(src) && !/muda o ramo na Issue/.test(src);
}
ok(so404(PROPOR), '(c) só um 404 devia querer dizer «o ramo não existe»');
ok(mensagemRamo(PROPOR), '(c) a mensagem do ramo já existente devia dizer o que fazer');

// (d) versões antigas falham
const ANTIGO_INTERRUPT = '  } finally {\n    clearTimeout(relogio);\n  }\n  if (esgotou) {\n    try {\n      await client.beta.sessions.events.send(sessao.id, { events: [{ type: \'user.interrupt\' }] });\n    } catch {\n      /* já estava parada */\n    }\n  }\n';
ok(!interruptNoFinally(ANTIGO_INTERRUPT), '(d) o interrupt só com o tempo esgotado devia falhar');
ok(!limiteComMaximo(PROPOR.replace('const LIMITE_MAXIMO = 2000;', '')), '(d) sem o máximo devia falhar');
ok(!so404(PROPOR.replace(/\} catch \(e\) \{\n\s*\/\/[^\n]*\n\s*if \(!ramoNaoExiste\(e\)\)[^\n]*\n/, '} catch {\n')), '(d) aceitar qualquer erro como «não existe» devia falhar');
ok(!mensagemRamo(PROPOR.replace(/bloqueios\.push\(\n\s*`O ramo[\s\S]*?\n\s*\);/, 'bloqueios.push(`O ramo ${bloco.ramo} já existe no repositório; apaga-o (ou muda o ramo na Issue) antes de voltar a correr.`);')), '(d) a mensagem antiga do ramo devia falhar');

if (falhas) { console.log(falhas + ' falha(s)'); process.exit(1); }
console.log('OK');
