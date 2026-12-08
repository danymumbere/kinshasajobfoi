import { scenarios, testimonials, versets } from "./data.js";
import { getShieldScore, saveShieldScore } from "./storage.js";

let currentScenarioIndex = 0;

export function initUI() {
  setupNavigation();
  setupSimulator();
  renderTestimonials();
  renderVersets();
  updateShieldDisplay();
  setupShare();
}

function setupNavigation() {
  const buttons = document.querySelectorAll(".nav-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const sections = document.querySelectorAll(".app-section");
      sections.forEach(s => s.classList.remove("active"));

      let targetId = "section-accueil";
      if (btn.id === "nav-btn-simulateur") targetId = "section-simulateur";
      if (btn.id === "nav-btn-reseau") targetId = "section-reseau";
      if (btn.id === "nav-btn-versets") targetId = "section-versets";
      if (btn.id === "nav-btn-profil") {
        targetId = "section-profil";
        renderProfile();
      }

      document.getElementById(targetId).classList.add("active");
    });
  });

  document.getElementById("btn-start-simulator").addEventListener("click", () => {
    document.getElementById("nav-btn-simulateur").click();
  });
}

function setupSimulator() {
  renderScenario();

  document.getElementById("btn-choice-integrity").addEventListener("click", () => {
    handleChoice(true);
  });

  document.getElementById("btn-choice-compromise").addEventListener("click", () => {
    handleChoice(false);
  });
}

function renderScenario() {
  const container = document.getElementById("scenario-container");
  if (currentScenarioIndex >= scenarios.length) {
    container.innerHTML = `<h3>Félicitations !</h3><p>Vous avez terminé tous les cas pratiques du simulateur kinois.</p>`;
    document.querySelector(".choice-actions").style.display = "none";
    return;
  }

  const sc = scenarios[currentScenarioIndex];
  container.innerHTML = `
    <h3>${sc.title}</h3>
    <p>${sc.description}</p>
  `;
}

function handleChoice(isIntegrity) {
  const sc = scenarios[currentScenarioIndex];
  const container = document.getElementById("scenario-container");
  
  let score = getShieldScore();
  if (isIntegrity) {
    score += 10;
    saveShieldScore(score);
    updateShieldDisplay();
    container.innerHTML += `<div class="card" style="background:#f0fdf4; margin-top:1rem;"><p><strong>Voie intègre :</strong> ${sc.integrityFeedback}</p></div>`;
  } else {
    score = Math.max(0, score - 5);
    saveShieldScore(score);
    updateShieldDisplay();
    container.innerHTML += `<div class="card" style="background:#fef2f2; margin-top:1rem;"><p><strong>Système D :</strong> ${sc.compromiseFeedback}</p></div>`;
  }

  currentScenarioIndex++;
  setTimeout(() => {
    renderScenario();
  }, 4000);
}

function updateShieldDisplay() {
  const score = getShieldScore();
  document.getElementById("shield-score-display").textContent = `${score} points d'honneur`;
}

function renderTestimonials() {
  const list = document.getElementById("testimonials-list");
  list.innerHTML = testimonials.map(t => `
    <div class="card">
      <h3>${t.name} (${t.role})</h3>
      <p>"${t.story}"</p>
    </div>
  `).join("");
}

function renderVersets() {
  const list = document.getElementById("versets-list");
  list.innerHTML = versets.map(v => `
    <div class="card">
      <h3>${v.reference}</h3>
      <p>"${v.text}"</p>
    </div>
  `).join("");
}

function renderProfile() {
  const score = getShieldScore();
  const profileStats = document.getElementById("profile-stats");
  profileStats.innerHTML = `
    <p><strong>Score actuel :</strong> ${score} points</p>
    <p><strong>Niveau :</strong> ${score > 20 ? "Sage de Kinshasa" : "Apprenti Résilient"}</p>
  `;
}

function setupShare() {
  document.getElementById("btn-share-whatsapp").addEventListener("click", () => {
    const score = getShieldScore();
    const text = encodeURIComponent(`Mon bouclier d'intégrité sur KinshasaJobFoi affiche ${score} points ! Viens tester tes choix éthiques face aux défis kinois.`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
  });
}
