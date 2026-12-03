// Simulacao de gargalo N+1: 1 consulta de pedidos + N consultas de cliente!
const delay = (ms) => new Promise(r => setTimeout(r, ms));

const pedidosDB = Array.from({ length: 40 }, (_, i) => ({
  id: i + 1, clienteId: (i % 5) + 1, total: 100 + i
}));
const clientesDB = {
  1: 'Maria', 2: 'João', 3: 'Carla', 4: 'Pedro', 5: 'Lucas'
};

async function buscarPedidos() {
  await delay(15); // 1 query
  return pedidosDB;
}
async function buscarClientePorId(id) {
  await delay(15); // 15ms por query!
  return clientesDB[id];
}

// VERSÃO LENTA (N+1)
async function listarPedidosComCliente_LENTO() {
  const inicio = Date.now();
  const pedidos = await buscarPedidos();
  for (const p of pedidos) {
    p.clienteNome = await buscarClientePorId(p.clienteId); // N+1!
  }
  console.log(`Tempo LENTO: ${Date.now() - inicio}ms`);
  return pedidos;
}

listarPedidosComCliente_LENTO();
// Desafio: crie listarPedidosComCliente_OTIMIZADO() usando batching/JOIN em memória e compare o tempo!
