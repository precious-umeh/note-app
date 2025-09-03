// Empty array to store notes
let notes = [];

// Get elements by className
const textArea = document.querySelector(".note-box");
const notesDisplay = document.querySelector(".notes-display");

// Create container for notes
const list = document.createElement("ul");
list.className = "notes-list";
notesDisplay.appendChild(list);

// This is a function for the add btn
function AddNote() {
  // Get what is typed in the textarea
  const text = textArea.value.trim(); //.trim() removes extra spaces

  // If nothing was typed, stop function.
  if (text === "") {
    return;
  }

  // Note object
  const note = {
    id: Date.now(),
    text: text,
  };

  // Saves the new note inside the notes array
  notes.push(note);

  // Clear textArea
  textArea.value = "";

  // Adds the note to the page
  addNoteToPage(note);
}

// This is a function that creates the note and add to the page
function addNoteToPage(note) {
  // Creates a list item
  const li = document.createElement("li");
  li.className = "note-item";

  // Stores note id inside the <li>
  li.dataset.id = note.id;

  // Creates a span to hold the note text
  const span = document.createElement("span");
  span.className = "note-name";
  span.textContent = note.text; // Using the object note and getting the text inside and saving it in the span element.

  // Creates delete btn
  const button = document.createElement("button");
  button.className = "del-btn";
  button.textContent = "🗑";

  // Add the onclick attribute to the delete btn
  button.setAttribute("onclick", "deleteNote(this)");

  // Add the text and button to the <li>
  li.appendChild(span);
  li.appendChild(button);

  // Add the <li> into the <ul>
  list.appendChild(li);
}

// This function runs when the delete btn is clicked.
function deleteNote(button) {
  // Finds the parent element <li>
  const li = button.parentElement;

  // Get the note id from the <li> date-id and convert it to number
  const id = Number(li.dataset.id);

  // Removes note from array
  notes = notes.filter((note) => note.id !== id);

  // Removes note from the page
  li.remove();
}
