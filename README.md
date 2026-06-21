# prtracker

Motor CLI para hacer seguimiento de las **Pull Requests abiertas** de una organización de
GitHub. En cada ejecución lista las PRs, detecta cuáles son nuevas o han cambiado desde la
última vez y genera, **solo para esas**, un resumen de qué hace la PR, qué ha cambiado
recientemente y una sugerencia de comentario de review.

La parte "tonta" (listar, comparar, ordenar, leer/escribir ficheros) va en código Node sin
dependencias. La parte "inteligente" (los textos) la genera **Claude** en modo print
(`claude -p`), sin usar la API de pago.

## Cómo funciona

- Cada ejecución de `run` escribe un **snapshot** `~/prtracker/<timestamp>.json`.
- El snapshot anterior actúa como memoria: comparando por `repository#pr_number` se marca cada
  PR como `new`, `updated` o `unchanged`.
- A las `unchanged` se les reutiliza el resumen cacheado → **no** se llama a Claude.
- A las `new`/`updated` se les pasa a Claude el diff completo + (si aplica) el diff incremental
  desde la última ejecución + los comentarios y reviews, y devuelve un JSON con
  `what_it_does`, `latest_changes` y `suggestions`.
- Las PRs se ordenan FIFO (la más antigua por fecha de creación primero).

## Requisitos

- [Node.js](https://nodejs.org/) >= 18
- [GitHub CLI](https://cli.github.com/) (`gh`) autenticado — `gh auth login` (scopes `repo` y `read:org`)
- [Claude Code](https://claude.com/claude-code) (`claude`) disponible en el `PATH`

## Instalación

```bash
git clone <url-de-tu-repo> prtracker
cd prtracker
npm install -g .        # instala el comando `prtracker` globalmente
```

O sin instalar, con un alias:

```bash
alias prtracker="node /ruta/a/prtracker/prtracker.js"
```

## Uso

```bash
prtracker set-repos loomi-front loomi-back buying-recommendation   # define qué repos rastrear
prtracker set-repos                 # sin args: muestra los repos configurados
prtracker run                       # genera el snapshot (llama a Claude solo para new/updated)
prtracker view                      # muestra el último snapshot (orden temporal FIFO)
prtracker view --sort branch        # ordenado por rama
prtracker view --file <ts>.json     # ver un snapshot concreto
prtracker clean                     # borra todos los snapshots menos el más reciente
prtracker                           # ayuda
```

Si no hay repos configurados, `run` se detiene y pide ejecutar `set-repos` (no rastrea la
organización entera por accidente).

## Datos y configuración

Todo el estado vive en `~/prtracker/` (fuera del repo):

```
~/prtracker/
  config.json        # { "owner": "...", "repos": [...] }
  <timestamp>.json   # snapshots generados por `run`
```

La organización por defecto (`owner`) y otros parámetros (límite de búsqueda, recorte de diffs,
timeout de Claude) están como constantes al principio de `prtracker.js`.

## Formato de cada entrada del snapshot

```json
{
  "repository": "owner/repo",
  "branch": "...",
  "what_it_does": "...",
  "latest_changes": "...",
  "suggestions": "...",
  "pr_number": 0,
  "title": "...",
  "author": "...",
  "url": "...",
  "created_at": "...",
  "updated_at": "...",
  "head_oid": "...",
  "status": "new | updated | unchanged"
}
```

## Licencia

MIT
