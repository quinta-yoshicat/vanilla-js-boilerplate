// Agente (ler): cria um agente (Managed Agents) que LÊ o jogo e escreve um relatório. Só leitura.
// Corre no workflow .github/workflows/agente-ler.yml. Em ensaio não chama a API.
// Nunca escreve segredos: tudo o que vai para o registo passa por limpar().
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO_URL = 'https://github.com/quinta-yoshicat/vanilla-js-boilerplate';
const MONTAGEM = '/workspace/jogo';
const TEMPO_MAX_MS = 25 * 60 * 1000;
const MENSAGEM =
  'Faz a leitura do jogo em /workspace/jogo e escreve o relatório, conforme as tuas instruções';

const ENSAIO = String(process.env.ENSAIO).toLowerCase() !== 'false';
const MODELO = (process.env.MODELO || 'claude-sonnet-5-5').trim();
const LIMITE = String(process.env.LIMITE_CENTIMOS || '600').trim();
const ANTHROPIC_KEY = process.env.ANTHROPIC_KEY || '';
const GITHUB_LER = process.env.GITHUB_LER || '';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const pastaTemp = process.env.RUNNER_TEMP || '/tmp';
const ficheiroRelatorio = path.join(pastaTemp, 'relatorio-agente-ler.md');
const hoje = new Date().toISOString().slice(0, 10);

// ---------- Segredos: nunca em registos ----------
function limpar(texto) {
  let t = String(texto ?? '');
  for (const s of [ANTHROPIC_KEY, GITHUB_LER]) {
    if (s && s.length >= 4) t = t.split(s).join('«segredo»');
  }
  return t;
}
function log(...partes) {
  console.log(limpar(partes.join(' ')));
}
function resumo(texto) {
  const alvo = process.env.GITHUB_STEP_SUMMARY;
  if (alvo) fs.appendFileSync(alvo, limpar(texto) + '\n');
}
function falhar(mensagem) {
  log('ERRO:', mensagem);
  resumo(`\n**Parou:** ${mensagem}\n`);
  process.exitCode = 1;
}
function erroCurto(e) {
  const estado = e && e.status ? `HTTP ${e.status}: ` : '';
  return limpar(estado + (e && e.message ? e.message : String(e))).slice(0, 600);
}

// ---------- Validação das entradas ----------
// Limite de custo: número inteiro de cêntimos, de 1 até LIMITE_MAXIMO (2000 cêntimos = 20,00 USD), para um engano no input
// (ex.: «60000» em vez de «600») não deixar uma corrida gastar centenas de dólares.
const LIMITE_MAXIMO = 2000;
if (!/^[1-9][0-9]*$/.test(LIMITE)) {
  falhar(`limite_centimos tem de ser um número inteiro de cêntimos maior que 0 (recebi «${limpar(LIMITE).slice(0, 20)}»).`);
  process.exit(1);
}
if (Number(LIMITE) > LIMITE_MAXIMO) {
  falhar(`limite_centimos não pode passar de ${LIMITE_MAXIMO} cêntimos (${(LIMITE_MAXIMO / 100).toFixed(2).replace('.', ',')} USD); recebi ${LIMITE}.`);
  process.exit(1);
}
if (!/^[A-Za-z0-9._-]+$/.test(MODELO)) {
  falhar('O nome do modelo tem caracteres que não são aceites.');
  process.exit(1);
}
const dolares = (Number(LIMITE) / 100).toFixed(2).replace('.', ',');

const instrucoesCaminho = path.join(aqui, 'AGENTE-LER.md');
if (!fs.existsSync(instrucoesCaminho)) {
  falhar('Falta o ficheiro mestre/AGENTE-LER.md.');
  process.exit(1);
}
const instrucoes = fs.readFileSync(instrucoesCaminho, 'utf8');

// ---------- Ensaio ----------
if (ENSAIO) {
  const faltam = [];
  if (!ANTHROPIC_KEY) faltam.push('AGENTE_ANTHROPIC_KEY_CLAUDE_CODE');
  if (!GITHUB_LER) faltam.push('AGENTE_GITHUB_LER');
  const linhas = [
    '## Agente (ler): ENSAIO',
    '',
    'Não chamei a API e não criei nada.',
    '',
    '**Segredos**',
    `- AGENTE_ANTHROPIC_KEY_CLAUDE_CODE: ${ANTHROPIC_KEY ? 'existe' : 'FALTA'}`,
    `- AGENTE_GITHUB_LER: ${GITHUB_LER ? 'existe' : 'FALTA'}`,
    '',
    '**Em modo a sério faria**',
    `1. Criar um agente com o modelo \`${MODELO}\` e as instruções de \`mestre/AGENTE-LER.md\` (${instrucoes.length} caracteres), sem pesquisa nem busca na internet.`,
    '2. Criar um ambiente na nuvem com rede limitada (sem gestores de pacotes, nunca sem restrições).',
    `3. Criar uma sessão com limite de custo de ${LIMITE} cêntimos (${dolares} USD) e montar \`${REPO_URL}\` em \`${MONTAGEM}\`, só para leitura, com o token AGENTE_GITHUB_LER.`,
    `4. Enviar a mensagem «${MENSAGEM}» e juntar as respostas do agente (tempo máximo: 25 minutos).`,
    '5. Ler a sessão e escrever aqui o estado, o motivo de paragem e o custo que a API devolver.',
    '6. Publicar o relatório numa Issue («Relatório do Agente (leitura) ' + hoje + '») e neste resumo; se as Issues estiverem desativadas, ficam só o resumo e um artefacto.',
    '7. Arquivar o agente e apagar o ambiente desta corrida.',
    '',
  ];
  resumo(linhas.join('\n'));
  log('Ensaio: não chamei a API.');
  if (faltam.length) {
    falhar(`Faltam segredos: ${faltam.join(', ')} (Settings, Secrets and variables, Actions).`);
  } else {
    log('Segredos presentes. Ensaio concluído.');
  }
  process.exit(process.exitCode || 0);
}

// ---------- Modo a sério ----------
if (!ANTHROPIC_KEY || !GITHUB_LER) {
  falhar('Faltam segredos (AGENTE_ANTHROPIC_KEY_CLAUDE_CODE e/ou AGENTE_GITHUB_LER).');
  process.exit(1);
}

const { default: Anthropic } = await import('@anthropic-ai/sdk');
const client = new Anthropic({ apiKey: ANTHROPIC_KEY });

let agente = null;
let ambiente = null;
let sessao = null;
let relatorio = '';
let ultimoUso = null;
let motivoParagem = 'desconhecido';
let erros = [];

try {
  // 1) Agente
  agente = await client.beta.agents.create({
    name: `Agente (ler) ${hoje}`,
    model: MODELO,
    system: instrucoes,
    tools: [
      {
        type: 'agent_toolset_20260401',
        configs: [
          { name: 'web_search', enabled: false },
          { name: 'web_fetch', enabled: false },
        ],
      },
    ],
  });
  log('Agente criado:', agente.id);

  // 2) Ambiente: rede limitada, sem gestores de pacotes. Nunca «unrestricted».
  ambiente = await client.beta.environments.create({
    name: `agente-ler-${hoje}-${Date.now()}`,
    config: {
      type: 'cloud',
      networking: { type: 'limited', allow_package_managers: false },
    },
  });
  log('Ambiente criado:', ambiente.id);

  // 3) Sessão
  sessao = await client.beta.sessions.create({
    agent: { type: 'agent', id: agente.id, version: agente.version },
    environment_id: ambiente.id,
    title: `Agente (ler) ${hoje}`,
    budget: { type: 'limit', max_list_cost: { amount: LIMITE, currency: 'USD' } },
    resources: [
      {
        type: 'github_repository',
        url: REPO_URL,
        mount_path: MONTAGEM,
        authorization_token: GITHUB_LER,
      },
    ],
  });
  log('Sessão criada:', sessao.id);
  log(`Vista na consola: https://platform.claude.com/workspaces/default/sessions/${sessao.id}`);

  // 4) Stream primeiro, mensagem depois
  const ac = new AbortController();
  let esgotou = false;
  const relogio = setTimeout(() => {
    esgotou = true;
    ac.abort();
  }, TEMPO_MAX_MS);

  try {
    const stream = await client.beta.sessions.events.stream(sessao.id, { signal: ac.signal });
    await client.beta.sessions.events.send(sessao.id, {
      events: [{ type: 'user.message', content: [{ type: 'text', text: MENSAGEM }] }],
    });

    loop: for await (const ev of stream) {
      switch (ev.type) {
        case 'agent.message':
          for (const bloco of ev.content || []) {
            if (bloco.type === 'text') relatorio += bloco.text;
          }
          break;
        case 'agent.tool_use':
        case 'agent.mcp_tool_use':
          // Ninguém está a ver: o que ficar à espera de aprovação é recusado.
          if (ev.evaluated_permission === 'ask') {
            await client.beta.sessions.events.send(sessao.id, {
              events: [{ type: 'user.tool_confirmation', tool_use_id: ev.id, result: 'deny' }],
            });
            erros.push(`Pedido de ferramenta recusado (${ev.name || ev.type}).`);
          }
          break;
        case 'session.usage':
          ultimoUso = ev;
          break;
        case 'session.error':
          erros.push(limpar(JSON.stringify(ev.error ?? ev)).slice(0, 600));
          break;
        case 'session.status_idle': {
          const tipo = ev.stop_reason && ev.stop_reason.type;
          if (tipo !== 'requires_action') {
            motivoParagem = tipo || 'sem motivo indicado';
            break loop;
          }
          break;
        }
        case 'session.status_terminated':
          motivoParagem = 'sessão terminada';
          break loop;
        default:
          break;
      }
    }
    if (esgotou) motivoParagem = 'tempo esgotado (25 minutos)';
  } catch (e) {
    if (esgotou || ac.signal.aborted) {
      motivoParagem = 'tempo esgotado (25 minutos)';
    } else {
      erros.push(`Erro no stream: ${erroCurto(e)}`);
      motivoParagem = 'erro no stream';
    }
  } finally {
    clearTimeout(relogio);
    // Interromper SEMPRE (tempo esgotado, erro no stream, fim normal ou exceção): uma sessão que ficasse a correr
    // continuava a gastar até ao limite de custo. Numa sessão já parada não faz nada.
    try {
      await client.beta.sessions.events.send(sessao.id, { events: [{ type: 'user.interrupt' }] });
    } catch {
      /* já estava parada */
    }
  }

  // 5) Estado, motivo e custo (só o que a API devolve)
  let leitura = null;
  try {
    leitura = await client.beta.sessions.retrieve(sessao.id);
  } catch (e) {
    erros.push(`Não consegui ler a sessão: ${erroCurto(e)}`);
  }
  const cru = (v) => '```json\n' + limpar(JSON.stringify(v, null, 2)) + '\n```';
  const estado = [
    '## Agente (ler): estado da sessão',
    '',
    `- Sessão: \`${sessao.id}\``,
    `- Modelo: \`${MODELO}\``,
    `- Estado: ${leitura && leitura.status ? leitura.status : 'não disponível'}`,
    `- Motivo de paragem: ${motivoParagem}`,
    `- Limite pedido: ${LIMITE} cêntimos (${dolares} USD)`,
  ];
  if (leitura && leitura.usage !== undefined) estado.push('', '**Uso (devolvido pela sessão)**', cru(leitura.usage));
  else if (ultimoUso) estado.push('', '**Uso (último evento session.usage)**', cru(ultimoUso));
  else estado.push('', 'A sessão não devolveu campos de uso ou de custo.');
  if (leitura && leitura.stats !== undefined) estado.push('', '**Estatísticas de tempo**', cru(leitura.stats));
  if (erros.length) estado.push('', '**Avisos e erros**', ...erros.map((x) => `- ${x}`));
  estado.push('');
  resumo(estado.join('\n'));
  log('Estado:', leitura && leitura.status, '| paragem:', motivoParagem);

  // 6) Relatório
  const texto = relatorio.trim();
  if (!texto) {
    falhar(
      'O agente não devolveu nenhum relatório. Se o clone do jogo falhou, o ambiente não deixa chegar ao repositório; ' +
        'não mudo a rede para «sem restrições» por minha conta. Vê os avisos acima.'
    );
  } else {
    const cabecalho = `# Relatório do Agente (leitura) ${hoje}\n\n`;
    const completo = cabecalho + texto + '\n';
    fs.writeFileSync(ficheiroRelatorio, limpar(completo));
    resumo('## Relatório do Agente (leitura)\n\n' + limpar(texto) + '\n');

    const limiteIssue = 60000;
    let corpo = limpar(texto);
    if (corpo.length > limiteIssue) {
      corpo = corpo.slice(0, limiteIssue) + '\n\n_(Cortado: o relatório completo está no resumo da corrida e no artefacto.)_';
    }
    const corpoFicheiro = path.join(pastaTemp, 'relatorio-agente-ler-issue.md');
    fs.writeFileSync(corpoFicheiro, corpo + '\n');
    try {
      const url = execFileSync(
        'gh',
        [
          'issue', 'create',
          '--repo', process.env.REPO,
          '--title', `Relatório do Agente (leitura) ${hoje}`,
          '--body-file', corpoFicheiro,
        ],
        { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }
      ).trim();
      log('Issue criada:', url);
      resumo(`\n**Issue:** ${url}\n`);
    } catch (e) {
      const msg = limpar(e && e.stderr ? e.stderr : e.message).slice(0, 300);
      log('Não consegui abrir a Issue (as Issues podem estar desativadas):', msg);
      resumo(`\nNão abri a Issue (${msg}). O relatório fica neste resumo e no artefacto «relatorio-agente-ler».\n`);
    }
  }
} catch (e) {
  falhar(`Falhou: ${erroCurto(e)}`);
} finally {
  // 7) Limpeza: agente arquivado, ambiente apagado (ou arquivado se não deixar apagar).
  if (agente) {
    try {
      await client.beta.agents.archive(agente.id);
      log('Agente arquivado.');
    } catch (e) {
      log('Não consegui arquivar o agente:', erroCurto(e));
    }
  }
  if (ambiente) {
    try {
      await client.beta.environments.delete(ambiente.id);
      log('Ambiente apagado.');
    } catch (e1) {
      try {
        await client.beta.environments.archive(ambiente.id);
        log('Ambiente arquivado (não deixou apagar).');
      } catch (e2) {
        log('Não consegui apagar nem arquivar o ambiente:', erroCurto(e2));
      }
    }
  }
}
