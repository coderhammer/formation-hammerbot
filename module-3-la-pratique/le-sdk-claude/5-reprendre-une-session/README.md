# Exemple 5 : reprendre une session

Chaque `query()` démarre une session neuve. Pour continuer une conversation, garde son `session_id` (dans le message `result`) et passe-le à l'option `resume`.

```bash
npm ci
npm start
```

Ce que tu dois voir :

1. `Noté`, puis l'id de la session ;
2. une nouvelle session qui ne connaît pas ton mot du jour ;
3. la session reprise, qui répond « bonnet-orange ».

Les sessions sont gardées dans `~/.claude/projects/`, un fichier `.jsonl` par session. `forkSession: true` repart d'une session sans la modifier.
