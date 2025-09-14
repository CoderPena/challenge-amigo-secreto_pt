# 🎁 Amigo Secreto Web

Uma aplicação web simples e interativa para organizar e realizar sorteios de amigo secreto.  
Permite adicionar participantes, listar os nomes, realizar um sorteio aleatório e reiniciar o jogo sem dependências externas.

🌐 **Acesse o site online:** [Visualizar Projeto](https://coderpena.github.io/challenge-amigo-secreto_pt/)

---

## 🚀 Tecnologias utilizadas
- **HTML5** — estrutura da aplicação  
- **CSS3 (Flexbox)** — estilização e layout responsivo com boas práticas de Flexbox  
- **JavaScript (vanilla)** — manipulação do DOM e lógica do sorteio  
> Observações: o projeto segue boas práticas de manipulação do DOM (uso de `getElementById`, `createElement`, `appendChild` e atualização controlada do `innerHTML`) e utiliza `flexbox` para o layout dos botões.

---

## 📌 Funcionalidades
- ➕ **Adicionar amigos** à lista (com validação para não aceitar campos vazios)  
- 📋 **Exibir lista de amigos** como elementos `<li>` em uma `<ul>`  
- 🎲 **Sortear amigo secreto aleatoriamente** usando `Math.random()` e `Math.floor()`  
- ⚠️ **Validação de lista vazia** antes do sorteio (exibe alerta se não houver participantes)  
- 🔄 **Reiniciar jogo** (limpa array, lista exibida, resultado e campo de entrada)

---

## 🖥️ Como rodar localmente

1. Clone este repositório (substitua `SEU-USUARIO` e `REPO` pelo endereço real do repositório):
```bash
git clone https://github.com/SEU-USUARIO/amigo-secreto-web.git
```

2. Entre na pasta do projeto:
```bash
cd amigo-secreto-web
```

3. Execute localmente:
- Método rápido: abra o arquivo `index.html` diretamente no seu navegador (duplo clique ou `File → Open`).
- Método recomendado (modo de desenvolvimento): abra o projeto no VS Code e use a extensão **Live Server**:
```bash
code .
# Em seguida, ative Live Server no VS Code (clicando com o botão direito em index.html → "Open with Live Server")
```

---
## 📸 Captura de tela

Abaixo está uma captura de tela do projeto em funcionamento:

![Captura de Tela](assets/screenshot-sistema.png)

---
## 📂 Estrutura do projeto
```
amigo-secreto-web/
├── index.html      # Estrutura principal da página
├── style.css       # Estilos e layout (Flexbox para botões)
├── app.js          # Lógica da aplicação (adicionar, exibir, sortear, reiniciar)
└── assets/         # Imagens utilizadas no projeto (ícones, ilustrações)
```

---

## 📸 Captura de tela
*(Adicione aqui uma captura de tela do projeto rodando no navegador — ex.: `screenshots/screenshot01.png`)*

---

## 🤝 Como contribuir
Contribuições são bem-vindas! Sugestões:
- Abrir uma issue descrevendo a melhoria/bug
- Fazer um fork e enviar um pull request com pequenas mudanças
- Incluir testes ou melhorias na experiência do usuário

---

## ✅ Melhorias sugeridas / Próximos passos
- Evitar nomes duplicados ao adicionar participantes (ex.: validar before `.push()`)  
- Armazenar a lista em `localStorage` para persistência entre sessões  
- Permitir remoção de nomes individuais da lista (botões de excluir)  
- Permitir sortear pares (cada pessoa tem seu sorteado) com lógica que evite auto-sorteio  
- Melhorar responsividade para telas pequenas

---

## 📜 Licença
Este projeto está licenciado sob a **MIT License**. Veja o arquivo `LICENSE` para o texto completo.

---

## 👨‍💻 Autor
**Utiline Marcelo Pena**

--- 
