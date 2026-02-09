const morse = ["._ ", "_... ", "_._. ", "_.. ", ". ", ".._. ", "__. ", ".... ", ".. ", ".___ ", "_._ ", "._.. ", "__ ", "_. ", "___ ", ".__. ", "__._ ", "._. ", "... ", "_ ", ".._ ", "..._ ", ".__ ", "_.._ ", "_.__ ", "__.. "];

let input = "";
let textMorse = "";

// Funkce na odstranění diakritiky
function removeDiacritics(text) {
    const diacriticsMap = {
        'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u', 'ů': 'u',
        'ä': 'a', 'ě': 'e', 'ï': 'i', 'ö': 'o', 'ü': 'u',
        'č': 'c', 'ć': 'c', 'ç': 'c',
        'ď': 'd',
        'ň': 'n', 'ń': 'n',
        'ř': 'r',
        'š': 's', 'ś': 's',
        'ť': 't',
        'ý': 'y',
        'ž': 'z', 'ź': 'z',
        'ę': 'e',
        'ł': 'l',
        'ą': 'a',
        'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U', 'Ů': 'U',
        'Ä': 'A', 'Ë': 'E', 'Ï': 'I', 'Ö': 'O', 'Ü': 'U',
        'Č': 'C', 'Ć': 'C', 'Ç': 'C',
        'Ď': 'D',
        'Ň': 'N', 'Ń': 'N',
        'Ř': 'R',
        'Š': 'S', 'Ś': 'S',
        'Ť': 'T',
        'Ý': 'Y',
        'Ž': 'Z', 'Ź': 'Z'
    };

    return text.split('').map(char => diacriticsMap[char] || char).join('');
}

function convertToMorse() {
    const input = document.getElementById('mainInput').value;
    const cleanInput = removeDiacritics(input);
    let textMorse = "";
    let text = cleanInput.toUpperCase().split("");
    for (let i = 0; i < text.length; i++) {
        let znak = text[i].charCodeAt(0);
        if (znak === 32) {
            textMorse += " / ";
        }
        if (znak >= 65 && znak <= 90) {
            textMorse += morse[znak - 65];
        }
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
