const servicos = [
  {
    nome: "Formatação de computadores",
    descricao: "Reinstalação do sistema operacional com backup dos seus arquivos.",
    preco: 80,
    icone: "💻"
  },
  {
    nome: "Limpeza e manutenção de computadores",
    descricao: "Limpeza interna, troca de pasta térmica e revisão dos componentes.",
    preco: 100,
    icone: "🧹"
  },
  {
    nome: "Montagem de computadores",
    descricao: "Montagem completa do seu PC com organização dos cabos e testes.",
    preco: 150,
    icone: "🔧"
  },
  {
    nome: "Instalação de programas",
    descricao: "Instalação e configuração dos programas que você precisa.",
    preco: 50,
    icone: "💿"
  },
  {
    nome: "Diagnóstico de problemas",
    descricao: "Análise do computador para identificar falhas de hardware ou software.",
    preco: 60,
    icone: "🔍"
  },
  {
    nome: "Configuração de redes e Wi-Fi",
    descricao: "Instalação e configuração de roteadores, redes cabeadas e Wi-Fi.",
    preco: 90,
    icone: "📶"
  }
];

// Cria um card reutilizável para cada serviço
function criarCard(servico) {
  const card = document.createElement("article");
  card.className = "card";

  const icone = document.createElement("div");
  icone.className = "icone";
  icone.textContent = servico.icone;

  const nome = document.createElement("h3");
  nome.textContent = servico.nome;

  const descricao = document.createElement("p");
  descricao.className = "descricao";
  descricao.textContent = servico.descricao;

  const preco = document.createElement("p");
  preco.className = "preco";
  preco.textContent = servico.preco.toLocaleString(
    "pt-BR",
    { style: "currency", currency: "BRL" }
  );

  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = "Solicitar serviço";

  botao.addEventListener("click", function() {
    alert("Serviço solicitado: " + servico.nome);
  });

  card.append(icone, nome, descricao, preco, botao);
  return card;
}

// Exibe cada card no catálogo
function mostrarServicos() {
  const lista = document.getElementById(
    "lista-servicos"
  );

  servicos.forEach(function(servico) {
    const card = criarCard(servico);
    lista.appendChild(card);
  });
}

mostrarServicos();
