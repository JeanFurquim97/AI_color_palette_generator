# Gerador de Paleta de Cores com IA

<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

## 🚀 Sobre o Projeto

Este é um aplicativo web que utiliza a API do Gemini para gerar paletas de cores a partir de uma descrição em texto. Descreva um humor, tema ou ideia, e a inteligência artificial criará a paleta de cores perfeita para você.

## ✨ Funcionalidades

- **Geração de paletas por texto:** Crie paletas de cores a partir de uma descrição.
- **Número de cores customizável:** Escolha a quantidade de cores na paleta (de 3 a 8).
- **Copiar cores:** Copie os códigos hexadecimais das cores individualmente ou todos de uma vez.
- **Interface moderna:** Design responsivo e amigável.

## 🛠️ Tecnologias Utilizadas

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Google Gemini API](https://ai.google.dev/)
- [ESLint](https://eslint.org/)
- [Prettier](https://prettier.io/)

## 📂 Estrutura do Projeto

O código-fonte está organizado da seguinte forma:

```
src/
├── components/   # Componentes React reutilizáveis
├── pages/        # Página principal da aplicação
└── services/     # Serviço para interação com a API do Gemini
```

## ⚙️ Como Executar

**Pré-requisitos:** [Node.js](https://nodejs.org/en/)

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/ai-color-palette-generator.git
   cd ai-color-palette-generator
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure a chave da API:**
   - Crie um arquivo chamado `.env.local` na raiz do projeto.
   - Adicione sua chave da API do Gemini ao arquivo:
     ```
     GEMINI_API_KEY=SUA_CHAVE_DA_API_AQUI
     ```

4. **Execute o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

   O aplicativo estará disponível em `http://localhost:3000`.

## 📜 Scripts Disponíveis

- `npm run dev`: Inicia o servidor de desenvolvimento.
- `npm run build`: Compila o aplicativo para produção.
- `npm run preview`: Visualiza a compilação de produção.
- `npm run lint`: Executa o linter (ESLint) para análise do código.
- `npm run format`: Formata o código utilizando o Prettier.