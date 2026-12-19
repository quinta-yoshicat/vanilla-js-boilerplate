#!/usr/bin/env node
// A CI dos testes (.github/workflows/testes.yml) e o checkout do agente-ler.yml. Só LÊ os ficheiros; não corre a CI.
//
// Prova:
//  (a) o testes.yml corre em pull_request (master), à mão, em push na master e uma vez por semana (schedule);
//  (b) o filtro do job das festas apanha qualquer mudança em js/ e dados/ (e o próprio teste), e não o resto
//      (README, CSS do index.html, outros scripts); na corrida semanal corre sempre;
//  (c) cada teste corre com um limite de tempo (timeout), e um teste que passa do tempo falha com o nome;
//  (d) o verificar-escutar-porta.js lê a cópia guardada de js/proteger.js de b2ea33f (scripts/copias/) e a CI já não
//      depende de o commit b2ea33f existir no clone;
//  (e) os checkouts do testes.yml e do agente-ler.yml não guardam credenciais (persist-credentials: false);
//  (f) prova que cada regra apanha a versão antiga (o testes.yml e o agente-ler.yml da master antes desta mudança).
//
// Uso: node scripts/verificar-testes-yml.js
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const ler = function (f) { return fs.readFileSync(path.join(RAIZ, f), 'utf8'); };
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

function filtroFestas(y) {
  const m = /grep -Eq '([^']+)'/.exec(y);
  return m ? new RegExp(m[1], 'm') : null;
}
const R = {
  gatilhos: function (y) {
    return /^on:\s*\n\s+pull_request:\s*\n\s+branches: \["master"\]/m.test(y) && /\n  workflow_dispatch:\s*\n/.test(y) &&
      /\n  push:\s*\n\s+branches: \["master"\]/.test(y) && /\n  schedule:\s*\n(?:\s*#[^\n]*\n)*\s+- cron: "[^"]+"/.test(y);
  },
  festas: function (y) {
    const re = filtroFestas(y);
    if (!re) return false;
    const sim = ['js/main.js', 'js/festas.js', 'dados/niveis.js', 'dados/pacotes/festa_natal/x.md', 'scripts/verificar-festas.js'];
    const nao = ['README.md', 'index.html', 'scripts/verificar-nuvem.js', 'assets/ecras/a.jpg', 'bot/src/index.js', 'xjs/a.js'];
    return sim.every(function (f) { return re.test(f); }) && nao.every(function (f) { return !re.test(f); }) &&
      /"\$EVENTO" = "schedule"/.test(y);
  },
  tempo: function (y) { return /timeout (?:--kill-after=\d+ )?"\$TEMPO_POR_TESTE" node "\$f"/.test(y) && /TEMPO_POR_TESTE: \d+/.test(y) && /passou de/.test(y); },
  copia: function (y, escutar) {
    return !/git show b2ea33f/.test(y) && /scripts\/copias\/proteger-b2ea33f\.js\.txt/.test(y) &&
      /proteger-b2ea33f\.js\.txt/.test(escutar) && fs.existsSync(path.join(RAIZ, 'scripts', 'copias', 'proteger-b2ea33f.js.txt'));
  },
  credenciais: function (y) {
    const checkouts = y.split('uses: actions/checkout@').slice(1);
    return checkouts.length > 0 && checkouts.every(function (c) { return /^[^\n]*\n(?:\s+(?:with:|#[^\n]*|[a-z-]+: [^\n]*)\n)*?\s+persist-credentials: false/.test(c); });
  }
};

const T = ler('.github/workflows/testes.yml');
const A = ler('.github/workflows/agente-ler.yml');
const E = ler('scripts/verificar-escutar-porta.js');
ok(R.gatilhos(T), '(a) o testes.yml devia correr em pull_request, workflow_dispatch, push na master e schedule');
ok(R.festas(T), '(b) o filtro das festas devia apanhar js/ e dados/ (e só isso, mais o próprio teste) e correr sempre na semanal');
ok(R.tempo(T), '(c) cada teste devia ter um limite de tempo');
ok(R.copia(T, E), '(d) a cópia de js/proteger.js de b2ea33f devia estar em scripts/copias/ e ser usada');
ok(R.credenciais(T), '(e) os checkouts do testes.yml deviam ter persist-credentials: false');
ok(R.credenciais(A), '(e) o checkout do agente-ler.yml devia ter persist-credentials: false');

// (f) a versão antiga falha cada regra
const T_ANTIGO = T.replace(/\n  push:\s*\n\s+branches: \["master"\]\n  schedule:\n(?:\s*#[^\n]*\n)?\s+- cron: "[^"]+"\n/, '\n');
ok(!R.gatilhos(T_ANTIGO), '(f) sem push/schedule devia falhar');
const F_ANTIGO = T.replace(/grep -Eq '[^']+'/, "grep -Eq '^(js/festas\\.js|dados/pacotes/festa_[^/]*|scripts/verificar-festas\\.js)$'");
ok(!R.festas(F_ANTIGO), '(f) o filtro antigo das festas devia falhar');
ok(!R.tempo(T.replace(/timeout --kill-after=10 "\$TEMPO_POR_TESTE" node "\$f"/, 'node "$f"')), '(f) sem timeout devia falhar');
ok(!R.copia(T.replace('test -f scripts/copias/proteger-b2ea33f.js.txt', 'git show b2ea33f:js/proteger.js >/dev/null'), E), '(f) depender do git show b2ea33f devia falhar');
ok(!R.credenciais(A.replace(/\n\s+with:\n\s+# [^\n]*\n\s+persist-credentials: false/, '')), '(f) o agente-ler.yml sem persist-credentials devia falhar');

if (falhas) { console.log(falhas + ' falha(s)'); process.exit(1); }
console.log('OK');
