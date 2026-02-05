function biggerClicked() {
  alert("Hello, world!");
  document.getElementById("textBox").style.fontSize = "24pt";
}

function styleChanged() {
  const textArea = document.getElementById("textBox");
  const fancy = document.getElementById("fancyRadio").checked;

  alert("FancyShamncy/BoringBetty clicked");

  if (fancy) {
    textArea.style.fontWeight = "bold";
    textArea.style.color = "blue";
    textArea.style.textDecoration = "underline";
  } else {
    textArea.style.fontWeight = "normal";
    textArea.style.color = "black";
    textArea.style.textDecoration = "none";
  }
}

function mooClicked() {
  const textArea = document.getElementById("textBox");

  let text = textArea.value.toUpperCase();

  let sentences = text.split(".");

  for (let i = 0; i < sentences.length - 1; i++) {
    sentences[i] = sentences[i].trim() + "-Moo";
  }

  textArea.value = sentences.join(".");
}
