let notes = JSON.parse(localStorage.getItem("notes")) || [];
let selectedColor = "#fff475";

const noteText = document.getElementById("noteText");
const addBtn = document.getElementById("addNote");
const notesDiv = document.getElementById("notes");
const pinnedDiv = document.getElementById("pinnedNotes");
const searchInput = document.getElementById("search");

document.querySelectorAll(".color").forEach(color => {
  color.style.background = color.dataset.color;
  color.onclick = () => {
    document.querySelectorAll(".color").forEach(c => c.classList.remove("active"));
    color.classList.add("active");
    selectedColor = color.dataset.color;
  };
});

document.querySelector(".color").classList.add("active");

addBtn.onclick = () => {
  if (!noteText.value.trim()) return;

  const newNote = {
    id: Date.now(),
    text: noteText.value,
    color: selectedColor,
    pinned: false
  };

  notes.push(newNote);
  noteText.value = "";
  saveAndRender();
};

searchInput.oninput = renderNotes;

function saveAndRender() {
  localStorage.setItem("notes", JSON.stringify(notes));
  renderNotes();
}

function renderNotes() {
  const query = searchInput.value.toLowerCase();
  notesDiv.innerHTML = "";
  pinnedDiv.innerHTML = "";

  notes
    .filter(n => n.text.toLowerCase().includes(query))
    .forEach(note => {
      const el = createNoteElement(note);
      (note.pinned ? pinnedDiv : notesDiv).appendChild(el);
    });
}

function createNoteElement(note) {
  const div = document.createElement("div");
  div.className = "note";
  div.style.background = note.color;

  const textarea = document.createElement("textarea");
  textarea.value = note.text;
  textarea.oninput = () => {
    note.text = textarea.value;
    saveAndRender();
  };

  const actions = document.createElement("div");
  actions.className = "note-actions";

  const pinBtn = document.createElement("span");
  pinBtn.className = "icon-btn";
  pinBtn.textContent = note.pinned ? "📌" : "📍";
  pinBtn.onclick = () => {
    note.pinned = !note.pinned;
    saveAndRender();
  };

  const deleteBtn = document.createElement("span");
  deleteBtn.className = "icon-btn";
  deleteBtn.textContent = "🗑";
  deleteBtn.onclick = () => {
    notes = notes.filter(n => n.id !== note.id);
    saveAndRender();
  };

  actions.append(pinBtn, deleteBtn);
  div.append(textarea, actions);

  return div;
}

renderNotes();

// Theme toggle
const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

themeToggle.onclick = () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    themeToggle.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "light");
    themeToggle.textContent = "🌙";
  }
};
