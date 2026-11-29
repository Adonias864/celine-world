const $ = (id) => document.getElementById(id);
const STORAGE_KEY = "celine-world-demo-v1";
const defaults = {
  skin: "#f4c49e", hair: "Longo", hairColor: "#76503f", outfit: "Casual", name: "Luna"
};
const palettes = {
  skin: ["#f4c49e", "#e7ad83", "#c9825f", "#8f563e", "#f7d6bd", "#6f4438"],
  hair: ["#76503f", "#302637", "#d99a42", "#e6c5a0", "#c65c67", "#8c78bd"],
  outfit: { Casual: "#f18ab9", Festa: "#9d8be8", Aventura: "#73b9a5", Verão: "#f3b75e" }
};
let characters = [];
let selected = 0;
let current = {...defaults};
let creating = false;
let authMode = "login";

function loadCharacters() {
  try { characters = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { characters = []; }
  if (!Array.isArray(characters)) characters = [];
}
function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(characters));
  $("save-status").textContent = "● Salvo neste dispositivo";
}
function showStudio() {
  $("welcome-screen").classList.add("hidden");
  $("studio-screen").classList.remove("hidden");
  renderSlots();
  if (!characters.length) newCharacter();
  else selectCharacter(0);
}
function showWelcome() {
  $("studio-screen").classList.add("hidden");
  $("welcome-screen").classList.remove("hidden");
}
function newCharacter() {
  if (characters.length >= 5) return alert("Você já criou os 5 personagens disponíveis!");
  creating = true;
  selected = characters.length;
  current = {...defaults, name: "Personagem " + (characters.length + 1)};
  $("editor-heading").textContent = "Novo personagem";
  fillEditor();
  renderSlots();
}
function selectCharacter(index) {
  if (!characters[index]) return;
  selected = index;
  creating = false;
  current = {...characters[index]};
  $("editor-heading").textContent = "Personalizar personagem";
  fillEditor();
  renderSlots();
}
function fillEditor() {
  $("character-name").value = current.name || "";
  renderSwatches("skin-options", palettes.skin, current.skin, value => {current.skin=value; updatePreview();});
  renderSwatches("hair-color-options", palettes.hair, current.hairColor, value => {current.hairColor=value; updatePreview();});
  renderChoices("hair-options", ["Curto","Longo","Cacheado","Coque"], current.hair, value => {current.hair=value; updatePreview();});
  renderChoices("outfit-options", Object.keys(palettes.outfit), current.outfit, value => {current.outfit=value; updatePreview();});
  updatePreview();
}
function renderSwatches(id, values, active, onPick) {
  const root = $(id); root.innerHTML = "";
  values.forEach(color => {
    const button = document.createElement("button");
    button.className = "swatch" + (color === active ? " selected" : "");
    button.style.background = color; button.title = color; button.setAttribute("aria-label", "Selecionar cor " + color);
    button.addEventListener("click", () => {onPick(color); renderSwatches(id, values, color, onPick);});
    root.append(button);
  });
}
function renderChoices(id, values, active, onPick) {
  const root = $(id); root.innerHTML = "";
  values.forEach(value => {
    const button = document.createElement("button");
    button.className = "choice-chip" + (value === active ? " selected" : "");
    button.textContent = value;
    button.addEventListener("click", () => {onPick(value); renderChoices(id, values, value, onPick);});
    root.append(button);
  });
}
function updatePreview() {
  const avatar = $("avatar-preview");
  avatar.style.setProperty("--skin", current.skin);
  avatar.style.setProperty("--hair", current.hairColor);
  avatar.style.setProperty("--outfit", palettes.outfit[current.outfit] || palettes.outfit.Casual);
  const hair = avatar.querySelector(".preview-hair");
  hair.style.borderRadius = current.hair === "Curto" ? "75% 75% 45% 25%" : current.hair === "Coque" ? "70% 70% 25% 25%" : current.hair === "Cacheado" ? "48% 48% 35% 35%" : "75% 75% 25% 25%";
  hair.style.height = current.hair === "Curto" ? "65px" : current.hair === "Coque" ? "95px" : "85px";
}
function renderSlots() {
  const root = $("character-slots"); root.innerHTML = "";
  characters.forEach((character, index) => {
    const button = document.createElement("button");
    button.className = "character-slot" + (!creating && selected === index ? " active" : "");
    button.innerHTML = '<span class="slot-avatar">☺</span><span><span class="slot-name"></span><span class="slot-sub">Personagem ' + (index + 1) + '</span></span>';
    button.querySelector(".slot-name").textContent = character.name || "Sem nome";
    button.addEventListener("click", () => selectCharacter(index));
    root.append(button);
  });
  if (characters.length < 5) {
    const add = document.createElement("button");
    add.className = "character-slot add-slot";
    add.innerHTML = '<span class="slot-avatar">＋</span><span><span class="slot-name">Criar personagem</span><span class="slot-sub">' + characters.length + ' de 5 utilizados</span></span>';
    add.addEventListener("click", newCharacter); root.append(add);
  }
}
$("character-name").addEventListener("input", event => {current.name = event.target.value;});
$("save-character").addEventListener("click", () => {
  current.name = $("character-name").value.trim() || "Meu personagem";
  if (creating) {
    if (characters.length >= 5) return alert("Limite de 5 personagens atingido.");
    characters.push({...current}); selected = characters.length - 1; creating = false;
  } else characters[selected] = {...current};
  persist(); $("editor-heading").textContent = "Personalizar personagem"; renderSlots();
  alert("Personagem salvo! ♡");
});
$("start-button").addEventListener("click", showStudio);
$("back-home").addEventListener("click", showWelcome);
$("account-button").addEventListener("click", openAuth);
$("welcome-login").addEventListener("click", openAuth);
function openAuth() {
  $("auth-message").textContent = "";
  $("auth-dialog").showModal();
}
$("toggle-auth").addEventListener("click", () => {
  authMode = authMode === "login" ? "signup" : "login";
  $("auth-title").textContent = authMode === "login" ? "Sua aventura começa aqui!" : "Crie sua conta!";
  $("auth-description").textContent = authMode === "login" ? "Entre para guardar seus personagens na nuvem." : "Cadastre-se para levar seus personagens com você.";
  $("auth-submit").textContent = authMode === "login" ? "Entrar" : "Criar minha conta";
  $("toggle-auth").textContent = authMode === "login" ? "Ainda não tenho conta. Criar agora" : "Já tenho uma conta. Entrar";
});
$("demo-button").addEventListener("click", () => {
  $("auth-dialog").close(); $("save-status").textContent = "● Modo demonstração";
  showStudio();
});
$("auth-form").addEventListener("submit", event => {
  event.preventDefault();
  $("auth-message").textContent = "Para ativar cadastro e login reais, precisamos conectar as chaves do Firebase deste projeto. Por enquanto, use 'Experimentar sem conta'.";
});
loadCharacters();
