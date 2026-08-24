// Hämtar knappen och sparar den i variabeln btn
const btn = document.getElementById("themeToggle");

// Hämtar värdet "theme" från localStorage
// ?? betyder annars använd detta värde. Så om inget finns använd "light"
const savedTheme = localStorage.getItem("theme") ?? "light";

// Lägger till temat på sidan
// Om savedTheme är "dark" blir det <body class="dark">
document.body.classList.add(savedTheme);

btn.addEventListener("click", () => {
  // En ternary operator (kort if-else)
  // Om body har klassen "dark" blir currentTheme = "dark", annars currentTheme = "light"
  const currentTheme = document.body.classList.contains("dark")
    ? "dark"
    : "light";

  // Bestäm nytt tema
  // Om temat är dark - byt till light
  // Om temat är light - byt till dark
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  // Byt klass
  document.body.classList.remove(currentTheme);
  document.body.classList.add(newTheme);

  // Spara i localStorage, så samma tema används när sidan laddas
  localStorage.setItem("theme", newTheme);
});
