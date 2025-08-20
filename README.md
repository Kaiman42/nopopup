# Anti-Popup para Sites

> Um userscript simples para bloquear popups, redirects e anúncios intrusivos em páginas web.

Este repositório contém um único script (`script.js`) pensado para ser usado com gerenciadores de userscripts como Tampermonkey ou Greasemonkey. O script sobrescreve chamadas a `window.open`, intercepta cliques suspeitos, monitora mudanças no DOM e remove elementos que parecem ser popups ou overlays.

## Funcionalidades
- Bloqueio de `window.open` (evita abertura de novas janelas/abas via JS).
- Interceptação de cliques para detectar e bloquear links/elementos suspeitos (alvos com `_blank`, `onclick` que chamam `window.open`, URLs contendo `ad`, `popup`, `promo`, etc.).
- Interceptação de `history.pushState` e `history.replaceState` para bloquear redirects via JS com padrões suspeitos.
- Remoção de elementos intrusivos por seletor (classes/ids comuns de popup/modal/overlay, containers de ad) e por heurísticas de posição/tamanho.
- Observer de mutações no DOM e limpeza periódica (setInterval) para pegar popups adicionados dinamicamente.
- Prevenção de comportamentos de `beforeunload` abusivos e desfoco de elementos invisíveis.

## Instalação
1. Instale um gerenciador de userscripts no seu navegador. Recomendações:
   - Tampermonkey (Chrome/Firefox/Edge)
   - Greasemonkey (Firefox)

2. Abra o painel do gerenciador (por exemplo, Tampermonkey) e crie um novo script.
3. Copie o conteúdo de `script.js` e cole no editor do userscript. Salve.

Alternativa: servir este repositório localmente e apontar o gerenciador para o arquivo raw. Para servir rápido com Python:

```bash
python3 -m http.server 8000
# então acesse http://localhost:8000/script.js para obter a versão raw
```

## Uso
- Depois de instalado, o script roda automaticamente em todas as páginas (`@match *://*/*`) e começa a agir no `document-start`.
- Abra as ferramentas de desenvolvedor (Console) para ver logs informativos quando o script bloquear ou remover algo (ex.: "Popup bloqueado:", "Elemento intrusivo removido:").

## Como funciona (resumo técnico)
- Substitui `window.open` por uma função que impede a abertura e loga a tentativa.
- Escuta eventos de clique em captura e bloqueia links/elementos com padrões suspeitos.
- Envolve `history.pushState` / `history.replaceState` para filtrar URLs contendo termos de popup/ad/redirect.
- Usa `MutationObserver` para detectar elementos adicionados dinamicamente e uma função `removeIntrusiveElements` que remove elementos que batem com seletores padronizados e heurísticas de tamanho/posição.

## Personalização
- Para ajustar o comportamento, edite `script.js`:
  - `selectors` dentro de `removeIntrusiveElements()` define quais elementos são considerados intrusivos.
  - Regras de detecção em listeners (por exemplo, termos verificados em URLs: `ad`, `popup`, `promo`, `redirect`) podem ser editadas para ser mais/menos agressivas.
  - Intervalo de limpeza (`setInterval(removeIntrusiveElements, 2000)`) pode ser aumentado para reduzir CPU ou diminuído para resposta mais rápida.

Exemplos de alterações simples:
- Para evitar bloquear links locais curtos, remova a verificação de comprimento (`target.href.length < 10`).
- Para adicionar um seletor customizado, inclua algo como `'.meu-popup'` no array `selectors`.

## Testes / Verificação rápida
1. Instale o script conforme descrito.
2. Visite um site com comportamento de popup conhecido ou crie uma página de teste que chame `window.open('https://example.com')` via JS.
3. Verifique o Console do navegador — você deve ver entradas como `Popup bloqueado:` ou `Elemento intrusivo removido:` quando o script agir.

## Limitações e riscos
- Heurísticas simples: o script usa detecções por palavras-chave e seletores comuns. Pode bloquear falsos positivos em sites que usam termos como `promo` de forma legítima.
- Não substitui um bloqueador de conteúdo completo (ex.: uBlock Origin) quando se trata de filtragem baseada em redes e listas de bloqueio.
- Alterações drásticas podem quebrar funcionalidades de alguns sites; teste ao ajustar regras.

## Changelog
- 0.2.0 — Versão atual: bloqueios de window.open, interceptação de cliques, remoção por seletor e observer.

## Licença
Este projeto ainda nao possui licenças
