# Dashboard B3 · Demonstração

Demonstração do **Dashboard B3**, um painel pessoal para acompanhar ações da bolsa brasileira: a
grade de cotações com o preço médio das compras, e a tela de análise com gráficos, médias móveis,
proventos e estatísticas.

O app de verdade roda só no computador do dono, com os dados cifrados e protegidos por senha. Esta
demonstração é a mesma tela, sem servidor: tudo o que aparece é gerado no navegador de quem visita.

## O que é fictício

**Tudo.** As empresas não existem, e os preços, o índice, o CDI, os proventos e as compras de exemplo
saem de um sorteio com semente fixa. Nenhum número daqui serve para decidir um investimento.

- Nenhuma fonte de cotações é consultada: a página não faz pedidos a outros endereços (a política de
  conteúdo da página proíbe).
- O que você mudar (ações escolhidas, compras, gráficos, modo claro ou escuro) fica só na memória da
  aba e some ao recarregar a página. Nada é gravado nem enviado.
- O pregão da demonstração abre de segunda a sexta, das 10h às 17h de Brasília, sem feriados. Nesse
  horário o preço muda a cada 5 minutos.

## O que dá para ver

- **Grade:** logo, código, preço, de quando é o preço e, para as ações com compras, o preço médio e o
  ganho ou a perda.
- **Menu:** escolher as ações da grade e registrar, editar e excluir compras.
- **Visualização e métricas:** de 1 a 4 gráficos, em linha ou candles, de 7 dias a todo o histórico
  (desde 2007), com médias móveis, Bollinger, IFR, MACD, volatilidade, drawdown, beta, Sharpe,
  proventos, dividend yield, preço-teto de Bazin e as suas compras marcadas no gráfico.
- **Modo claro e escuro.**

## O que ficou de fora

A parte de segurança do app (senha, cofre cifrado, bloqueio automático, conta separada do Windows),
o backup, a verificação dos dados contra as fontes e a coleta dos dados de verdade (B3, Banco Central
e outras fontes públicas). Nada disso faz sentido num site sem servidor e sem dados reais.

## Como publicar (GitHub Pages)

O site pronto está na pasta `docs/`. No repositório, em **Settings → Pages**, escolha _Deploy from a
branch_, o ramo `main` e a pasta `/docs`. O endereço fica `https://<usuário>.github.io/<repositório>/`.
