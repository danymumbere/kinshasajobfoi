// Gestion du stockage local pour le score et la progression de l'utilisateur
export function getShieldScore() {
  try {
    const val = localStorage.getItem("kinshasa_shield_score");
    return val ? parseInt(val, 10) : 0;
  } catch (e) {
    console.error("Erreur de lecture du score dans le stockage local", e);
    return 0;
  }
}

export function saveShieldScore(score) {
  try {
    localStorage.setItem("kinshasa_shield_score", score.toString());
  } catch (e) {
    console.error("Erreur d'écriture du score dans le stockage local", e);
  }
}
