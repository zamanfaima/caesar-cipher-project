
function caesarCipher(message, shift) {

    let result = "";

    for (let i = 0; i < message.length; i++) {

        let char = message[i];

        if (char >= 'A' && char <= 'Z') {

            let code = char.charCodeAt(0);

            let newCode = ((code - 65 + shift + 26) % 26) + 65;

            result += String.fromCharCode(newCode);

        } 
        else if (char >= 'a' && char <= 'z') {

            let code = char.charCodeAt(0);

            let newCode = ((code - 97 + shift + 26) % 26) + 97;

            result += String.fromCharCode(newCode);

        } 
        else {
            result += char;
        }
    }

    return result;
}


// Get input and validate shift key
function getInputs() {

    let message = document.getElementById("message").value;
    let shift = Number(document.getElementById("shift").value);

    if (!Number.isInteger(shift) || shift < 1 || shift > 25) {
        alert("Please enter a shift key between 1 and 25.");
        return null;
    }

    return { message, shift };
}


// Encryption
function encrypt() {

    let data = getInputs();

    if (data === null) return;

    let encrypted = caesarCipher(data.message, data.shift);

    document.getElementById("result").innerText = encrypted;
}


// Decryption
function decrypt() {

    let data = getInputs();

    if (data === null) return;

    let decrypted = caesarCipher(data.message, -data.shift);

    document.getElementById("result").innerText = decrypted;
}


// Brute Force Attack
function bruteForce() {

    let message = document.getElementById("message").value;

    let output = "";

    for (let key = 1; key <= 25; key++) {

        let decrypted = caesarCipher(message, -key);

        output += "Key " + key + ": " + decrypted + "\n";
    }

    document.getElementById("attackResult").innerText = output;
}
function frequencyAnalysis() {

    let message = document.getElementById("message").value;

    let frequency = {};

    for (let char of message.toUpperCase()) {

        if (char >= 'A' && char <= 'Z') {

            if (frequency[char]) {
                frequency[char]++;
            } else {
                frequency[char] = 1;
            }
        }
    }

    let sortedLetters = Object.entries(frequency)
        .sort((a, b) => b[1] - a[1]);

    let output = "Letter Frequency Analysis:\n\n";

    for (let [letter, count] of sortedLetters) {

        output += letter + " = " + count + " times\n";
    }

    document.getElementById("frequencyResult").innerText = output;
}
