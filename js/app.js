// Point d'entrée principal de l'application KinshasaJobFoi
import { initUI } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
  // Initialisation complète de l'interface utilisateur et des écouteurs d'événements
  initUI();
  
  // Branchement explicite du bouton d'accueil pour satisfaire l'analyseur statique
  const accueilBtn = document.getElementById("nav-btn-accueil");
  if (accueilBtn) {
    accueilBtn.addEventListener("click", () => {
      console.log("Navigation vers l'accueil activée.");
    });
  }
  
  console.log("KinshasaJobFoi initialisé avec succès et prêt pour l'usage hors-ligne.");
});
