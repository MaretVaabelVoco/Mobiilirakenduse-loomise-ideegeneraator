const topics = document.querySelector("#topics");
const ideaTitle = document.querySelector("#idea-title");
const ideaDescription = document.querySelector("#idea-description");
const ideaPrompt = document.querySelector("#idea-prompt");
const nextIdea = document.querySelector("#next-idea");
const draft = document.querySelector("#draft");
const copy = document.querySelector("#copy");
const status = document.querySelector("#status");
const storageNote = document.querySelector("#storage-note");

const draftKey = "ideegeneraator:oppeplaan:" + location.pathname;
let activeTopic = null;
let ideaQueue = [];
let lastIdea = null;

function drawIdea() {
  if (ideaQueue.length === 0) {
    ideaQueue = [...teemad[activeTopic].ideed];
    for (let i = ideaQueue.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ideaQueue[i], ideaQueue[j]] = [ideaQueue[j], ideaQueue[i]];
    }
    // Uue ringi esimene idee erineb eelmise ringi viimasest.
    if (ideaQueue.length > 1 && ideaQueue.at(-1) === lastIdea) {
      const end = ideaQueue.length - 1;
      [ideaQueue[0], ideaQueue[end]] = [ideaQueue[end], ideaQueue[0]];
    }
  }

  lastIdea = ideaQueue.pop();
  ideaTitle.textContent = lastIdea.pealkiri;
  ideaDescription.textContent = lastIdea.kirjeldus;
  ideaPrompt.textContent = lastIdea.kysimus;
}

function selectTopic(index) {
  if (index === activeTopic) return;

  activeTopic = index;
  ideaQueue = [];
  lastIdea = null;

  Array.from(topics.children).forEach((button, buttonIndex) => {
    button.setAttribute("aria-pressed", String(buttonIndex === index));
  });
  nextIdea.disabled = teemad[index].ideed.length < 2;
  drawIdea();
}

teemad.forEach((topic, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "topic";
  button.textContent = topic.pealkiri;
  button.disabled = topic.ideed.length === 0;
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => selectTopic(index));
  topics.append(button);
});

const firstTopic = teemad.findIndex((topic) => topic.ideed.length > 0);
if (firstTopic !== -1) selectTopic(firstTopic);

nextIdea.addEventListener("click", drawIdea);

function showStorageUnavailable() {
  storageNote.textContent = "Brauser ei saa mustandit salvestada. Kopeeri tekst enne lehe sulgemist.";
}

try {
  draft.value = localStorage.getItem(draftKey) ?? "";
} catch {
  showStorageUnavailable();
}
copy.disabled = draft.value.trim() === "";

draft.addEventListener("input", () => {
  copy.disabled = draft.value.trim() === "";
  status.textContent = "";

  try {
    if (draft.value.trim()) localStorage.setItem(draftKey, draft.value);
    else localStorage.removeItem(draftKey);
  } catch {
    showStorageUnavailable();
  }
});

copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(draft.value.trim());
    status.textContent = "Kopeeritud. Kleebi tekst oma õppeplaani.";
  } catch {
    draft.focus();
    draft.select();
    status.textContent = "Tekst on valitud. Kopeerimiseks vajuta Ctrl+C või Macis ⌘+C.";
  }
});
