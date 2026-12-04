// Get the percentage from the text
const percentText = document.querySelector("text").textContent;

// Grab the :root CSS rule
const rootRule = document.styleSheets[0].cssRules[0];

// Set the active bar width
rootRule.style.setProperty("--bar-active", percentText);