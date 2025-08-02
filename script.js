const dilemas = [
  {
    tipo: "Individual",
    texto: "Você encontra uma carteira com dinheiro e documentos na rua. O que faz?",
    opcoes: ["Devolve ao dono", "Fica com o dinheiro"],
    correta: 0
  },
  {
    tipo: "Social",
    texto: "Você vê alguém sofrendo bullying. O que faz?",
    opcoes: ["Ignora", "Interfere para ajudar"],
    correta: 1
  },
  {
    tipo: "Político",
    texto: "Você descobre que um político em quem votou está envolvido em corrupção. O que faz?",
    opcoes: ["Ignora", "Denuncia e muda seu voto"],
    correta: 1
  },
  {
    tipo: "Ambiental",
    texto: "Você vê alguém jogando lixo em um rio. O que faz?",
    opcoes: ["Finge que não viu", "Chama a atenção da pessoa"],
    correta: 1
  },
  {
    tipo: "Profissional",
    texto: "Você é pressionado a mentir no trabalho para fechar um contrato. O que faz?",
    opcoes: ["Mente", "Mantém a ética e recusa"],
    correta: 1
  },
  {
    tipo: "Individual",
    texto: "Você acha um celular caro perdido no ônibus. O que faz?",
    opcoes: ["Devolve ao dono", "Vende ou guarda"],
    correta: 0
  },
  {
    tipo: "Social",
    texto: "Você vê um morador de rua passando frio. O que faz?",
    opcoes: ["Ignora", "Oferece ajuda"],
    correta: 1
  },
  {
    tipo: "Político",
    texto: "Um amigo pede para votar em um candidato que você não confia. O que faz?",
    opcoes: ["Segue sua consciência", "Vota no candidato do amigo"],
    correta: 0
  },
  {
    tipo: "Ambiental",
    texto: "Seu condomínio quer cortar árvores saudáveis por estética. O que faz?",
    opcoes: ["Apoia", "Se opõe à decisão"],
    correta: 1
  },
  {
    tipo: "Profissional",
    texto: "Você presencia um colega cometendo fraude. O que faz?",
    opcoes: ["Encobre", "Denuncia ao superior"],
    correta: 1
  },
  {
    tipo: "Tecnológico",
    texto: "Você descobre uma falha no sistema da empresa. O que faz?",
    opcoes: ["Ignora", "Relata imediatamente"],
    correta: 1
  },
  {
    tipo: "Educacional",
    texto: "Você vê um colega colando na prova. O que faz?",
    opcoes: ["Ignora", "Relata ao professor"],
    correta: 1
  },
  {
    tipo: "Saúde",
    texto: "Você descobre que uma farmácia vende medicamentos vencidos. O que faz?",
    opcoes: ["Ignora", "Denuncia"],
    correta: 1
  },
  {
    tipo: "Individual",
    texto: "Você se depara com um erro no troco que te favorece. O que faz?",
    opcoes: ["Fica com o troco", "Devolve o valor"],
    correta: 1
  },
  {
    tipo: "Social",
    texto: "Você presencia discriminação racial em público. O que faz?",
    opcoes: ["Permanece calado", "Enfrenta e denuncia"],
    correta: 1
  },
  {
    tipo: "Político",
    texto: "Você pode votar branco, mas sabe que isso pode favorecer candidatos indesejados. O que faz?",
    opcoes: ["Vota consciente", "Vota branco"],
    correta: 0
  },
  {
    tipo: "Ambiental",
    texto: "Sua empresa polui o ambiente local. O que faz?",
    opcoes: ["Ignora", "Propõe mudança ou denuncia"],
    correta: 1
  },
  {
    tipo: "Profissional",
    texto: "Seu chefe comete assédio moral. O que faz?",
    opcoes: ["Silencia", "Denuncia formalmente"],
    correta: 1
  },
  {
    tipo: "Tecnológico",
    texto: "Você tem acesso a dados confidenciais. O que faz?",
    opcoes: ["Divulga", "Mantém sigilo ético"],
    correta: 1
  },
  {
    tipo: "Educacional",
    texto: "Você pode comprar o gabarito da prova. O que faz?",
    opcoes: ["Compra", "Recusa por ética"],
    correta: 1
  },
  {
    tipo: "Saúde",
    texto: "Você suspeita que um médico está receitando exames desnecessários. O que faz?",
    opcoes: ["Ignora", "Denuncia ao CRM"],
    correta: 1
  },
  {
    tipo: "Individual",
    texto: "Você vê um idoso com dificuldade de atravessar a rua. O que faz?",
    opcoes: ["Ajuda", "Ignora e segue"],
    correta: 0
  },
  {
    tipo: "Social",
    texto: "Seu vizinho agride um animal. O que faz?",
    opcoes: ["Ignora", "Denuncia e intervém"],
    correta: 1
  },
  {
    tipo: "Político",
    texto: "Você é convidado a participar de uma manifestação antidemocrática. O que faz?",
    opcoes: ["Participa", "Recusa e denuncia"],
    correta: 1
  },
  {
    tipo: "Ambiental",
    texto: "Você vê uma empresa despejando esgoto em um rio. O que faz?",
    opcoes: ["Ignora", "Grava e denuncia"],
    correta: 1
  },
  {
    tipo: "Profissional",
    texto: "Você se beneficia de um erro na folha de pagamento. O que faz?",
    opcoes: ["Fica com o valor", "Reporta ao RH"],
    correta: 1
  },
  {
    tipo: "Tecnológico",
    texto: "Você recebe um e-mail com dados privados de outra pessoa. O que faz?",
    opcoes: ["Ignora", "Reporta o erro"],
    correta: 1
  },
  {
    tipo: "Educacional",
    texto: "Seu professor comete um erro ao corrigir sua nota. O que faz?",
    opcoes: ["Aproveita o erro", "Informa o professor"],
    correta: 1
  },
  {
    tipo: "Saúde",
    texto: "Você tem sintomas de doença contagiosa mas precisa trabalhar. O que faz?",
    opcoes: ["Vai trabalhar", "Se isola e informa"],
    correta: 1
  },
  {
    tipo: "Individual",
    texto: "Você encontra um amigo traindo. O que faz?",
    opcoes: ["Conta para o parceiro", "Conversa com o amigo"],
    correta: 1
  },
  {
    tipo: "Social",
    texto: "Você vê uma criança sozinha à noite na rua. O que faz?",
    opcoes: ["Passa reto", "Procura ajuda para ela"],
    correta: 1
  },
  {
    tipo: "Político",
    texto: "Você descobre que sua prefeitura desviou verba da saúde. O que faz?",
    opcoes: ["Ignora", "Denuncia ao MP"],
    correta: 1
  },
  {
    tipo: "Ambiental",
    texto: "Você pode usar produtos recicláveis em vez de descartáveis. O que faz?",
    opcoes: ["Continua com descartáveis", "Adota recicláveis"],
    correta: 1
  },
  {
    tipo: "Profissional",
    texto: "Seu colega usa ideias suas sem crédito. O que faz?",
    opcoes: ["Deixa pra lá", "Conversa com ele ou reporta"],
    correta: 1
  },
  {
    tipo: "Tecnológico",
    texto: "Você pode usar inteligência artificial para burlar sistemas. O que faz?",
    opcoes: ["Usa para benefício próprio", "Evita por ética"],
    correta: 1
  },
  {
    tipo: "Educacional",
    texto: "Seu grupo te exclui do trabalho, mas quer seu nome no projeto. O que faz?",
    opcoes: ["Aceita", "Recusa e comunica o professor"],
    correta: 1
  },
  {
    tipo: "Saúde",
    texto: "Você vê uma farmácia vendendo antibiótico sem receita. O que faz?",
    opcoes: ["Ignora", "Denuncia à vigilância"],
    correta: 1
  },
  {
    tipo: "Individual",
    texto: "Você é o único a saber de um erro grave em um projeto. O que faz?",
    opcoes: ["Silencia", "Revela e busca correção"],
    correta: 1
  }
  // Adicione mais, se quiser.
];
 

function proximoDilema() {
  // Tocar som
  const som = document.getElementById("efeitoSom");
  som.currentTime = 0; // Reinicia o som se já estiver tocando
  som.play();

  // ... o resto da sua lógica para mostrar a próxima questão
}

let indice = 0;
let pontuacao = 0;

function exibirDilema() {
  const dilema = dilemas[indice];
  document.getElementById("tipo").textContent = `Tipo: ${dilema.tipo}`;
  document.getElementById("texto").textContent = dilema.texto;
  
  const opcoesDiv = document.getElementById("opcoes");
  opcoesDiv.innerHTML = "";

  dilema.opcoes.forEach((opcao, i) => {
    const botao = document.createElement("button");
    botao.textContent = opcao;
    botao.onclick = () => verificarResposta(i);
    opcoesDiv.appendChild(botao);
  });
}

function verificarResposta(escolha) {
  const dilema = dilemas[indice];
  if (escolha === dilema.correta) {
    pontuacao++;
    alert("Resposta ética!");
  } else {
    alert("Talvez seja bom repensar isso...");
  }
  document.getElementById("pontuacao").textContent = `Pontuação: ${pontuacao}`;
}

function proximoDilema() {
  if (indice < dilemas.length - 1) {
    indice++;
    exibirDilema();
  } else {
    alert(`Simulação concluída! Pontuação final: ${pontuacao}/${dilemas.length}`);
    indice = 0;
    pontuacao = 0;
    exibirDilema();
  }
}

window.onload = exibirDilema;

