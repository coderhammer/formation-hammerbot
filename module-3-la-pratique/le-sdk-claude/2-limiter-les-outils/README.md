# Exemple 2 : limiter les outils

On ne donne à Claude que trois outils de lecture (`Read`, `Glob`, `Grep`), puis on lui demande de créer un fichier.

```bash
npm ci
npm start
```

Ce que tu dois voir : Claude dit qu'il ne peut pas créer `bonjour.txt`, liste les fichiers `.mjs`, et la dernière ligne est `bonjour.txt existe ? non`.

| Option | Ce qu'elle fait |
| --- | --- |
| `tools` | Les seuls outils que Claude **voit**. |
| `allowedTools` | Les outils permis **sans demander**. Ça ne retire rien. |
| `disallowedTools` | Les outils **interdits** (`"Bash"`, ou `"Bash(rm *)"`). |
