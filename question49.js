// Write a JavaScript program to replace every character in a given string with
// the character following it in the alphabet.

function replaceNextChar(str) {

    let result = ""

    for (let i = 0; i < str.length; i++) {

        let ch = str[i]

        if (ch === "z") {
            result = result + "a"
        }
        else if (ch >= "a" && ch <= "y") {
            result = result + String.fromCharCode(ch.charCodeAt(0) + 1)
        }
        else if (ch === "Z") {
            result = result + "A"
        }
        else if (ch >= "A" && ch <= "Y") {
            result = result + String.fromCharCode(ch.charCodeAt(0) + 1)
        }
        else {
            result = result + ch
        }
    }
    return result
}

console.log(replaceNextChar("abc"));
console.log(replaceNextChar("xyz"));
console.log(replaceNextChar("ABC"));
console.log(replaceNextChar("XYZ"));
console.log(replaceNextChar("Hello Z!")); 