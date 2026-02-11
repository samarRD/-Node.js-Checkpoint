const fs = require("fs");

// 1) Créer le fichier welcome.txt
fs.writeFile("welcome.txt", "Hello Node", (err) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log("Fichier welcome.txt créé");
});

// 2) Lire le fichier welcome.txt
fs.readFile("welcome.txt", "utf8", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log(data);
});
