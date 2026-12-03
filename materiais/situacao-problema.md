# Estudo de Caso (Situação-Problema) — Aula 08: A Black Friday "HTTP 200" que Travava em 10 Segundos

> **Tempo sugerido em squad:** 45 minutos  
> **Objetivo:** Resolver um incidente realista de desempenho e sustentação conectando **tudo o que vocês aprenderam na UC12 até hoje (Aulas 01 a 08)**.

---

## O Cenário (Leia com atenção)

Durante a campanha de fim de ano de um marketplace, o sistema não retornou nenhum erro `500` — todas as rotas respondiam `200 OK`. Porém, os clientes começaram a abandonar o carrinho porque a tela **"Meus Pedidos"** demorava **10 segundos** para carregar.

Ao investigar o caso, a equipe de sustentação encontrou o seguinte cenário:

1. **Waterfall do Trace de uma requisição (`trace_id: tr-8841`, Total: `10.120ms`):**
   - `API Gateway`: `15ms`
   - `Auth Service`: `45ms`
   - `PedidoService.listarComItens()`: `10.060ms` (1 query inicial buscando 200 pedidos + **200 queries sequenciais** dentro de um `for` buscando os itens de cada pedido).
2. **Logs e Vazamento:** O terminal registrava apenas `"carregando pedidos do email joao@gmail.com cpf 111.222.333-44"` sem `correlation_id`, sem nível de log e sem JSON.
3. **Histórico no Git:** Na última semana entraram **24 commits** na `main` (incluindo um `"melhoria na lista"` sem Code Review e sem atualização de versão/Changelog).
4. **Decisão apressada:** Um gestor sugeriu *"dobrar a memória RAM do servidor agora"* e o time tem 5 cards acumulados em `Em Análise` sem limite de WIP.

---

## Missão do Squad (Entreguem a Solução Integrada)

### 1. Triagem, Tipo de Manutenção e Kanban (Aulas 01 e 02)
- Classifiquem esse atendimento nos **4 tipos de manutenção** (Corretiva, Evolutiva, Preventiva, Adaptativa).
- Definam a prioridade (`P1`–`P4`) na matriz **Impacto × Urgência** e como organizar o **Kanban** com limite de WIP para destravar as 5 análises paradas.

### 2. Diagnóstico de Desempenho: Trace, N+1 e Profiling (Aula 08 — Hoje)
- Por que **dobrar a memória RAM NÃO resolve** esse problema de `10.060ms`?
- Expliquem usando **Trace e Spans** onde está o gargalo e como o **problema N+1** está acontecendo no código.
- Qual solução técnica aplicar para derrubar esses 10 segundos para milissegundos? E quando vocês usariam um **Flamegraph (Profiling)** se a lentidão fosse cálculo pesado de CPU em vez de banco?

### 3. Debugging, Logs Estruturados e LGPD (Aulas 06 e 07)
- Como reproduzir e medir essa lentidão localmente no VS Code sem chutar alterações?
- Reescrevam a linha de log do cenário em **JSON estruturado** com `level`, `correlation_id`, `trace_id`, `latency_ms` e mascaramento LGPD (`[REDACTED]`).

### 4. Git, Versionamento e Fluxo Seguro (Aulas 04 e 05)
- Se não soubessem qual dos **24 commits** introduziu a lentidão, qual comando Git usar e em quantos passos no máximo ele encontraria?
- Qual fluxo de **branch + PR + Code Review**, prefixo **Conventional Commit** (`perf:` ou `fix:`), dígito **SemVer** e registro no **`CHANGELOG.md`** aplicar ao entregar a otimização?

### 5. Comunicação e Blameless Postmortem (Aula 03)
- Escrevam um comunicado curto (3–4 linhas) para a diretoria explicando por que não vamos gastar dinheiro dobrando RAM e o que está sendo feito.
- Apliquem os **5 Porquês** (sem culpar ninguém) e listem **3 ações preventivas** com dono e DoD.

---

## Atividade Extra (Bônus — para quem terminar antes do horário)

1. **Código Otimizado + Teste de Performance:** Escrevam no papel ou no VS Code o pseudocódigo/JS de como ficaria `PedidoService.listarComItens()` usando `Map` / `IN (...)` (batching) em vez do loop N+1, e um `console.log(JSON.stringify(...))` medindo `latency_ms`.
2. **Checklist de Code Review Anti-N+1:** Criem 4 itens de verificação obrigatórios para todo Pull Request que mexer com banco de dados ou listas.
