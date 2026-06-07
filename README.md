# App Finanças - Protótipo React + Vite

Protótipo funcional de app mobile de finanças pessoais.

## Funcionalidades atuais

- Dashboard com perfil do utilizador
- Perfil editável
- Entradas
- Saídas/despesas
- Verbas mensais
- Relatórios financeiros básicos
- LocalStorage para guardar dados no navegador
- Camada de serviços para separar a lógica financeira da interface

## Estrutura principal

```txt
src/
├── components/     # Componentes visuais reutilizáveis
├── data/           # Dados iniciais do protótipo
├── screens/        # Telas principais do app
├── services/       # Regras e operações financeiras
├── types/          # Tipos TypeScript
├── utils/          # Utilitários gerais
├── App.tsx
├── main.tsx
└── index.css
```

## Camada de serviços

```txt
src/services/
├── entradasService.ts
├── despesasService.ts
├── verbasService.ts
├── perfilService.ts
└── relatoriosService.ts
```

Esta camada prepara o app para futura migração de LocalStorage para SQLite no app mobile real.

## Como executar

```bash
npm install
npm run dev
```

## Como gerar build

```bash
npm run build
```
