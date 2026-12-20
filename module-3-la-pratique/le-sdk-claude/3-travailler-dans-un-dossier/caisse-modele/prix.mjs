// Le total d'un panier, en centimes, avec une remise en pourcentage.
export function total(articles, remise = 0) {
  const brut = articles.reduce((somme, a) => somme + a.prix * a.quantite, 0);
  return Math.round(brut - remise);
}
