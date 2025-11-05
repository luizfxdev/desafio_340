// Elementos do DOM
const elementoAtualInput = document.getElementById('elemento-atual');
const comandosInput = document.getElementById('comandos');
const combaterBtn = document.getElementById('combater-btn');
const retornarBtn = document.getElementById('retornar-btn');
const resultadoSection = document.getElementById('resultado-section');
const resultadoConteudo = document.getElementById('resultado-conteudo');
const playAudioBtn = document.getElementById('play-audio');
const pauseAudioBtn = document.getElementById('pause-audio');
const themeAudio = document.getElementById('theme-audio');

// Controles de áudio
playAudioBtn.addEventListener('click', () => {
  themeAudio.play();
});

pauseAudioBtn.addEventListener('click', () => {
  themeAudio.pause();
});

// Ordem dos elementos
const elementos = ['terra', 'agua', 'fogo', 'vento', 'gelo', 'raio', 'veneno'];

// Função principal: gritarDragonrend
function gritarDragonrend(elementoAtual, comandos) {
  const passos = [];
  let elementoAtualNormalizado = elementoAtual.toLowerCase().trim();

  // Validar se o elemento inicial existe
  if (!elementos.includes(elementoAtualNormalizado)) {
    return {
      erro: true,
      mensagem: `Elemento inicial "${elementoAtual}" não é válido. Use: ${elementos.join(', ')}`
    };
  }

  passos.push(`🐉 Estado inicial do dragão: <strong>${elementoAtualNormalizado}</strong>`);

  let capturado = false;
  let estadoCaptura = null;

  // Processar cada comando
  for (let i = 0; i < comandos.length; i++) {
    const comando = comandos[i].toLowerCase().trim();

    if (comando === 'mudar') {
      const indexAtual = elementos.indexOf(elementoAtualNormalizado);
      const proximoIndex = (indexAtual + 1) % elementos.length;
      const elementoAnterior = elementoAtualNormalizado;
      elementoAtualNormalizado = elementos[proximoIndex];

      passos.push(
        `⚡ Comando ${
          i + 1
        }: <strong>MUDAR</strong> - Dragão muda de ${elementoAnterior} para <strong>${elementoAtualNormalizado}</strong>`
      );
    } else if (comando === 'capturar') {
      passos.push(
        `🎯 Comando ${
          i + 1
        }: <strong>CAPTURAR</strong> - Tentando capturar no estado <strong>${elementoAtualNormalizado}</strong>`
      );
      capturado = true;
      estadoCaptura = elementoAtualNormalizado;
      break; // Captura encerra a sequência
    } else {
      return {
        erro: true,
        mensagem: `Comando "${comando}" não reconhecido. Use apenas "mudar" ou "capturar"`
      };
    }
  }

  // Resultado final
  let mensagemFinal;
  if (capturado) {
    mensagemFinal = `✅ Dragão capturado no estado: <strong>${estadoCaptura}</strong>`;
  } else {
    mensagemFinal = `❌ Falha ao capturar no estado: <strong>${elementoAtualNormalizado}</strong>`;
  }

  return {
    erro: false,
    passos: passos,
    resultado: mensagemFinal,
    capturado: capturado
  };
}

// Evento do botão COMBATER
combaterBtn.addEventListener('click', () => {
  const elementoAtual = elementoAtualInput.value.trim();
  const comandosTexto = comandosInput.value.trim();

  // Validar inputs
  if (!elementoAtual || !comandosTexto) {
    mostrarResultado({
      erro: true,
      mensagem: 'Por favor, preencha o elemento inicial e os comandos!'
    });
    return;
  }

  // Processar comandos (separados por vírgula)
  const comandos = comandosTexto.split(',').map(cmd => cmd.trim());

  // Executar a função
  const resultado = gritarDragonrend(elementoAtual, comandos);

  // Mostrar resultado
  mostrarResultado(resultado);
});

// Evento do botão RETORNAR
retornarBtn.addEventListener('click', () => {
  elementoAtualInput.value = '';
  comandosInput.value = '';
  resultadoSection.classList.remove('show');
  resultadoConteudo.innerHTML = '';
});

// Função para exibir o resultado
function mostrarResultado(resultado) {
  resultadoConteudo.innerHTML = '';

  if (resultado.erro) {
    resultadoConteudo.innerHTML = `
            <div class="passo erro">
                ⚠️ ${resultado.mensagem}
            </div>
        `;
  } else {
    // Mostrar passos
    resultado.passos.forEach((passo, index) => {
      setTimeout(() => {
        const passoDiv = document.createElement('div');
        passoDiv.className = 'passo';
        passoDiv.innerHTML = passo;
        resultadoConteudo.appendChild(passoDiv);
      }, index * 200);
    });

    // Mostrar resultado final
    setTimeout(() => {
      const resultadoFinalDiv = document.createElement('div');
      resultadoFinalDiv.className = 'resultado-final';
      resultadoFinalDiv.innerHTML = resultado.resultado;
      resultadoConteudo.appendChild(resultadoFinalDiv);
    }, resultado.passos.length * 200 + 300);
  }

  resultadoSection.classList.add('show');
}

// Permitir Enter para executar
elementoAtualInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') {
    comandosInput.focus();
  }
});

comandosInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') {
    combaterBtn.click();
  }
});
