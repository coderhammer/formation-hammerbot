# Exemple 4 : ton propre outil

`tool()` décrit un outil écrit en JavaScript (nom, description, paramètres `zod`), et `createSdkMcpServer()` le range dans un petit serveur MCP qui tourne dans ton programme. Ici : compter les lettres d'un mot, ce qu'un modèle fait mal.

```bash
npm ci
npm start
```

Ce que tu dois voir :

```
[outil] mcp__atelier__compter_lettres {"texte":"arrière-grand-mère","lettre":"r"}
  (ton code a tourné : 5 « r » dans « arrière-grand-mère »)
[claude] La lettre r apparaît 5 fois …
[fin] success, 2 tour(s)
```

Le nom de l'outil : `mcp__`, le nom du serveur (la clé dans `mcpServers`), puis le nom de l'outil. `tools: []` retire les outils de Claude Code : il ne reste que le tien.

**À essayer** : un outil qui lit l'heure, ou qui lance un dé.
