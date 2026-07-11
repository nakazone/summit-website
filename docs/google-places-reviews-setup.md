# Passo a passo: Google Places API (reviews na página `/reviews`)

O site usa a **Place Details API (legada)** do Google para buscar nome, nota, total de avaliações e até **5 reviews recentes** por requisição. É o fluxo oficial do Google: é necessário um **projeto no Google Cloud** e uma **chave de API** (gratuito até o limite do plano; consulte a tabela de preços atual no Google).

---

## 1. Criar ou escolher um projeto no Google Cloud

1. Acesse [Google Cloud Console](https://console.cloud.google.com/).
2. No topo, ao lado do nome do projeto, clique no seletor de projeto → **Novo projeto** (ou use um existente).
3. Dê um nome (ex.: `Summit Flooring site`) e crie o projeto.
4. Selecione esse projeto no seletor.

---

## 2. Ativar a API correta

1. No menu: **APIs e serviços** → **Biblioteca** (ou “Library”).
2. Pesquise por **Places API**.
3. Abra **Places API** e clique em **Ativar** (Enable).

> O endpoint usado no código é `https://maps.googleapis.com/maps/api/place/details/json`, que faz parte do ecossistema Places. Se a biblioteca mostrar variações (“Places API (New)” vs antiga), ative a **Places API** padrão; em caso de erro `REQUEST_DENIED` ou `API not enabled`, confira na aba **APIs e serviços ativados** se Places está **Ativada**.

---

## 3. Criar uma chave de API

1. Vá em **APIs e serviços** → **Credenciais**.
2. **+ Criar credenciais** → **Chave de API**.
3. Copie a chave (só aparece completa na criação; guarde em local seguro).

### Recomendado: restringir a chave (produção)

1. Edite a chave criada.
2. Em **Restrições de aplicativo**, escolha **Sites** e adicione os domínios do seu site (ex.: `https://seusite.com`, `https://www.seusite.com`).
3. Em **Restrições de API**, escolha **Restringir chave** e marque apenas **Places API** (ou o conjunto mínimo que você ativou).

> Para chamadas **servidor → servidor** (Next.js em Vercel), a restrição por “Sites” refere-se ao uso no navegador. Em muitos setups a chamada à Place Details é feita **no servidor** com a mesma chave: nesse caso use **Restrições de IP** (IPs da Vercel mudam) ou **Restrições de API** sem restrição de referrer, conforme a [documentação atual do Google](https://developers.google.com/maps/api-security-best-practices). Em desenvolvimento local, uma chave **sem restrição de referrer** (só com restrição de API) costuma ser mais simples.

Guarde o valor como variável de ambiente:

- `GOOGLE_PLACES_API_KEY` = sua chave (use **somente no servidor**; não prefixe com `NEXT_PUBLIC_`).

---

## 4. Obter o Place ID do seu negócio

O código aceita **um destes**:

| Variável | Onde usar |
|----------|-----------|
| `GOOGLE_PLACE_ID` | Valor puro, ex.: `ChIJxxxxxxxx…` |
| `NEXT_PUBLIC_GOOGLE_PLACE_ID` | Mesmo `ChIJ…` que `GOOGLE_PLACE_ID`, se preferir uma variável pública |
| `GOOGLE_MAPS_BUSINESS_URL` | Link longo do Maps (só no servidor) |
| `NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE_URL` | Link público do perfil; se contiver Place ID, o servidor tenta extrair |

### Opção A — Place ID Finder (recomendado)

O **Place ID** (muitas vezes começa por `ChIJ…`) **não aparece na barra de endereços do navegador**. Ele aparece **no próprio mapa da ferramenta**, depois de escolheres o sítio na pesquisa.

1. Abra a página de exemplo (mapa + pesquisa): [Place ID Finder — amostra oficial](https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder)  
   - Se o mapa não carregar, experimente o **“Try Sample”** / [JSFiddle](https://jsfiddle.net/gh/get/library/pure/googlemaps-samples/js-api-samples/tree/main/dist/samples/places-placeid-finder/jsfiddle) na mesma documentação.
2. Use a **caixa de pesquisa em cima do mapa** (autocomplete). Escreve por exemplo **Summit Flooring Denver** e **clica numa sugestão da lista** (não basta escrever e pressionar Enter sem escolher).
3. O mapa centra-se e aparece um **marcador**; abre-se um **balão (info window)** com o texto **Place ID:** e uma linha para copiar — é **esse** valor que vais colar na Vercel (`GOOGLE_PLACE_ID` ou `NEXT_PUBLIC_GOOGLE_PLACE_ID`).  
   - Em APIs mais novas o ID pode ter formato ligeiramente diferente; na mesma linha costuma ser o identificador que a Google mostra como “Place ID”.
4. Se **não aparecer nenhuma sugestão** para “Summit Flooring”, amplia o mapa para **Denver**, pesquisa de novo ou usa a **Opção B** (link Partilhar).

**Erro comum:** colar o **URL inteiro** do Maps dentro de `GOOGLE_PLACE_ID`. Nesse caso usa antes **`GOOGLE_MAPS_BUSINESS_URL`** (só servidor) ou **`NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE_URL`** com o link — o código extrai `ChIJ…` ou `cid` do URL. Se quiseres mesmo usar `GOOGLE_PLACE_ID`, cola **apenas** o texto do Place ID (uma linha, sem `https://`).

### Opção B — Link “Compartilhar” no Google Maps

1. No Google Maps, abra a página do seu estabelecimento.
2. **Compartilhar** → copie o link.
3. Muitos links contêm o trecho `!1sChIJ…` ou parâmetros `place_id=` / `q=place_id:…`. Você pode colar esse URL inteiro em `GOOGLE_MAPS_BUSINESS_URL` ou em `NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE_URL` (se for o mesmo link público).

Se o link for só `?cid=…` (sem Place ID), o extrator pode **não** achar o ID — use nesse caso o **Place ID Finder** ou defina `GOOGLE_PLACE_ID` manualmente.

### Opção C — Link curto do Maps (`maps.app.goo.gl` / `goo.gl`)

O botão **Compartilhar** no app ou no Maps costuma gerar um link curto, por exemplo `https://maps.app.goo.gl/…`.

- **No site (a partir deste projeto):** você pode colar esse link em `GOOGLE_MAPS_BUSINESS_URL` ou em `NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE_URL`. O servidor **segue o redirecionamento** e tenta extrair o **Place ID** (`ChIJ…`) da URL longa. Se a URL só tiver o formato antigo `!1s0x…:0x…` (sem `ChIJ`), o código usa a API **Find Place From Text** com o nome em `/place/Nome+do+Negócio/` e as coordenadas do link para obter o `place_id` correto.
- **Place ID Finder:** ele é um mapa: você precisa **achar o pin** do negócio no mapa da ferramenta. Se não aparecer, não é obrigatório — use o link curto do **Compartilhar** nas variáveis acima ou o passo manual abaixo.

**Se a sincronização ainda falhar** (alguns ambientes bloqueiam `fetch` ao Google): abra o link curto no navegador, espere carregar o Maps, copie a **URL completa** da barra de endereços (já expandida) e cole em `GOOGLE_MAPS_BUSINESS_URL`.

### Opção D — Você só tem o link do **Google Search** com `#lrd=0x…:0x…`

Links que parecem com uma pesquisa no Google e no final têm algo como `#lrd=0x2dd47a74824e3cc9:0xbcd70de3b929964c,1,,,,` abrem o painel de avaliações na **pesquisa**. Esse par `0x…:0x…` **não é** o **Place ID** (`ChIJ…`) que a Places API espera — o site **não consegue** extrair reviews só com esse formato.

Faça assim para chegar ao conteúdo que a API usa:

1. **Abra o seu link** no navegador (a página de resultados com as reviews).
2. No card do negócio, procure um botão ou link do tipo **“Ver no Google Maps”**, **“Mapas”** ou o **nome do negócio** clicável — use-o para ir até o **Google Maps** na ficha correta.
3. No **Google Maps** (ou no app), com a ficha do **Summit Flooring** (ou o nome exato do listing) aberta:
   - use **Compartilhar** e copie o link **do Maps** (muitas vezes contém `!1sChIJ…` ou `place_id`), **ou**
   - use o [Place ID Finder](https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder), busque o endereço/nome e copie o **Place ID** (`ChIJ…`).
4. Coloque no site:
   - `GOOGLE_PLACE_ID=ChIJ…` **ou**
   - o URL do Maps em `GOOGLE_MAPS_BUSINESS_URL` / `NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE_URL` (se o extrator reconhecer o ID no link).

**Opcional:** você pode manter o **link antigo da pesquisa** em `NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE_URL` só para o botão “Ver no Google” levar as pessoas ao mesmo lugar que você já usa — mas para **sincronizar** reviews na página `/reviews` via API, uma das variáveis acima precisa do **Place ID** ou de um **link do Maps** que o código consiga interpretar.

### Fallback automático (Summit Flooring — sem `GOOGLE_PLACE_ID`)

Se existir só `GOOGLE_PLACES_API_KEY` e nenhum link/ID parseável, o servidor tenta **Place Details** com o **CID do Maps** derivado do mesmo `#lrd=…` do link de pesquisa padrão do site — equivalente a abrir no navegador:  
[https://www.google.com/maps?cid=13607360070838490700](https://www.google.com/maps?cid=13607360070838490700) (ficha **Summit Flooring**).  
Só é aceito se o nome da ficha parecer “Summit Flooring” e o telefone bater com `NEXT_PUBLIC_PHONE_NUMBER` (ou o padrão **720-751-9813** do site). Se a Google não aceitar `cid` na API no seu projeto, use `GOOGLE_PLACE_ID` / link do Maps como acima.

---

## 5. Configurar variáveis de ambiente

No **Vercel** (ou no seu host): **Settings → Environment Variables**.

| Nome | Valor | Obrigatório para reviews ao vivo |
|------|--------|-----------------------------------|
| `GOOGLE_PLACES_API_KEY` | Chave da etapa 3 | Sim |
| `GOOGLE_PLACE_ID` | `ChIJ…` | Um deste grupo: **Place ID** OU link com ID (ou fallback CID; ver seção 4) |
| `NEXT_PUBLIC_GOOGLE_PLACE_ID` | `ChIJ…` | Mesmo que `GOOGLE_PLACE_ID`, opcional |
| `GOOGLE_MAPS_BUSINESS_URL` | URL completa do Maps (opcional) | Alternativa ao Place ID |
| `NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE_URL` | URL do perfil / Maps para visitantes | Opcional para extração; útil para botões “Ver no Google” |

Exemplo mínimo:

```env
GOOGLE_PLACES_API_KEY=AIzaSy...
GOOGLE_PLACE_ID=ChIJxxxxxxxxxxxxxxxx
```

Exemplo usando só link (servidor):

```env
GOOGLE_PLACES_API_KEY=AIzaSy...
GOOGLE_MAPS_BUSINESS_URL=https://www.google.com/maps/place/...
```

Localmente, adicione as mesmas linhas em `.env.local` (não commite a chave).

---

## 6. Fazer deploy e testar

1. Faça **redeploy** do projeto após salvar as variáveis.
2. Abra `/reviews` no site: devem aparecer cards com reviews do Google (até 5) e, no hero, nota e total quando a API devolver.
3. Teste a rota JSON (opcional): `https://seusite.com/api/google-reviews` — deve retornar JSON com `rating`, `user_ratings_total`, `reviews`, `liveReviewsSynced`.

### Se continuar com depoimentos “em destaque” (fallback)

- Confira se `GOOGLE_PLACES_API_KEY` e o Place ID (ou URL parseável) estão corretos.
- No Cloud Console, confira **APIs ativadas** e **cobrança** (alguns projetos exigem conta de faturamento ativa mesmo com crédito grátis).
- Resposta com `status` diferente de `OK`: veja mensagens no [status codes](https://developers.google.com/maps/documentation/places/web-service/details#PlaceDetailsStatus) da documentação.

---

## 7. Custos e limites

- Consulte sempre a página oficial: [Google Maps Platform pricing](https://mapsplatform.google.com/pricing/).
- O Place Details tem cobrança por requisição; a página `/reviews` é **dinâmica** e as chamadas ao Google usam **sem cache de dados** para refletir env e reviews atuais após deploy.

---

## Referência no código

- Busca e cache: `lib/googleReviews/fetchPlaceReviews.ts`
- Extração de Place ID a partir do link: `lib/googleReviews/extractPlaceIdFromUrl.ts`
- Depoimentos quando a API não está ativa: `data/reviewsPageFallback.ts`
- Página: `app/reviews/page.tsx`
- Endpoint auxiliar: `app/api/google-reviews/route.ts`
