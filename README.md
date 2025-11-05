# 🐉 Dovahkiin vs. Dragão Ancião: Desafio em Skyrim

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Skyrim](https://img.shields.io/badge/Skyrim-Themed-silver?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

> **Repositório:** [github.com/luizfxdev/desafio_340](https://github.com/luizfxdev/desafio_340)

## 📖 Sobre o Desafio

### Dovahkiin vs. Dragão Ancião 🐉⚔️

Você é o Dovahkiin, herói de Skyrim! Sua missão é derrotar o Dragão Ancião, mestre dos **sete elementos** — terra, água, fogo, vento, gelo, raio e veneno. Este dragão pode alternar livremente entre esses estados, tornando a batalha imprevisível!

Para vencê-lo, você deve criar uma função em JavaScript chamada `gritarDragonrend`, que simula o uso do grito Thu'um para alterar os elementos do dragão e tentar capturá-lo quando estiver vulnerável.

### 📋 Especificações do Desafio

**Função:** `gritarDragonrend(elementoAtual, comandos)`

**Parâmetros:**
- `elementoAtual`: uma string representando o elemento inicial do dragão (`"terra"`, `"agua"`, `"fogo"`, `"vento"`, `"gelo"`, `"raio"` ou `"veneno"`)
- `comandos`: um array de strings, cada uma sendo:
  - `"mudar"` - altera para o próximo elemento na ordem cíclica
  - `"capturar"` - tenta capturar o dragão no estado atual

**Ordem dos Elementos:**
```
terra → agua → fogo → vento → gelo → raio → veneno → terra (cíclico)
```

**Retorno:** Uma string informando o estado final do dragão e se a captura foi bem-sucedida.

### 📊 Exemplos de Uso

```javascript
// Exemplo 1
gritarDragonrend("fogo", ["mudar", "mudar", "capturar"]);
// Saída: "Dragão capturado no estado: gelo"

// Exemplo 2
gritarDragonrend("gelo", ["mudar", "capturar", "mudar"]);
// Saída: "Dragão capturado no estado: raio"

// Exemplo 3
gritarDragonrend("terra", ["mudar", "mudar", "mudar"]);
// Saída: "Falha ao capturar no estado: vento"
```

---

## 🎯 Aplicações em Projetos Reais

Esta solução pode ser adaptada para diversos cenários práticos:

### 1. **Sistemas de Estado Finito (FSM)**
- Máquinas de estado em jogos
- Fluxos de trabalho e processos
- Controladores de dispositivos IoT

### 2. **Validação de Sequências**
- Processos de autenticação multi-etapa
- Workflows de aprovação
- Sistemas de pipeline CI/CD

### 3. **Gerenciamento de Ciclos**
- Rotação de turnos em jogos
- Sistemas de agendamento circular
- Controle de recursos distribuídos

### 4. **Animações e Transições**
- Estados de componentes UI
- Navegação entre telas
- Controle de animações sequenciais

### 5. **Sistemas de Combate/RPG**
- Mecânicas de elementos
- Sistemas de fraqueza/resistência
- Gerenciamento de turnos

---

## 🔧 Lógica Técnica da Solução

### Estrutura de Dados

```javascript
const elementos = ["terra", "agua", "fogo", "vento", "gelo", "raio", "veneno"];
```

A solução utiliza um **array ordenado** para representar os estados do dragão, permitindo navegação circular através do **operador módulo**.

### Algoritmo Principal

```javascript
function gritarDragonrend(elementoAtual, comandos) {
    const passos = [];
    let elementoAtualNormalizado = elementoAtual.toLowerCase().trim();
    
    // Validação do elemento inicial
    if (!elementos.includes(elementoAtualNormalizado)) {
        return {
            erro: true,
            mensagem: `Elemento inicial "${elementoAtual}" não é válido. Use: ${elementos.join(', ')}`
        };
    }
    
    passos.push(`🐉 Estado inicial do dragão: <strong>${elementoAtualNormalizado}</strong>`);
    
    let capturado = false;
    let estadoCaptura = null;
    
    // Processamento iterativo dos comandos
    for (let i = 0; i < comandos.length; i++) {
        const comando = comandos[i].toLowerCase().trim();
        
        if (comando === "mudar") {
            // Transição circular usando aritmética modular
            const indexAtual = elementos.indexOf(elementoAtualNormalizado);
            const proximoIndex = (indexAtual + 1) % elementos.length;
            const elementoAnterior = elementoAtualNormalizado;
            elementoAtualNormalizado = elementos[proximoIndex];
            
            passos.push(`⚡ Comando ${i + 1}: <strong>MUDAR</strong> - Dragão muda de ${elementoAnterior} para <strong>${elementoAtualNormalizado}</strong>`);
            
        } else if (comando === "capturar") {
            passos.push(`🎯 Comando ${i + 1}: <strong>CAPTURAR</strong> - Tentando capturar no estado <strong>${elementoAtualNormalizado}</strong>`);
            capturado = true;
            estadoCaptura = elementoAtualNormalizado;
            break; // Captura é terminal
            
        } else {
            return {
                erro: true,
                mensagem: `Comando "${comando}" não reconhecido. Use apenas "mudar" ou "capturar"`
            };
        }
    }
    
    // Determinação do resultado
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
```

### Análise da Complexidade

- **Complexidade de Tempo:** `O(n)` onde `n` é o número de comandos
- **Complexidade de Espaço:** `O(n)` para armazenar o histórico de passos

### Conceitos Aplicados

1. **Aritmética Modular:** Navegação circular no array
   ```javascript
   proximoIndex = (indexAtual + 1) % elementos.length
   ```

2. **Validação de Entrada:** Normalização e verificação
   ```javascript
   elementoAtualNormalizado = elementoAtual.toLowerCase().trim();
   ```

3. **Early Return:** Otimização em caso de captura
   ```javascript
   if (comando === "capturar") {
       // ... lógica de captura
       break; // Encerra o loop
   }
   ```

4. **Immutabilidade Parcial:** O array `elementos` permanece constante

5. **Pattern Matching:** Switch implícito via condicionais

---

## 🎮 Exemplos de Entrada e Saída

### Teste 1: Captura Bem-Sucedida Simples
**Entrada:**
- Elemento: `"fogo"`
- Comandos: `["mudar", "mudar", "capturar"]`

**Saída:**
```
🐉 Estado inicial do dragão: fogo
⚡ Comando 1: MUDAR - Dragão muda de fogo para vento
⚡ Comando 2: MUDAR - Dragão muda de vento para gelo
🎯 Comando 3: CAPTURAR - Tentando capturar no estado gelo
✅ Dragão capturado no estado: gelo
```

### Teste 2: Captura com Ciclo Completo
**Entrada:**
- Elemento: `"veneno"`
- Comandos: `["mudar", "capturar"]`

**Saída:**
```
🐉 Estado inicial do dragão: veneno
⚡ Comando 1: MUDAR - Dragão muda de veneno para terra
🎯 Comando 2: CAPTURAR - Tentando capturar no estado terra
✅ Dragão capturado no estado: terra
```

### Teste 3: Falha - Sem Captura
**Entrada:**
- Elemento: `"agua"`
- Comandos: `["mudar", "mudar", "mudar"]`

**Saída:**
```
🐉 Estado inicial do dragão: agua
⚡ Comando 1: MUDAR - Dragão muda de agua para fogo
⚡ Comando 2: MUDAR - Dragão muda de fogo para vento
⚡ Comando 3: MUDAR - Dragão muda de vento para gelo
❌ Falha ao capturar no estado: gelo
```

### Teste 4: Captura Imediata
**Entrada:**
- Elemento: `"raio"`
- Comandos: `["capturar"]`

**Saída:**
```
🐉 Estado inicial do dragão: raio
🎯 Comando 1: CAPTURAR - Tentando capturar no estado raio
✅ Dragão capturado no estado: raio
```

### Teste 5: Múltiplas Mudanças
**Entrada:**
- Elemento: `"terra"`
- Comandos: `["mudar", "mudar", "mudar", "mudar", "mudar", "capturar"]`

**Saída:**
```
🐉 Estado inicial do dragão: terra
⚡ Comando 1: MUDAR - Dragão muda de terra para agua
⚡ Comando 2: MUDAR - Dragão muda de agua para fogo
⚡ Comando 3: MUDAR - Dragão muda de fogo para vento
⚡ Comando 4: MUDAR - Dragão muda de vento para gelo
⚡ Comando 5: MUDAR - Dragão muda de gelo para raio
🎯 Comando 6: CAPTURAR - Tentando capturar no estado raio
✅ Dragão capturado no estado: raio
```

### Teste 6: Ciclo Completo e Retorno
**Entrada:**
- Elemento: `"gelo"`
- Comandos: `["mudar", "mudar", "mudar", "mudar", "mudar", "mudar", "mudar", "capturar"]`

**Saída:**
```
🐉 Estado inicial do dragão: gelo
⚡ Comando 1: MUDAR - Dragão muda de gelo para raio
⚡ Comando 2: MUDAR - Dragão muda de raio para veneno
⚡ Comando 3: MUDAR - Dragão muda de veneno para terra
⚡ Comando 4: MUDAR - Dragão muda de terra para agua
⚡ Comando 5: MUDAR - Dragão muda de agua para fogo
⚡ Comando 6: MUDAR - Dragão muda de fogo para vento
⚡ Comando 7: MUDAR - Dragão muda de vento para gelo
🎯 Comando 8: CAPTURAR - Tentando capturar no estado gelo
✅ Dragão capturado no estado: gelo
```

---

## 🚀 Como Executar

1. Clone o repositório:
```bash
git clone https://github.com/luizfxdev/desafio_340.git
cd desafio_340
```

2. Estrutura de arquivos necessária:
```
desafio_340/
├── index.html
├── styles.css
├── script.js
└── assets/
    ├── background.mp4
    ├── theme.mp3
    ├── logo.png
    ├── 1.svg
    └── 2.svg
```

3. Abra o `index.html` em seu navegador

4. Insira o elemento inicial e os comandos separados por vírgula

5. Clique em **COMBATER** para ver o resultado!

---

## 🎨 Features

- ✅ Interface temática de Skyrim com tons de prata
- ✅ Animações suaves e responsivas
- ✅ Validação completa de entrada
- ✅ Histórico detalhado de execução passo a passo
- ✅ Design responsivo para mobile
- ✅ Controles de áudio integrados
- ✅ Efeitos visuais imersivos

---

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

---

## 👨‍💻 Autor

**Luiz Felipe de Oliveira**

- GitHub: [@luizfxdev](https://github.com/luizfxdev)
- Linkedin: [in/luizfxdev](https://www.linkedin.com/in/luizfxdev)
- Portfólio: [luizfxdev.com.br](https://luizfxdev.com.br)

---

## 🙏 Agradecimentos

Inspirado no universo épico de **The Elder Scrolls V: Skyrim** da Bethesda Game Studios.

**Fus Ro Dah!** 🐉⚔️
