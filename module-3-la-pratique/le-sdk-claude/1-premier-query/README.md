# Exemple 1 : ton premier `query()`

`query()` prend une consigne et des options, et rend un flux de messages que tu lis avec `for await`. Ce programme affiche chaque message selon son type.

```bash
npm ci
npm start
```

Ce que tu dois voir (le texte de Claude varie) :

```
[init] Claude Code 2.1.353, modèle claude-haiku-5-5, … outils, dossier …
[claude] Je suis Claude, …
[fin] success, 1 tour(s), … ms, 0.000… $
```

- `system` / `init` : la session démarre (version, modèle, outils, dossier).
- `assistant` : ce que Claude écrit.
- `result` : la fin, avec le nombre de tours, la durée et le coût estimé au prix de l'API (avec ton abonnement, tu ne paies pas ce montant à l'appel).

`Not logged in · Please run /login` : Claude Code n'est pas connecté.

**À essayer** : change la consigne, ou enlève `model`.
