# Dashboard B3 · Demonstração

Demonstração do **Dashboard B3**, um painel pessoal para acompanhar ações da bolsa brasileira: a
grade de cotações com o preço médio das compras, e a tela de análise com gráficos, médias móveis,
proventos e estatísticas.

**[Abrir a demonstração](https://luizgustavovtacin.github.io/dashboard-financeiro/)** ·
[Sobre o projeto](ABOUT.md) · [Licença MIT](LICENSE)

![Tela de análise com dois gráficos: candles de uma ação com médias móveis, proventos e compras, e o índice em linha](imagens/analise.png)

O app de verdade roda só no computador do dono, com os dados cifrados e protegidos por senha. Esta
demonstração é a mesma tela, sem servidor: tudo o que aparece é gerado no navegador de quem visita.

## As telas

### Grade de cotações

Cada bloco traz o código, o preço e de quando ele é. Para as ações com compras registradas, o preço
médio e o ganho ou a perda.

![Grade de cotações no modo escuro, com doze ações](imagens/grade-escura.png)

O botão do cabeçalho troca entre o modo escuro e o claro.

![A mesma grade no modo claro](imagens/grade-clara.png)

### Escolher ações

A lista de ações, com busca e filtros por tipo e setor. A grade mostra até 50.

![Painel de escolha das ações, com a lista marcada](imagens/escolher-acoes.png)

### Registrar compras

Data, quantidade, preço, taxas e plataforma de cada compra, com o resumo por ação: quantidade, preço
médio e total investido. As compras podem ser editadas e excluídas.

![Painel de compras, com o formulário, o resumo por ação e a lista de compras](imagens/compras.png)

### Visualização e métricas

De 1 a 4 gráficos, em linha ou candles, de 7 dias a todo o histórico (desde 2007). Cada gráfico tem
as suas métricas: médias móveis, Bollinger, IFR, MACD, volatilidade, drawdown, beta, Sharpe,
proventos, dividend yield, preço-teto de Bazin e as compras marcadas no gráfico.

![Um gráfico ampliado: candles de um ano com MM20, MM50, preço médio e marcadores](imagens/grafico-ampliado.png)

## O que é fictício

**Tudo.** As empresas não existem, e os preços, o índice, o CDI, os proventos e as compras de exemplo
saem de um sorteio com semente fixa. Nenhum número daqui serve para decidir um investimento.

- Nenhuma fonte de cotações é consultada: a página não faz pedidos a outros endereços (a política de
  conteúdo da página proíbe).
- O que você mudar (ações escolhidas, compras, gráficos, modo claro ou escuro) fica só na memória da
  aba e some ao recarregar a página. Nada é gravado nem enviado.
- O pregão da demonstração abre de segunda a sexta, das 10h às 17h de Brasília, sem feriados. Nesse
  horário o preço muda a cada 5 minutos.

## O que ficou de fora

A parte de segurança do app (senha, cofre cifrado, bloqueio automático, conta separada do Windows),
o backup, a verificação dos dados contra as fontes e a coleta dos dados de verdade. Nada disso faz
sentido num site sem servidor e sem dados reais. O [ABOUT.md](ABOUT.md) conta como o app completo
funciona.

## O que há neste repositório

| Pasta ou arquivo | O que é                                                             |
| ---------------- | ------------------------------------------------------------------- |
| `docs/`          | O site pronto, publicado pelo GitHub Pages                          |
| `imagens/`       | As imagens desta página                                             |
| `ABOUT.md`       | O projeto: para que serve, como foi feito e o que a demo não mostra |
| `LICENSE`        | Licença MIT                                                         |

O código-fonte não está aqui: o repositório traz o site já gerado.

## Como publicar (GitHub Pages)

No repositório, em **Settings → Pages**, escolha _Deploy from a branch_, o ramo `main` e a pasta
`/docs`. O endereço fica `https://<usuário>.github.io/<repositório>/`.

## Licença

[MIT](LICENSE). O site inclui o React (licença MIT) e a biblioteca de gráficos Lightweight Charts, da
TradingView (licença Apache 2.0), cuja atribuição é o logotipo no canto dos gráficos.
