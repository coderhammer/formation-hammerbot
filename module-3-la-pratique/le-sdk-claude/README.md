# Le SDK Claude : piloter Claude Code depuis ton code

Les exemples du chapitre « Le SDK Claude » du module 3. Chaque dossier est un petit projet autonome : son `package.json` (SDK épinglé en `0.3.353`), son programme `.mjs` et un README.

| Exemple | Ce qu'il montre |
| --- | --- |
| [`1-premier-query/`](1-premier-query/) | `query()` et son flux de messages : `init`, `assistant`, `result` |
| [`2-limiter-les-outils/`](2-limiter-les-outils/) | `tools` : les seuls outils que Claude voit |
| [`3-travailler-dans-un-dossier/`](3-travailler-dans-un-dossier/) | `cwd`, `permissionMode` et `allowedTools` : Claude corrige un bug et relance les tests |
| [`4-ton-propre-outil/`](4-ton-propre-outil/) | `tool()` et `createSdkMcpServer()` : un outil écrit par toi |
| [`5-reprendre-une-session/`](5-reprendre-une-session/) | `resume` : continuer une conversation |

## Avant de lancer

1. Node.js 18.14 ou plus.
2. Claude Code connecté à ton compte Claude (Pro, Max, Ultra, Team ou Enterprise). Vérifie avec :

   ```bash
   claude auth status   # tu dois voir "loggedIn": true
   ```

   Dans ton atelier Hammerbot : page **Mon atelier**, bouton **Connecter Claude Code**.

Le SDK lit la connexion de Claude Code (`~/.claude`). Tes exemples tournent donc avec ton abonnement. Pour une application utilisée par d'autres personnes, Anthropic demande une clé d'API (`ANTHROPIC_API_KEY`).

## Lancer un exemple

```bash
cd 1-premier-query
npm ci      # installe le SDK et son binaire claude (plus de 300 Mo)
npm start
```

Les exemples utilisent Haiku 5.5 (`claude-haiku-5-5`), le plus léger des modèles Claude.

## Le binaire `claude` du paquet

Après `npm ci`, compare les deux `claude` :

```bash
ls node_modules/@anthropic-ai/
node_modules/@anthropic-ai/claude-agent-sdk-linux-*/claude --version   # celui du SDK
claude --version                                                     # celui de ta machine
```

Le SDK lance son propre binaire dans un sous-processus et lui parle en JSON. L'option `pathToClaudeCodeExecutable` lui en fait prendre un autre.
