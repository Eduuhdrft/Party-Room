# Party Room — site de locação de brinquedos infantis

Site institucional e catálogo para empresa de aluguel de brinquedos para festas
infantis. Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript.

```bash
npm run dev     # http://localhost:3000
npm run build   # build de produção
npm run lint
```

---

## A regra que governa este projeto

**O site nunca inventa fato sobre o negócio.**

Não existe depoimento de exemplo, nota de avaliação, selo de certificação,
contador de festas nem garantia comercial escrita no código. Tudo isso é
afirmação factual sobre a empresa, e afirmação factual mora em **um único
arquivo**: `src/config/empresa.ts`.

O mecanismo é simples:

> Campo em `null` ou `false` → o site **não mostra** aquilo.

Não há valor "provisório" plausível em lugar nenhum. Se o número de festas não
está preenchido, o site não exibe um número redondo bonito — ele omite o
contador e segue funcionando. Onde a ausência precisa ficar visível, aparece um
bloco listrado laranja de pendência, que some sozinho quando o campo é
preenchido.

Isso não é preciosismo. É um site comercial dirigido a pais avaliando segurança
infantil: número inflado ou selo inventado aqui é exposição no Código de Defesa
do Consumidor, não detalhe de copy.

---

## Para colocar no ar: o que preencher

### 1. Essencial — sem isto o site fica com marcadores de pendência

Em `src/config/empresa.ts`:

| Campo | O que é |
| --- | --- |
| `nome` | Nome comercial |
| `cidade` / `estado` | Base de operação (usado no SEO local) |
| `whatsapp` | Só dígitos, formato internacional: `5511987654321` |
| `siteUrl` | Domínio final — **enquanto for `null`, o site é bloqueado para buscadores** |

O bloqueio de indexação é intencional: site com dado por preencher não deve
aparecer no Google. Preencher `siteUrl` libera `robots` e `sitemap`.

### 2. Confirme serviço por serviço

Cada `true` em `servicos` vira uma promessa pública na tela. Percorra um por um
e deixe `true` só o que a operação cumpre **hoje**:

`entregaMontagemInclusa`, `higienizacaoEntreEventos`, `manutencaoPreventiva`,
`redesDeProtecao`, `parcelamentoCartao`, `atendeEmpresasEEscolas`,
`areaInternaEExterna`.

### 3. Especificações de segurança dos brinquedos ⚠️

Em `src/data/brinquedos.ts`, os campos `idadeMinAnos`, `idadeMaxAnos`,
`pesoMaximoKg` e `capacidadeSimultanea` estão `null` **de propósito**.

Um pai lê esse número para decidir se o filho de 3 anos pode subir no
brinquedo. Copie da etiqueta ou do manual do fabricante do **seu** equipamento —
não de outro site. Enquanto `null`, o site mostra "Consulte-nos", que é honesto.

Preencha também `dimensoes` e `voltagem`, e marque `destaque: true` nos que
realmente são mais alugados (só então a home passa a dizer "mais pedidos").

### 4. Fotos

`fotos` em cada brinquedo e `galeria` em `empresa`. Fotos **suas**, do seu
equipamento e das suas festas. Cada foto da galeria exige
`autorizacaoDeImagem: true` — sem autorização dos pais das crianças que
aparecem, ela não é publicada.

Coloque os arquivos em `public/` e referencie como `/nome-do-arquivo.jpg`.

### 5. Opcionais que começam desligados

| Campo | Por que está desligado |
| --- | --- |
| `provas.festasRealizadas` | O briefing sugeria "+5.000"; o número não veio de lugar nenhum |
| `provas.certificacoes` | Selo sem emissor identificável não é certificação |
| `garantias.melhorPrecoGarantido` | Você teria que cobrir qualquer preço da concorrência |
| `garantias.satisfacaoOuDinheiroDeVolta` | Compromisso de reembolso |
| `promocoes.descontoComboPercentual` | O "ECONOMIZE ATÉ 20%" do briefing não foi confirmado |
| `promocoes.descontoPrimeiroAluguelPercentual` | Controla o pop-up de saída; `null` = pop-up não existe |
| `depoimentos` | Fica vazio até haver avaliação real e autorizada |

### 6. Rastreamento

`analytics.googleAnalyticsId`, `googleTagManagerId`, `metaPixelId` — deixe
`null` até ter os IDs reais.

---

## Estrutura

```
src/
├── config/empresa.ts        ← ÚNICA fonte de fato sobre o negócio
├── data/brinquedos.ts       ← catálogo e specs dos equipamentos
├── lib/                     ← FAQ e composição da mensagem de WhatsApp
├── components/
│   ├── home/                ← seções da home
│   └── ...                  ← Header, Footer, cards, marcadores de pendência
└── app/
    ├── page.tsx             ← home
    ├── catalogo/            ← listagem, filtros e página de detalhe
    ├── orcamento/           ← lista de interesse + formulário
    ├── sitemap.ts robots.ts
    └── globals.css          ← paleta e tokens
```

## Paleta e contraste

As cores do briefing são claras demais para receber texto branco. Medido em
WCAG: `#FF6B35` + branco dá 2,83:1, e o mínimo exigido é 4,5:1.

Por isso cada cor tem duas versões em `globals.css`:

- `--color-laranja` e similares — **decorativas**: fundo de bloco, ícone, borda.
  Texto por cima tem que ser escuro.
- `--color-laranja-forte` e similares — escurecidas e aprovadas para **texto
  branco** por cima. Use em botão, link e qualquer texto.

Não troque uma pela outra sem medir o contraste de novo.

## Orçamento: como o formulário funciona

Não há backend. O formulário valida no cliente, monta uma mensagem formatada e
abre o WhatsApp com ela pronta. Foi decisão deliberada: um "Enviado com
sucesso!" sem serviço de e-mail por trás perderia lead real do cliente.

Se um dia entrar um backend, o ponto de troca é `src/lib/mensagemWhatsApp.ts`
mais o `onSubmit` do formulário — o resto da página não muda.

## Restrições do briefing respeitadas

- Sem brinquedos aquáticos no catálogo
- Sem as expressões "equipe especializada", "equipe treinada" ou "salva-vidas"
- Sem avaliação, depoimento, nome ou histórico de cliente inventado

## Deploy

Vercel, Netlify ou Hostinger. Antes de publicar, preencha `siteUrl` — sem ele o
site sobe com `noindex` e o sitemap sai vazio.
