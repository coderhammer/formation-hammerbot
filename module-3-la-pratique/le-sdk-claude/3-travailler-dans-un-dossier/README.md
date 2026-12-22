# Exemple 3 : travailler dans un dossier

`caisse-modele/` est un petit projet avec un bug : la remise en pourcentage est soustraite comme un montant. Un test sur deux échoue. Claude doit trouver le bug, le corriger et relancer les tests.

```bash
npm ci
npm start
```

`npm start` fait trois choses :

1. `preparer.mjs` copie `caisse-modele/` vers `caisse/` : Claude ne touche qu'à la copie, tu peux relancer autant que tu veux. Si `caisse/` existe déjà, il est remis à zéro.
2. `dossier.mjs` lance Claude dans `caisse/`.
3. `node --test` relance les tests : tu dois voir `pass 2` et `fail 0`.

Tu peux aussi lancer `node dossier.mjs` seul, après `npm ci`. Il crée `caisse/` s'il n'existe pas. S'il existe, il le garde tel quel, avec tes modifications. Pour repartir du bug d'origine : `npm run preparer`.

Les options qui comptent :

- `cwd` : le dossier de travail de Claude.
- `permissionMode: "acceptEdits"` : il modifie les fichiers du dossier sans demander.
- `allowedTools: ["Bash(node --test *)"]` : il lance les tests sans demander.

Une autre commande qui demande une permission est refusée (personne n'est là pour dire oui) : le programme l'affiche en `[refusé]`.
