# Passo a Passo do Aluno — Aula 08 (03/12/2026)

## O que você vai precisar
- **VS Code** + terminal integrado com **Node.js**
- Arquivo desta pasta: [`api-n-mais-1.js`](./api-n-mais-1.js) e [`situacao-problema.md`](./situacao-problema.md)

---

## Etapa 1 — Pesquisa Explícita (O que você aprende na prática)
1. **Problema N+1:** *Como o problema de consultas N+1 acontece em loops e como resolver usando `JOIN` / `include` / `Map` em memória?*
   - **Aprendizado palpável:** reduzir centenas de idas lentas ao banco de dados para apenas 1 ou 2 consultas rápidas.
2. **Tracing (Trace vs. Span):** *Qual a diferença entre Trace e Span no Tracing Distribuído (Jaeger / Grafana Tempo)?*
   - **Aprendizado palpável:** descobrir exatamente em qual camada (Gateway, Auth ou Banco) a requisição gastou tempo.
3. **Profiling & Flamegraph:** *O que significa uma barra horizontal larga em um Flamegraph?*
   - **Aprendizado palpável:** identificar exatamente qual função do código está consumindo mais CPU.

---

## Etapa 2 — Mão na Massa no VS Code
1. No terminal do VS Code, meça o tempo atual (lento):
   ```bash
   node materiais/api-n-mais-1.js
   ```
   Anote o tempo exibido (`Tempo LENTO: ...ms`).
2. Abra [`api-n-mais-1.js`](./api-n-mais-1.js) e implemente `listarPedidosComCliente_OTIMIZADO()`:
   - Extraia os `clienteId` únicos dos pedidos;
   - Busque esses clientes em lote (ex: com `Promise.all`) e guarde em um `Map` (`id -> nome`);
   - Preencha `p.clienteNome` consultando o `Map` em memória (sem `await` dentro do `for`!).
3. Meça o novo tempo executando `node materiais/api-n-mais-1.js` e calcule a % de ganho.

---

## Etapa 3 — Estudo de Caso (Situação-Problema)
- Abram [`situacao-problema.md`](./situacao-problema.md) (*Sistema "HTTP 200" Levando 10 Segundos*) e respondam em squad aos 3 pontos.

---

## Checklist Final de Conclusão
- [ ] Medi e anotei o tempo ANTES (`Tempo LENTO`).
- [ ] Implementei `listarPedidosComCliente_OTIMIZADO()` eliminando o `await` no loop.
- [ ] Medi e comprovei a redução expressiva de tempo DEPOIS.
- [ ] Resolvi em squad o estudo de caso em [`situacao-problema.md`](./situacao-problema.md).
