# NFL Players App

Uma aplicação React para buscar jogadores da NFL, mostrando fotos, estatísticas de carreira e informações pessoais.

## Como rodar

### 1. Instalar dependências do frontend
```bash
npm install
```

### 2. Instalar dependências do backend
```bash
cd server
npm install
```

### 3. Rodar o backend
```bash
cd server
npm start
```
O backend roda na porta 3001.

### 4. Rodar o frontend
```bash
npm run dev
```
O frontend roda na porta 5173 (padrão do Vite).

### 5. Acessar
Abra http://localhost:5173 no navegador.

## Funcionalidades

- Busca de jogadores da NFL
- Fotos dos jogadores e logos dos times
- Estatísticas de carreira para jogadores famosos
- Informações pessoais (posição, time, nascimento, college, altura, peso)
- Bio expandível com botão "Ver mais"

## Backend

O backend (Express.js) serve como intermediário para APIs externas, evitando problemas de CORS e permitindo futuras expansões com APIs pagas para estatísticas completas de todos os jogadores.
