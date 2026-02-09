const morse = ["._ ", "_... ", "_._. ", "_.. ", ". ", ".._. ", "__. ", ".... ", ".. ", ".___ ", "_._ ", "._.. ", "__ ", "_. ", "___ ", ".__. ", "__._ ", "._. ", "... ", "_ ", ".._ ", "..._ ", ".__ ", "_.._ ", "_.__ ", "__.. "];

let input = "";
let textMorse = "";

function convertToMorse() {
    const input = document.getElementById('mainInput').value;
    let textMorse = "";
    let text = input.toUpperCase().split("");
    for (let i = 0; i < text.length; i++) {
        let znak = text[i].charCodeAt(0);
        if (znak === 32) {
            textMorse += " / ";
        }
        if (znak >= 65 && znak <= 90) {
            textMorse += morse[znak - 65];
        }
        //pozdějc přidat diakritiku
    }
    document.getElementById('morseOutput').textContent = textMorse.trim();
}

function convertToText() {
    const input = document.getElementById('mainInput').value;
    let text = "";
    let textMorse = input.split(" ");
    for (let i = 0; i < textMorse.length; i++) {
        if (textMorse[i] === "/") {
            text += " ";
        }
        let index = morse.indexOf(textMorse[i] + " ");  //indexOf hledá přesnou shodu
        if (index == -1) {
            continue;
        }
        text += String.fromCharCode(index + 65);
    }
    document.getElementById('textOutput').textContent = text;
}

function clearAll() {
    document.getElementById('mainInput').value = "";
    document.getElementById('morseOutput').textContent = "";
    document.getElementById('textOutput').textContent = "";
}
