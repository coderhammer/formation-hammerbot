// Repart du projet d'origine : copie caisse-modele/ (avec son bug) vers caisse/.
// Claude ne modifie que caisse/ : tu peux relancer l'exemple autant de fois que tu veux.
import { cpSync, rmSync } from "node:fs";

rmSync("caisse", { recursive: true, force: true });
cpSync("caisse-modele", "caisse", { recursive: true });
console.log("caisse/ remis à zéro (le bug est revenu).");
