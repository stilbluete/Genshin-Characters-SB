// Daten laden oder leeres Array
let characters = JSON.parse(localStorage.getItem("characters")) || [];

// Speichern

/* localStorage.setItem(Speichername (string), Wert (string));
characters = [{ name: "Diluc", element: "Pyro", level: 80 }] 
wird zu:
"[{\"name\":\"Diluc\",\"element\":\"Pyro\",\"level\":80}]"*/

function saveCharacters() {
  localStorage.setItem("characters", JSON.stringify(characters))
}

// Rendern (Anzeigen)
function renderCharacters() {
  // list als direkte Referenz auf die ul.characterList 
  const list = document.getElementById("characterList");
  // Löschen des bisherigen Inhalts(wenn vorhanden); die Liste wird immer neu aufgebaut - sonst doppelte Einträge
  list.innerHTML = "";
  // forEach((aktuelles Element, Position im Array (0, 1, 2, ...)) => {}) geht die Elemente des Arrays durch
  characters.forEach((char, index) => {
    // Listenpunkt anlegen
    const li = document.createElement("li");
    li.textContent = `${char.name} | ${char.element} | Level: ${char.level}`
    // Löschen-Button mit Text anlegen
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Löschen";
    // Auslösung beim Klick: Arrowfunktion ohne Parameter macht: Übergabe des aktuellen Index aus .forEach an die Funktion; Löscht das Objekt bei Klick.
    // ohne Arrowfunktion würde delete sofort ausgeführt
    deleteBtn.onclick = () => deleteCharacter(index);
    // Einfügen: Button in li, li in list
    li.appendChild(deleteBtn);
    list.appendChild(li);

  });
}

// Hinzufügen
function addCharacter() {
  const name = document.getElementById("name").value;
  const element = document.getElementById("element").value;
  const level = document.getElementById("level").value;
  if (!name || !element || !level) {
    alert("Bitte alle Felder ausfüllen");
    return;
  }
  characters.push({
    name: name,
    element: element,
    level: Number(level)
  });
  saveCharacters();
  renderCharacters();
}

// Löschen
// index stammt aus dem .forEach, und die Löschung wird über den Klick getriggert
function deleteCharacter(index) {
  characters.splice(index, 1);
  saveCharacters();
  renderCharacters();
}

// Start
renderCharacters();