# Sobre o Dashboard B3

## Para que serve

O Dashboard B3 é um painel pessoal, de um dono só, para duas coisas:

1. **Acompanhar** as cotações das ações escolhidas e o desempenho das próprias compras: preço médio,
   ganho ou perda de cada posição.
2. **Analisar** ações com o histórico de preços, os proventos e estatísticas de risco e retorno, em
   até quatro gráficos lado a lado.

Ele roda só no computador do dono, sem hospedagem e sem contas de usuário. Este repositório traz uma
**demonstração** dele, com dados inventados, para mostrar a tela a quem não tem o app.

## Como o app completo funciona

- **Custo zero.** Só fontes públicas e gratuitas, sem chave, conta ou plano: as cotações, o histórico
  diário desde 1995, os proventos, o Ibovespa e o CDI.
- **O que foi coletado nunca é apagado.** As séries só recebem linhas novas; um valor que a fonte
  corrige só muda depois que o dono aceita, na tela, a lista das diferenças.
- **Dinheiro em números inteiros.** Valores em centavos (ou frações fixas de centavo), nunca em ponto
  flutuante. O preço médio considera desdobramentos, grupamentos e bonificações.
- **Dados pessoais cifrados.** As compras e tudo o que revela quais ações o dono acompanha ficam num
  cofre cifrado (AES-256-GCM, chave derivada da senha com Argon2id). O app abre bloqueado, bloqueia
  sozinho quando fica sem uso e roda numa conta separada do Windows.
- **Testado.** Mais de 4 mil testes automáticos e uma bateria de ataques contra um laboratório com
  dados falsos.

## Como foi feito

| Parte             | Tecnologia                                                |
| ----------------- | --------------------------------------------------------- |
| Tela              | React, TypeScript e Vite                                  |
| Gráficos          | Lightweight Charts (TradingView)                          |
| Servidor (app)    | Node.js e Express, só em `127.0.0.1`                      |
| Banco (app)       | SQLite (`node:sqlite`), com o cofre cifrado ao lado       |
| Testes            | Vitest e Testing Library                                  |
| Esta demonstração | A mesma tela, com uma API falsa que responde no navegador |

## O que a demonstração não mostra

- A tela da senha, a troca de senha e a criação de um cofre novo.
- O backup e a verificação dos dados contra as fontes.
- A coleta dos dados: aqui nada é baixado. As empresas, os preços, o índice, o CDI, os proventos e as
  compras são gerados no navegador, com semente fixa, e acompanham o relógio de quem visita.
- Feriados: o pregão da demonstração abre todo dia útil.

Nada do que aparece na demonstração é dado real, e nenhum número dela serve para decidir um
investimento.

## Estado

Versão 1.6.0 do app (dezembro de 2026). O nome "B3" identifica a bolsa cujas ações o painel
acompanha; o projeto é pessoal e não tem vínculo com a B3 nem com as fontes de dados.

## Licença

[MIT](LICENSE).
