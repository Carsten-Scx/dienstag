// Diese Funktion wird beim Laden der Seite ausgeführt
// Sie prüft, ob bereits ein Nutzer im LocalStorage gespeichert ist
function loadUser() {

  // Daten aus LocalStorage holen
  const savedUser = localStorage.getItem("user");

  // Wenn Daten existieren
  if (savedUser) {

    // JSON-String zurück in ein JavaScript-Objekt umwandeln
    const user = JSON.parse(savedUser);

    // Eingabefelder mit gespeicherten Daten befüllen
    document.getElementById("nameInput").value = user.name;
    document.getElementById("ageInput").value = user.age;
    document.getElementById("emailInput").value = user.email;
  }
}


// Diese Funktion speichert den Nutzer
function saveUser() {

  // Werte aus den Eingabefeldern holen
  const name = document.getElementById("nameInput").value;
  const age = document.getElementById("ageInput").value;
  const email = document.getElementById("emailInput").value;

  // JavaScript-Objekt erstellen
  const user = {
    name: name,
    age: age,
    email: email
  };

  // Objekt in JSON-String umwandeln
  const jsonString = JSON.stringify(user);

  // JSON im LocalStorage speichern
  localStorage.setItem("user", jsonString);

  console.log("User gespeichert:", user);
}


// Diese Funktion löscht das Profil
function deleteUser() {

  // Eintrag aus LocalStorage entfernen
  localStorage.removeItem("user");

  // Eingabefelder leeren
  document.getElementById("nameInput").value = "";
  document.getElementById("ageInput").value = "";
  document.getElementById("emailInput").value = "";

  console.log("Profil gelöscht");
}


// Funktion beim Laden der Seite starten
loadUser();