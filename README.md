# Formation Hammerbot : le code

Le code de la formation Hammerbot : https://www.hammerbot.fr/formation

Un dossier par module, un sous-dossier par chapitre. Chaque exemple est un petit projet autonome : tu le lances seul, sans rien installer à la racine.

```
module-0-introduction/
module-1-comprendre-les-outils/
module-2-economie-de-l-ia/
module-3-la-pratique/
  le-sdk-claude/
    1-premier-query/
    2-limiter-les-outils/
    3-travailler-dans-un-dossier/
    4-ton-propre-outil/
    5-reprendre-une-session/
```

## Cloner

```bash
git clone https://github.com/coderhammer/formation-hammerbot.git
cd formation-hammerbot
```

## Lancer un exemple

Il te faut Node.js 18.14 ou plus. Puis :

```bash
cd module-3-la-pratique/le-sdk-claude/1-premier-query
npm ci
npm start
```

Les exemples du SDK Claude appellent Claude pour de vrai. Il leur faut Claude Code connecté à ton compte Claude (`claude auth status` doit dire `"loggedIn": true`). Le détail est dans le README de [`le-sdk-claude/`](module-3-la-pratique/le-sdk-claude/).

Si tu as un atelier Hammerbot, tout est déjà prêt : connecte Claude Code depuis la page **Mon atelier**, puis lance les exemples dans son terminal.

## Ce que vérifie la CI

À chaque push, GitHub Actions fait, pour chaque exemple :

- `npm ci` (les versions épinglées s'installent) ;
- `node --check` sur chaque fichier `.mjs` (la syntaxe est bonne) ;
- `claude --version` sur le binaire du SDK.

Pour faire la même chose chez toi : `scripts/verifier-tout.sh`.

La CI n'appelle pas Claude : un vrai lancement demande un compte payant. Les exemples sont lancés pour de vrai à la main, avant chaque changement de version du SDK.

## Licence

MIT. Voir [LICENSE](LICENSE).
